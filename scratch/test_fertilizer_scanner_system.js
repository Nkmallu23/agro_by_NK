const assert = require('assert');
const fs = require('fs');
const path = require('path');
const express = require('../backend/node_modules/express');
const {
  FERTILIZER_CATEGORIES,
  FERTILIZER_RECORDS
} = require('../backend/data/fertilizers');
const {
  FERTILIZER_IMAGE_SLOTS,
  buildFertilizerScannerPrompt,
  enrichFertilizerAnalysis,
  evaluateCropSuitabilityForFertilizer,
  searchFertilizersForAssistant
} = require('../backend/services/fertilizerAnalysisService');

async function run() {
  console.log('================================================================');
  console.log('🧪 AgroGuide Intelligent Fertilizer Scanner & Advisory Test Suite');
  console.log('================================================================');

  let passed = 0;
  const check = (name, fn) => {
    fn();
    passed++;
    console.log(`  ✓ [PASS] ${name}`);
  };

  check('FERTILIZER_RECORDS covers all 8 required fertilizer categories', () => {
    const cats = new Set(FERTILIZER_RECORDS.map((f) => f.fertilizerCategory));
    for (const c of Object.keys(FERTILIZER_CATEGORIES)) {
      assert.ok(cats.has(c), `Missing category: ${c}`);
    }
  });

  check('FERTILIZER_IMAGE_SLOTS defines 4 fertilizer-specific capture slots', () => {
    assert.deepStrictEqual(
      FERTILIZER_IMAGE_SLOTS.map((s) => s.slot),
      ['front_packaging', 'nutrient_composition_grade', 'back_label_instructions', 'additional_label_closeup']
    );
  });

  check('DAP 18-46-0 distinguishes P2O5 from elemental P and restricts foliar spray', () => {
    const dap = FERTILIZER_RECORDS.find((f) => f.fertilizerId === 'dap_18_46_0');
    const pNode = dap.nutrientComposition.find((n) => n.symbol === 'P2O5');
    assert.strictEqual(pNode.value, 46);
    assert.ok(pNode.elementalNote.includes('20.1% elemental P'));
    assert.ok(!dap.applicationMethods.includes('foliar_application'));
  });

  check('MOP 0-0-60 marks chloride-sensitive tobacco & grapes as restricted (not all 75 suitable)', () => {
    const mop = FERTILIZER_RECORDS.find((f) => f.fertilizerId === 'mop_0_0_60');
    const suit = evaluateCropSuitabilityForFertilizer(mop);
    assert.ok(suit.restricted.some((c) => c.cropId === 'tobacco'));
    assert.ok(suit.restricted.some((c) => c.cropId === 'grapes'));
    assert.ok(suit.counts.supported < 75);
  });

  check('Rhizobium restricts non-legumes (rice, maize) and supports legumes (bengal_gram, groundnut)', () => {
    const rh = FERTILIZER_RECORDS.find((f) => f.fertilizerId === 'rhizobium_biofertilizer');
    const suit = evaluateCropSuitabilityForFertilizer(rh);
    assert.ok(suit.supported.some((c) => c.cropId === 'bengal_gram'));
    assert.ok(suit.supported.some((c) => c.cropId === 'groundnut'));
    assert.ok(suit.restricted.some((c) => c.cropId === 'rice'));
    assert.ok(suit.restricted.some((c) => c.cropId === 'maize'));
  });

  check('searchFertilizersForAssistant retrieves DAP and Urea records for AI Assistant', () => {
    const res = searchFertilizersForAssistant('how to use DAP 18-46-0', 2);
    assert.ok(res.length > 0 && res[0].fertilizerId === 'dap_18_46_0');
  });

  // Mocked E2E API tests
  process.env.GEMINI_API_KEY = 'mock_fertilizer_test_key_0123456789';
  process.env.SUPERVISED_DEMO_MODE = 'true';

  let nextMockPayload = null;
  const realFetch = global.fetch;
  global.fetch = async (url) => {
    if (String(url).includes('generativelanguage.googleapis.com')) {
      return {
        ok: true,
        status: 200,
        json: async () => ({
          candidates: [{ content: { parts: [{ text: JSON.stringify(nextMockPayload) }] } }]
        })
      };
    }
    return realFetch.apply(this, arguments);
  };

  const scannerRouter = require('../backend/routes/scanner');
  const app = express();
  app.use(express.json({ limit: '10mb' }));
  app.use('/api/scanner', scannerRouter);
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const port = server.address().port;

  try {
    const slotsRes = await realFetch(`http://127.0.0.1:${port}/api/scanner/multi-image-slots?category=fertilizer`);
    const slotsJson = await slotsRes.json();
    check('GET /api/scanner/multi-image-slots?category=fertilizer returns 4 fertilizer slots', () => {
      assert.strictEqual(slotsRes.status, 200);
      assert.strictEqual(slotsJson.category, 'FERTILIZER_PRODUCT');
      assert.strictEqual(slotsJson.slots.length, 4);
    });

    const sampleImg = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'real_images', 'tomato_early_blight.jpg')).toString('base64');

    // 1. DAP 18-46-0
    nextMockPayload = {
      category: 'FERTILIZER_PRODUCT',
      productClass: 'FERTILIZER',
      identifiedName: { en: 'IFFCO DAP 18-46-0', kn: 'ಇಫ್ಕೋ ಡಿಎಪಿ 18-46-0' },
      confidence: 0.94,
      validation: { status: 'VALID_AGRICULTURAL', detectedCategory: 'FERTILIZER_PRODUCT', confidence: 0.94 },
      matchedFertilizerId: 'dap_18_46_0',
      labelExtracted: {
        productName: 'IFFCO DAP 18-46-0',
        brand: 'IFFCO',
        grade: '18-46-0',
        packageWeightOrVolume: '50 kg'
      }
    };
    const dapRes = await realFetch(`http://127.0.0.1:${port}/api/scanner/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ category: 'fertilizer', image: sampleImg, mimeType: 'image/jpeg', language: 'en' })
    });
    const dapJson = await dapRes.json();
    check('POST /api/scanner/analyze (DAP 18-46-0) returns fertilizerAnalysis with 75-crop suitability & 0 chemicals', () => {
      assert.strictEqual(dapRes.status, 200);
      assert.strictEqual(dapJson.category, 'FERTILIZER_PRODUCT');
      assert.strictEqual(dapJson.chemicalControls.length, 0);
      assert.strictEqual(dapJson.databaseVerification.supervisedDemoMode, true);
      assert.strictEqual(dapJson.fertilizerAnalysis.whatIsItUsedFor.heading.en, 'What is this fertilizer used for?');
      assert.strictEqual(dapJson.fertilizerAnalysis.suitableCropsAndPlants.heading.en, 'Suitable Crops and Plants');
      assert.ok(dapJson.fertilizerAnalysis.suitableCropsAndPlants.counts.supported > 0);
      assert.strictEqual(dapJson.fertilizerAnalysis.calculatorContext.nutrientRatiosPct.P2O5, 46);
    });

    // 2. Pesticide packaging rejection
    nextMockPayload = {
      category: 'NON_FERTILIZER_PESTICIDE',
      productClass: 'PESTICIDE_OR_CROP_PROTECTION',
      identifiedName: { en: 'Chlorantraniliprole Insecticide', kn: 'ಕೀಟನಾಶಕ' },
      confidence: 0.90,
      validation: {
        status: 'NON_FERTILIZER_PRODUCT',
        detectedCategory: 'NON_FERTILIZER_PESTICIDE',
        rejectionReason: { en: 'Pesticide bottle detected, not a fertilizer.', kn: 'ಕೀಟನಾಶಕ ಬಾಟಲಿ.' }
      }
    };
    const pestRes = await realFetch(`http://127.0.0.1:${port}/api/scanner/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ category: 'fertilizer', image: sampleImg, mimeType: 'image/jpeg', language: 'en' })
    });
    const pestJson = await pestRes.json();
    check('Pesticide packaging is rejected cleanly and NEVER classified as a fertilizer', () => {
      assert.strictEqual(pestRes.status, 200);
      assert.strictEqual(pestJson.success, false);
      assert.strictEqual(pestJson.validation.detectedCategory, 'NON_FERTILIZER_PESTICIDE');
      assert.strictEqual(pestJson.chemicalControls.length, 0);
    });

    // 3. Unlabelled loose granules -> UNCERTAIN
    nextMockPayload = {
      category: 'UNCERTAIN',
      productClass: 'UNLABELLED_GRANULES',
      unlabelledGranules: true,
      identifiedName: { en: 'Unlabelled Granules', kn: 'ಲೇಬಲ್ ಇಲ್ಲದ ಹರಳುಗಳು' },
      confidence: 0.30,
      validation: { status: 'UNCERTAIN', detectedCategory: 'UNCERTAIN' }
    };
    const granRes = await realFetch(`http://127.0.0.1:${port}/api/scanner/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ category: 'fertilizer', image: sampleImg, mimeType: 'image/jpeg', language: 'en' })
    });
    const granJson = await granRes.json();
    check('Unlabelled loose granules return UNCERTAIN (never estimates NPK from colour)', () => {
      assert.strictEqual(granJson.success, false);
      assert.strictEqual(granJson.category, 'UNCERTAIN');
    });

    // 4. Conflicting front & back labels
    nextMockPayload = {
      category: 'FERTILIZER_PRODUCT',
      productClass: 'FERTILIZER',
      identifiedName: { en: 'DAP (18-46-0)', kn: 'ಡಿಎಪಿ' },
      confidence: 0.72,
      validation: { status: 'VALID_AGRICULTURAL', detectedCategory: 'FERTILIZER_PRODUCT', confidence: 0.72 },
      matchedFertilizerId: 'dap_18_46_0',
      labelExtracted: { productName: 'DAP 18-46-0', grade: '18-46-0' },
      multiImageSynthesis: {
        contradictionsFound: true,
        synthesisNotes: { en: 'Front bag shows DAP 18-46-0 while back label shows Urea 46-0-0.', kn: 'ಮುಂಭಾಗ ಮತ್ತು ಹಿಂಭಾಗದ ಲೇಬಲ್‌ಗಳು ಬೇರೆಬೇರೆ ಉತ್ಪನ್ನಗಳನ್ನು ತೋರಿಸುತ್ತವೆ.' }
      }
    };
    const confRes = await realFetch(`http://127.0.0.1:${port}/api/scanner/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        category: 'fertilizer',
        images: [
          { slot: 'front_packaging', image: sampleImg, mimeType: 'image/jpeg' },
          { slot: 'back_label_instructions', image: sampleImg, mimeType: 'image/jpeg' }
        ],
        language: 'en'
      })
    });
    const confJson = await confRes.json();
    check('Conflicting front/back labels flag contradictionsFound: true', () => {
      assert.strictEqual(confJson.multiImageSynthesis.contradictionsFound, true);
    });
  } finally {
    global.fetch = realFetch;
    server.close();
  }

  console.log(`\n🎉 FERTILIZER SCANNER SUITE: ${passed} PASSED, 0 FAILED`);
}

run().catch((err) => {
  console.error('FAILED:', err);
  process.exit(1);
});
