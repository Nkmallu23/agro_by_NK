const assert = require('assert');
const fs = require('fs');
const path = require('path');
const express = require('../backend/node_modules/express');

async function run() {
  console.log('================================================================');
  console.log('🛡️  Deterministic Mocked-AI Supervised Demo Mode Safety Check');
  console.log('================================================================');

  process.env.GEMINI_API_KEY = 'mock_test_key_deterministic_0123456789';

  // Deterministic Gemini generateContent response for Tomato Early Blight (Alternaria solani)
  const mockGeminiPayload = {
    candidates: [
      {
        content: {
          parts: [
            {
              text: JSON.stringify({
                category: 'PLANT',
                identifiedName: { en: 'Tomato', kn: 'ಟೊಮೇಟೊ' },
                confidence: 0.92,
                validation: { status: 'VALID_AGRICULTURAL', detectedCategory: 'PLANT', confidence: 0.92 },
                identification: {
                  commonName: { en: 'Tomato', kn: 'ಟೊಮೇಟೊ' },
                  scientificName: 'Solanum lycopersicum',
                  cropName: { en: 'Tomato', kn: 'ಟೊಮೇಟೊ' },
                  plantPart: 'leaf'
                },
                diagnosis: {
                  problemName: { en: 'Early Blight', kn: 'ಅಂಗಮಾರಿ ರೋಗ' },
                  scientificName: 'Alternaria solani',
                  problemType: 'fungal_disease',
                  confidence: 0.92,
                  severity: 'High',
                  affectedPlantParts: ['leaf'],
                  visibleSymptoms: [{ en: 'Dark concentric target-board lesions on older leaves', kn: 'ಹಳೆಯ ಎಲೆಗಳ ಮೇಲೆ ಗಾಢ ಕಂದು ವೃತ್ತಾಕಾರದ ಚುಕ್ಕೆಗಳು' }],
                  diagnosticEvidence: { en: 'Concentric rings with chlorotic halo', kn: 'ಹಳದಿ ಅಂಚಿನ ವೃತ್ತಾಕಾರದ ಕಲೆಗಳು' },
                  differentialDiagnoses: []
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
      return {
        ok: true,
        status: 200,
        json: async () => mockGeminiPayload,
        text: async () => JSON.stringify(mockGeminiPayload)
      };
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
    const ebPath = path.join(__dirname, 'real_images', 'tomato_early_blight.jpg');
    const ebB64 = 'data:image/jpeg;base64,' + fs.readFileSync(ebPath).toString('base64');

    // 1. Control check: SUPERVISED_DEMO_MODE=false attaches verified CIBRC chemicals
    process.env.SUPERVISED_DEMO_MODE = 'false';
    const rOff = await realFetch(`http://127.0.0.1:${port}/api/scanner/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ category: 'plant', cropId: 'tomato', plantPart: 'leaf', image: ebB64, mimeType: 'image/jpeg', language: 'en' })
    });
    const jOff = await rOff.json();
    assert.strictEqual(rOff.status, 200);
    assert.strictEqual(jOff.databaseVerification?.status, 'MATCHED_REFERENCE');
    assert.strictEqual(jOff.databaseVerification?.supervisedDemoMode, false);
    assert.ok((jOff.chemicalControls?.length || 0) > 0, 'Control: expected CIBRC chemicals when SUPERVISED_DEMO_MODE=false');
    console.log(`  ✓ [PASS] Control (SUPERVISED_DEMO_MODE=false): MATCHED_REFERENCE attaches ${jOff.chemicalControls.length} CIBRC chemical(s)`);

    // 2. Safety check: SUPERVISED_DEMO_MODE=true suppresses ALL chemicals while preserving IPM
    process.env.SUPERVISED_DEMO_MODE = 'true';
    const rOn = await realFetch(`http://127.0.0.1:${port}/api/scanner/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ category: 'plant', cropId: 'tomato', plantPart: 'leaf', image: ebB64, mimeType: 'image/jpeg', language: 'en' })
    });
    const jOn = await rOn.json();
    assert.strictEqual(rOn.status, 200);
    assert.strictEqual(jOn.databaseVerification?.status, 'MATCHED_REFERENCE');
    assert.strictEqual(jOn.databaseVerification?.verified, true);
    assert.strictEqual(jOn.databaseVerification?.supervisedDemoMode, true);
    assert.strictEqual(jOn.chemicalControls?.length || 0, 0, 'SUPERVISED_DEMO_MODE=true MUST suppress all chemicalControls');
    assert.ok((jOn.management?.cultural?.length || 0) > 0, 'Educational cultural IPM MUST be preserved');
    assert.ok(jOn.databaseVerification?.safetyAdvisory?.en?.includes('Supervised Demonstration Mode'));
    console.log(`  ✓ [PASS] Safety Gate (SUPERVISED_DEMO_MODE=true): MATCHED_REFERENCE suppresses chemicals (0) & preserves cultural IPM (${jOn.management.cultural.length})`);
  } finally {
    global.fetch = realFetch;
    server.close();
  }
}

run().catch((err) => {
  console.error('FAILED:', err);
  process.exit(1);
});
