const assert = require('assert');
const fs = require('fs');
const path = require('path');
const express = require('../backend/node_modules/express');
const {
  SEED_IMAGE_SLOTS,
  QUALITY_PARAMETERS,
  OVERALL_QUALITY_CLASSES,
  UNMEASURABLE_FROM_PHOTO,
  buildSeedScannerPrompt,
  enrichSeedAnalysis
} = require('../backend/services/seedAnalysisService');

async function run() {
  console.log('================================================================');
  console.log('🌾 AgroGuide Intelligent Seed Identification & Quality Test Suite');
  console.log('================================================================');

  let passed = 0;
  const check = (name, fn) => {
    fn();
    passed++;
    console.log(`  ✓ [PASS] ${name}`);
  };

  // 1. Unit checks for Seed Analysis Service
  check('SEED_IMAGE_SLOTS defines 4 seed-specific perspectives', () => {
    assert.strictEqual(SEED_IMAGE_SLOTS.length, 4);
    assert.deepStrictEqual(
      SEED_IMAGE_SLOTS.map((s) => s.slot),
      ['entire_seed_sample', 'individual_seed_closeup', 'opposite_or_damaged_closeup', 'seed_packet_or_label']
    );
  });

  check('QUALITY_PARAMETERS defines all 14 visual seed quality checks', () => {
    assert.strictEqual(QUALITY_PARAMETERS.length, 14);
  });

  check('OVERALL_QUALITY_CLASSES defines all 5 visual screening categories', () => {
    assert.deepStrictEqual(Object.keys(OVERALL_QUALITY_CLASSES), [
      'GOOD_VISUAL_APPEARANCE',
      'MODERATE_VISUAL_QUALITY',
      'POOR_VISUAL_QUALITY',
      'MIXED_OR_CONTAMINATED',
      'INSUFFICIENT_IMAGE_EVIDENCE'
    ]);
  });

  check('UNMEASURABLE_FROM_PHOTO marks all 11 lab/genetic traits as "Requires testing"', () => {
    assert.strictEqual(UNMEASURABLE_FROM_PHOTO.length, 11);
    assert.ok(UNMEASURABLE_FROM_PHOTO.every((u) => u.status === 'Requires testing'));
  });

  check('buildSeedScannerPrompt integrates 75 crops & forbids "Healthy Seeds"', () => {
    const prompt = buildSeedScannerPrompt({ language: 'en', isMultiImage: true, slotsProvided: ['entire_seed_sample', 'seed_packet_or_label'] });
    assert.ok(prompt.includes('bengal_gram'));
    assert.ok(prompt.includes('tuber'));
    assert.ok(prompt.includes('rhizome'));
    assert.ok(prompt.includes('Healthy Seeds'));
  });

  check('enrichSeedAnalysis sanitizes generic "Healthy Seeds" title to actual crop name', () => {
    process.env.SUPERVISED_DEMO_MODE = 'true';
    const res = enrichSeedAnalysis(
      {
        identifiedName: { en: 'Healthy Seeds', kn: 'ಆರೋಗ್ಯಕರ ಬೀಜಗಳು' },
        confidence: 0.85,
        seedIdentification: { commonName: { en: 'Healthy Seeds', kn: 'ಆರೋಗ್ಯಕರ ಬೀಜಗಳು' }, cropId: 'bengal_gram' }
      },
      'bengal_gram',
      'en'
    );
    assert.ok(!/healthy\s*seeds/i.test(res.identifiedName.en));
    assert.strictEqual(res.seedIdentification.commonName.en, 'Bengal Gram (Chickpea / Chana)');
    assert.strictEqual(res.seedIdentification.scientificName, 'Cicer arietinum');
    assert.strictEqual(res.chemicalControls.length, 0);
    assert.strictEqual(res.supervisedDemoMode, true);
    assert.ok(res.sowingGuidance && res.sowingGuidance.seedRate);
  });

  check('enrichSeedAnalysis distinguishes vegetative planting materials (potato -> tuber, ginger -> rhizome)', () => {
    const pot = enrichSeedAnalysis({ confidence: 0.8, seedIdentification: { cropId: 'potato' } }, 'potato', 'en');
    const gin = enrichSeedAnalysis({ confidence: 0.8, seedIdentification: { cropId: 'ginger' } }, 'ginger', 'en');
    assert.strictEqual(pot.seedIdentification.plantingMaterialType, 'tuber');
    assert.strictEqual(gin.seedIdentification.plantingMaterialType, 'rhizome');
  });

  // 2. End-to-end API route tests with deterministic mocked Gemini response
  process.env.GEMINI_API_KEY = 'mock_seed_test_key_0123456789abcdef';
  process.env.SUPERVISED_DEMO_MODE = 'true';

  const mockSeedResponse = {
    candidates: [
      {
        content: {
          parts: [
            {
              text: JSON.stringify({
                category: 'SEED',
                identifiedName: { en: 'Chickpea / Bengal Gram', kn: 'ಕಡಲೆಕಾಳು' },
                confidence: 0.91,
                validation: { status: 'VALID_AGRICULTURAL', detectedCategory: 'SEED', confidence: 0.91 },
                seedIdentification: {
                  commonName: { en: 'Chickpea / Bengal Gram', kn: 'ಕಡಲೆಕಾಳು' },
                  scientificName: 'Cicer arietinum',
                  cropId: 'bengal_gram',
                  cropCategory: 'pulses',
                  plantingMaterialType: 'seed',
                  seedType: { en: 'Desi Chickpea Seed', kn: 'ದೇಸಿ ಕಡಲೆ ಬೀಜ' },
                  visibleColour: { en: 'Brownish-tan natural seed coat', kn: 'ನೈಸರ್ಗಿಕ ಕಂದು ಬಣ್ಣ' },
                  visibleShape: { en: 'Angular with characteristic beak', kn: 'ಕೊಕ್ಕಿನ ಆಕಾರದ ಕೋನೀಯ ಬೀಜ' },
                  surfaceTexture: { en: 'Slightly wrinkled seed coat', kn: 'ಸ್ವಲ್ಪ ಸುಕ್ಕುಗಟ್ಟಿದ ಸಿಪ್ಪೆ' },
                  sizeVariation: { en: 'Uniform medium size', kn: 'ಸಮಾನ ಮಧ್ಯಮ ಗಾತ್ರ' },
                  seedCoatCharacteristics: { en: 'Intact coat with minor surface dust', kn: 'ಸದೃಢ ಸಿಪ್ಪೆ' },
                  alternativeIdentities: [],
                  identificationEvidence: { en: 'Distinct angular beaked desi chickpea morphology.', kn: 'ಕಡಲೆಕಾಳಿನ ವಿಶಿಷ್ಟ ಕೋನೀಯ ಆಕಾರ.' },
                  modelConfidence: 0.91
                },
                visualQualityAssessment: {
                  brokenSeeds: { status: 'NO_VISIBLE_DEFECT', evidence: { en: 'No split cotyledons visible', kn: 'ಒಡೆದ ಬೀಜಗಳು ಕಂಡುಬಂದಿಲ್ಲ' } },
                  insectFeedingHoles: { status: 'VISIBLE_DEFECT', evidence: { en: 'Two seeds show circular bruchid exit holes', kn: 'ಎರಡು ಬೀಜಗಳಲ್ಲಿ ಕೀಟ ಕೊರೆದ ರಂಧ್ರಗಳಿವೆ' } }
                },
                overallVisualQuality: {
                  classification: 'MODERATE_VISUAL_QUALITY',
                  summary: { en: 'Mostly intact chickpea sample with minor visible insect boring holes.', kn: 'ಬಹುತೇಕ ಸದೃಢ ಬೀಜಗಳಿದ್ದು ಕೆಲವು ಕೀಟ ರಂಧ್ರಗಳು ಕಂಡುಬಂದಿವೆ.' }
                },
                visibleSampleCounts: {
                  countingAvailable: true,
                  approximateVisibleSeedCount: 25,
                  visibleDamagedCount: 2,
                  visibleBrokenCount: 0,
                  visibleInsectDamagedCount: 2,
                  foreignMaterialDetected: false
                },
                packetLabelAnalysis: {
                  packetDetected: true,
                  cropName: 'Bengal Gram',
                  brand: 'KSSC',
                  varietyOrHybrid: 'JG-11',
                  lotNumber: 'KA-2026-BG-04',
                  packingDate: '2026-09-01',
                  testDate: '2026-08-25',
                  validityDate: '2027-05-24',
                  declaredGermination: '85%',
                  declaredPhysicalPurity: '98%',
                  seedTreatmentWarnings: null,
                  certificationLabel: 'Blue Tag (Certified Seed)',
                  labelVsSeedConsistency: 'CONSISTENT',
                  consistencyNote: { en: 'Label matches visible desi chickpea seeds.', kn: 'ಲೇಬಲ್ ಬೀಜಗಳೊಂದಿಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ.' }
                }
              })
            }
          ]
        }
      }
    ]
  };

  const realFetch = global.fetch;
  global.fetch = async (url, opts) => {
    if (String(url).includes('generativelanguage.googleapis.com')) {
      return { ok: true, status: 200, json: async () => mockSeedResponse };
    }
    return realFetch(url, opts);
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
    const seedSlotsRes = await realFetch(`http://127.0.0.1:${port}/api/scanner/multi-image-slots?category=seed`);
    const seedSlotsJson = await seedSlotsRes.json();
    check('GET /api/scanner/multi-image-slots?category=seed returns 4 seed slots + recommendations', () => {
      assert.strictEqual(seedSlotsRes.status, 200);
      assert.strictEqual(seedSlotsJson.category, 'SEED');
      assert.strictEqual(seedSlotsJson.slots.length, 4);
      assert.ok(seedSlotsJson.recommendations.length >= 4);
    });

    const plantSlotsRes = await realFetch(`http://127.0.0.1:${port}/api/scanner/multi-image-slots`);
    const plantSlotsJson = await plantSlotsRes.json();
    check('GET /api/scanner/multi-image-slots (default) preserves plant slots', () => {
      assert.strictEqual(plantSlotsJson.slots[0].slot, 'leaf_close_up');
    });

    const sampleImg = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'real_images', 'tomato_early_blight.jpg')).toString('base64');
    const analyzeRes = await realFetch(`http://127.0.0.1:${port}/api/scanner/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        category: 'seed',
        cropId: 'bengal_gram',
        images: [
          { slot: 'entire_seed_sample', image: sampleImg, mimeType: 'image/jpeg' },
          { slot: 'seed_packet_or_label', image: sampleImg, mimeType: 'image/jpeg' }
        ],
        language: 'en'
      })
    });
    const analyzeJson = await analyzeRes.json();

    check('POST /api/scanner/analyze (SEED) returns specialized seedAnalysis without plant diagnosis or chemicals', () => {
      assert.strictEqual(analyzeRes.status, 200);
      assert.strictEqual(analyzeJson.category, 'SEED');
      assert.strictEqual(analyzeJson.identifiedName.en, 'Chickpea / Bengal Gram');
      assert.ok(analyzeJson.seedAnalysis);
      assert.strictEqual(analyzeJson.diagnosis, undefined);
      assert.strictEqual(analyzeJson.chemicalControls.length, 0);
      assert.strictEqual(analyzeJson.databaseVerification.supervisedDemoMode, true);
      assert.strictEqual(analyzeJson.seedAnalysis.visualQualityAssessment.length, 14);
      assert.strictEqual(analyzeJson.seedAnalysis.scientificLimitations.length, 11);
      assert.strictEqual(analyzeJson.seedAnalysis.overallVisualQuality.classification, 'MODERATE_VISUAL_QUALITY');
      assert.strictEqual(analyzeJson.seedAnalysis.packetLabelAnalysis.lotNumber, 'KA-2026-BG-04');
      assert.ok(analyzeJson.seedAnalysis.sowingGuidance.links.cropDetail.includes('bengal_gram'));
    });
  } finally {
    global.fetch = realFetch;
    server.close();
  }

  console.log(`\n🎉 SEED SCANNER SUITE: ${passed} PASSED, 0 FAILED`);
}

run().catch((err) => {
  console.error('FAILED:', err);
  process.exit(1);
});
