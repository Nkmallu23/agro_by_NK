const assert = require('assert');
const fs = require('fs');
const path = require('path');
const http = require('http');

const hybridEngine = require('../backend/services/hybridDiagnosticEngine');

const BASE_URL = 'http://127.0.0.1:5000';
const IMAGES_DIR = path.join(__dirname, 'real_images');

function httpRequest(method, urlPath, bodyObj = null) {
  return new Promise((resolve, reject) => {
    const payload = bodyObj ? JSON.stringify(bodyObj) : null;
    const req = http.request(`${BASE_URL}${urlPath}`, {
      method,
      headers: payload ? {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      } : {},
      timeout: 30000
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, json: JSON.parse(data) });
        } catch (e) {
          resolve({ status: res.statusCode, raw: data });
        }
      });
    });
    req.on('error', reject);
    req.on('timeout', () => { req.destroy(); reject(new Error('Timeout')); });
    if (payload) req.write(payload);
    req.end();
  });
}

async function runPhase9Tests() {
  let passed = 0;
  let failed = 0;

  function check(name, fn) {
    try {
      fn();
      console.log(`  ✓ [PASS] ${name}`);
      passed++;
    } catch (e) {
      console.error(`  ✗ [FAIL] ${name}: ${e.message}`);
      failed++;
    }
  }

  console.log('================================================================');
  console.log('🧪 AgroGuide Phase 9 — Hybrid Engine, Multi-Image & Bilingual Tests');
  console.log('================================================================');

  // 1. Unit tests for Hybrid Diagnostic Engine
  check('Hybrid Engine: verifyImageQuality rejects empty array', () => {
    const res = hybridEngine.verifyImageQuality([]);
    assert.strictEqual(res.valid, false);
    assert.strictEqual(res.errorType, 'MISSING_IMAGE');
  });

  check('Hybrid Engine: verifyImageQuality rejects tiny degenerate image (<64 bytes)', () => {
    const tinyBase64 = Buffer.alloc(32).toString('base64');
    const res = hybridEngine.verifyImageQuality([{ base64Data: tinyBase64, mimeType: 'image/jpeg' }]);
    assert.strictEqual(res.valid, false);
    assert.strictEqual(res.errorType, 'DEGENERATE_IMAGE');
  });

  check('Hybrid Engine: verifyImageQuality accepts valid image buffer', () => {
    const validBase64 = Buffer.alloc(2048).toString('base64');
    const res = hybridEngine.verifyImageQuality([{ base64Data: validBase64, mimeType: 'image/jpeg' }]);
    assert.strictEqual(res.valid, true);
  });

  check('Hybrid Engine: resolveCropContext resolves tomato and rice from 75 crops', () => {
    const tomato = hybridEngine.resolveCropContext('tomato');
    const rice = hybridEngine.resolveCropContext('rice');
    assert.ok(tomato && tomato.id === 'tomato');
    assert.ok(rice && rice.id === 'rice');
    assert.strictEqual(hybridEngine.resolveCropContext('nonexistent_crop_xyz'), null);
  });

  check('Hybrid Engine: buildHybridDiagnosticPrompt includes multi-image directives when isMultiImage=true', () => {
    const prompt = hybridEngine.buildHybridDiagnosticPrompt({
      category: 'plant',
      cropContext: { id: 'tomato', name: { en: 'Tomato' }, scientificName: 'Solanum lycopersicum' },
      plantPart: 'leaf',
      isMultiImage: true,
      slotsProvided: ['leaf_close_up', 'leaf_underside'],
      language: 'kn'
    });
    assert.ok(prompt.includes('MULTI-IMAGE SUBMISSION'));
    assert.ok(prompt.includes('leaf_close_up, leaf_underside'));
    assert.ok(prompt.includes('Tomato'));
  });

  check('Hybrid Engine: matchAndGenerateAdvisory enforces 0 chemicals on healthy/NO_VISIBLE_SYMPTOMS', () => {
    const res = hybridEngine.matchAndGenerateAdvisory({
      problemName: { en: 'Healthy Foliage', kn: 'ಆರೋಗ್ಯಕರ ಎಲೆಗಳು' },
      problemType: 'healthy',
      confidence: 0.92
    }, 'tomato');
    assert.strictEqual(res.statusKey, 'NO_VISIBLE_SYMPTOMS');
    assert.strictEqual(res.chemicalControls.length, 0);
  });

  check('Hybrid Engine: matchAndGenerateAdvisory enforces 0 chemicals on UNCERTAIN (<0.60)', () => {
    const res = hybridEngine.matchAndGenerateAdvisory({
      problemName: { en: 'Early Blight', kn: 'ಆರಂಭಿಕ ಕರಕಲು' },
      scientificName: 'Alternaria solani',
      problemType: 'fungal_disease',
      confidence: 0.45
    }, 'tomato');
    assert.strictEqual(res.statusKey, 'UNCERTAIN');
    assert.strictEqual(res.chemicalControls.length, 0);
  });

  // 2. API tests for Multi-Image Slots
  const slotsRes = await httpRequest('GET', '/api/scanner/multi-image-slots');
  check('GET /api/scanner/multi-image-slots returns 4 bilingual perspective slots', () => {
    assert.strictEqual(slotsRes.status, 200);
    assert.strictEqual(slotsRes.json.success, true);
    assert.ok(Array.isArray(slotsRes.json.slots));
    assert.strictEqual(slotsRes.json.slots.length, 4);
    for (const slot of slotsRes.json.slots) {
      assert.ok(slot.en?.name && slot.kn?.name, `Missing bilingual name for ${slot.slot}`);
      assert.ok(slot.en?.instruction && slot.kn?.instruction, `Missing bilingual instruction for ${slot.slot}`);
    }
  });

  // 3. Live Multi-Image & Bilingual (Kannada) API test
  const leafPath = path.join(IMAGES_DIR, 'tomato_early_blight.jpg');
  const leafBase64 = 'data:image/jpeg;base64,' + fs.readFileSync(leafPath).toString('base64');

  const knMultiRes = await httpRequest('POST', '/api/scanner/analyze', {
    category: 'plant',
    cropId: 'tomato',
    plantPart: 'leaf',
    language: 'kn',
    image: leafBase64,
    images: [
      { slot: 'leaf_close_up', image: leafBase64, mimeType: 'image/jpeg' },
      { slot: 'entire_plant', image: leafBase64, mimeType: 'image/jpeg' }
    ]
  });

  check('POST /api/scanner/analyze handles multi-image + Kannada (kn) output cleanly', () => {
    assert.strictEqual(knMultiRes.status, 200);
    assert.strictEqual(knMultiRes.json.success, true);
    assert.strictEqual(knMultiRes.json.isMultiImage, true);
    assert.strictEqual(knMultiRes.json.imageCount, 2);
    assert.ok(knMultiRes.json.multiImageSynthesis, 'Expected multiImageSynthesis object');
    assert.ok(knMultiRes.json.diagnosis?.problemName?.kn, 'Expected Kannada problemName');
    assert.ok(knMultiRes.json.diagnosis?.problemName?.en, 'Expected English problemName');
  });

  console.log('================================================================');
  console.log(`🎉 PHASE 9 INTEGRATION SUMMARY: ${passed}/${passed + failed} Passed`);
  console.log('================================================================');
  if (failed > 0) process.exit(1);
}

runPhase9Tests().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
