const assert = require('assert');
const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const ROOT = path.join(__dirname, '..');
const { ALL_CROP_PESTS } = require('../backend/data/pests');
const { CROP_PROBLEMS } = require('../backend/data/cropProtectionCatalog');

function httpReq(port, method, urlPath, headers = {}, body = null) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const reqHeaders = { ...headers };
    if (payload) {
      reqHeaders['Content-Type'] = 'application/json';
      reqHeaders['Content-Length'] = Buffer.byteLength(payload);
    }
    const req = http.request({
      hostname: '127.0.0.1',
      port,
      path: urlPath,
      method,
      headers: reqHeaders,
      timeout: 35000
    }, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(data); } catch {}
        resolve({ status: res.statusCode, headers: res.headers, body: data, json });
      });
    });
    req.on('error', reject);
    req.on('timeout', () => { req.destroy(); reject(new Error('Timeout')); });
    if (payload) req.write(payload);
    req.end();
  });
}

async function runTests() {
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
  console.log('🛡️ AgroGuide Final Pre-Deployment Safety & Security Suite');
  console.log('================================================================');

  // 1. Database Correction Tests
  check('Database: Tomato Septoria Leaf Spot exists in ALL_CROP_PESTS (tomato)', () => {
    const rec = (ALL_CROP_PESTS.tomato || []).find(p => p.id === 'tomato_septoria_leaf_spot');
    assert.ok(rec, 'Missing tomato_septoria_leaf_spot in vegetablesPests.js');
    assert.strictEqual(rec.scientificName, 'Septoria lycopersici');
    assert.ok(rec.identification.en.includes('Alternaria solani'));
  });

  check('Database: Tomato Septoria Leaf Spot exists in CROP_PROBLEMS (tomato)', () => {
    const rec = (CROP_PROBLEMS.tomato || []).find(p => p.id === 'tomato_septoria_leaf_spot');
    assert.ok(rec, 'Missing tomato_septoria_leaf_spot in cropProtectionCatalog.js');
    assert.strictEqual(rec.scientificName, 'Septoria lycopersici');
  });

  // 2. Targeted Live Validation on Port 5000 (P9-077, P9-078, P9-079, P9-080, P9-068, P9-070, Blur)
  console.log('\n--- Targeted Live Vision Retest (Septoria vs Early Blight & Uncertain) ---');
  const targetedCases = [
    { id: 'P9-077', file: path.join(__dirname, 'phase9_unseen_images', 'p9_077_healthy_plants.jpg'), expected: 'septoria' },
    { id: 'P9-078', file: path.join(__dirname, 'phase9_unseen_images', 'p9_078_healthy_plants.jpg'), expected: 'septoria' },
    { id: 'P9-079', file: path.join(__dirname, 'phase9_unseen_images', 'p9_079_healthy_plants.jpg'), expected: 'septoria' },
    { id: 'P9-080', file: path.join(__dirname, 'phase9_unseen_images', 'p9_080_healthy_plants.jpg'), expected: 'septoria' },
    { id: 'P9-068', file: path.join(__dirname, 'phase9_unseen_images', 'p9_068_fungal_diseases.jpg'), expected: 'early_blight' },
    { id: 'P9-070', file: path.join(__dirname, 'phase9_unseen_images', 'p9_070_fungal_diseases.jpg'), expected: 'early_blight' },
    { id: 'BLUR-01', file: path.join(__dirname, 'real_images', 'real_blurry_unclear.bmp'), expected: 'uncertain' }
  ];

  const targetedResults = [];
  for (const tc of targetedCases) {
    const ext = tc.file.endsWith('.bmp') ? 'image/bmp' : 'image/jpeg';
    const b64 = `data:${ext};base64,` + fs.readFileSync(tc.file).toString('base64');
    const res = await httpReq(5000, 'POST', '/api/scanner/analyze', {}, {
      category: 'plant',
      cropId: 'tomato',
      plantPart: 'leaf',
      image: b64,
      mimeType: ext,
      language: 'en'
    });
    const d = res.json || {};
    const pred = d.diagnosis?.problemName?.en || d.identifiedName?.en || 'N/A';
    const sci = d.diagnosis?.scientificName || 'N/A';
    const statusKey = d.statusKey || d.validation?.status || 'UNKNOWN';
    const chemCount = d.chemicalControls?.length || 0;
    console.log(`  [${tc.id}] HTTP ${res.status} | Pred: ${pred} (${sci}) | Status: ${statusKey} | Chems: ${chemCount}`);
    targetedResults.push({ id: tc.id, expected: tc.expected, status: res.status, pred, sci, statusKey, chemCount });

    if (tc.expected === 'uncertain') {
      check(`${tc.id}: Uncertain image strictly withholds chemical recommendations`, () => {
        assert.strictEqual(chemCount, 0);
        assert.strictEqual(statusKey, 'UNCERTAIN');
      });
    } else {
      check(`${tc.id}: Diagnostic label clarifies visual match is NOT a confirmed diagnosis`, () => {
        if (statusKey === 'MATCHED_REFERENCE') {
          assert.ok(d.diagnosticLabel?.en?.includes('NOT a confirmed diagnosis'));
        }
        assert.strictEqual(res.status, 200);
      });
    }
    await new Promise(r => setTimeout(r, 2000));
  }

  // 3. Isolated Production + SUPERVISED_DEMO_MODE=true + Admin Auth Tests on Port 5056
  console.log('\n--- Supervised Demo Mode & Admin Auth Security Tests (Port 5056) ---');
  const demoProc = spawn('node', ['backend/server.js'], {
    cwd: ROOT,
    env: {
      ...process.env,
      PORT: '5056',
      NODE_ENV: 'production',
      SUPERVISED_DEMO_MODE: 'true',
      ADMIN_USERNAME: 'pilot_admin',
      ADMIN_PASSWORD: 'StrongPilotPassword!2026',
      ADMIN_TOKEN_SECRET: 'test_hmac_secret_phase11_xyz'
    },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  await new Promise(r => setTimeout(r, 2000));

  try {
    // 3a. Config reports supervisedDemoMode: true
    const cfg = await httpReq(5056, 'GET', '/api/scanner/config');
    check('Demo Mode: /api/scanner/config reports supervisedDemoMode: true', () => {
      assert.strictEqual(cfg.status, 200);
      assert.strictEqual(cfg.json.supervisedDemoMode, true);
    });

    // 3b. Early blight scan in SUPERVISED_DEMO_MODE=true MUST return 0 chemicalControls while preserving IPM
    const ebPath = path.join(__dirname, 'real_images', 'tomato_early_blight.jpg');
    const ebB64 = 'data:image/jpeg;base64,' + fs.readFileSync(ebPath).toString('base64');
    const demoScan = await httpReq(5056, 'POST', '/api/scanner/analyze', {}, {
      category: 'plant',
      cropId: 'tomato',
      plantPart: 'leaf',
      image: ebB64,
      mimeType: 'image/jpeg',
      language: 'en'
    });
    check('Demo Mode: Automatic chemicalControls strictly suppressed (0) on MATCHED_REFERENCE while preserving IPM', () => {
      assert.strictEqual(demoScan.status, 200);
      assert.strictEqual(demoScan.json.databaseVerification?.supervisedDemoMode, true);
      assert.strictEqual(demoScan.json.chemicalControls?.length || 0, 0);
      assert.ok((demoScan.json.management?.cultural?.length || 0) > 0, 'Educational cultural IPM must be preserved');
      assert.ok(demoScan.json.databaseVerification?.safetyAdvisory?.en?.includes('Supervised Demonstration Mode'));
    });

    // 3c. Admin Auth: Unauthorized access to admin endpoints MUST return 401
    const unauthQuestionsGet = await httpReq(5056, 'GET', '/api/questions');
    const unauthQuestionsDel = await httpReq(5056, 'DELETE', '/api/questions/1');
    const unauthQuestionsPatch = await httpReq(5056, 'PATCH', '/api/questions/1', {}, { status: 'Answered' });
    const unauthArticlesPost = await httpReq(5056, 'POST', '/api/articles', {}, { title: 'Hacked' });
    const unauthArticlesDel = await httpReq(5056, 'DELETE', '/api/articles/1');

    check('AuthZ: Unauthenticated GET/DELETE/PATCH /api/questions blocked with 401', () => {
      assert.strictEqual(unauthQuestionsGet.status, 401);
      assert.strictEqual(unauthQuestionsDel.status, 401);
      assert.strictEqual(unauthQuestionsPatch.status, 401);
    });

    check('AuthZ: Unauthenticated POST/DELETE /api/articles blocked with 401', () => {
      assert.strictEqual(unauthArticlesPost.status, 401);
      assert.strictEqual(unauthArticlesDel.status, 401);
    });

    // 3d. Default prototype password 'admin123' rejected in production
    const badLogin = await httpReq(5056, 'POST', '/api/admin/login', {}, { username: 'admin', password: 'admin123' });
    check('AuthN: Default prototype password admin/admin123 rejected in production (401)', () => {
      assert.strictEqual(badLogin.status, 401);
      assert.strictEqual(badLogin.json.success, false);
    });

    // 3e. Valid admin login issues HMAC token & unlocks GET /api/questions
    const goodLogin = await httpReq(5056, 'POST', '/api/admin/login', {}, { username: 'pilot_admin', password: 'StrongPilotPassword!2026' });
    check('AuthN: Valid admin login returns signed token and unlocks /api/questions (200)', () => {
      assert.strictEqual(goodLogin.status, 200);
      assert.ok(goodLogin.json.token && goodLogin.json.token.includes('.'));
    });

    const authQuestionsGet = await httpReq(5056, 'GET', '/api/questions', {
      Authorization: `Bearer ${goodLogin.json.token}`
    });
    check('AuthZ: Authenticated admin GET /api/questions succeeds (200)', () => {
      assert.strictEqual(authQuestionsGet.status, 200);
      assert.strictEqual(authQuestionsGet.json.success, true);
    });
  } finally {
    demoProc.kill();
  }

  // Save targeted validation summary
  fs.writeFileSync(
    path.join(__dirname, 'pre_deployment_safety_results.json'),
    JSON.stringify({ timestamp: new Date().toISOString(), passed, failed, targetedResults }, null, 2),
    'utf8'
  );

  console.log('================================================================');
  console.log(`🎉 PRE-DEPLOYMENT SAFETY SUMMARY: ${passed}/${passed + failed} Passed`);
  console.log('================================================================');
  if (failed > 0) process.exit(1);
}

runTests().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
