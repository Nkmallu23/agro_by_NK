const assert = require('assert');
const fs = require('fs');
const path = require('path');
const http = require('http');

const BASE_PORT = 5000;

function httpReq(method, urlPath, body = null) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const req = http.request({
      hostname: '127.0.0.1',
      port: BASE_PORT,
      path: urlPath,
      method,
      headers: payload ? {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      } : {},
      timeout: 25000
    }, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(data); } catch {}
        resolve({ status: res.statusCode, json });
      });
    });
    req.on('error', reject);
    req.on('timeout', () => { req.destroy(); reject(new Error('Timeout')); });
    if (payload) req.write(payload);
    req.end();
  });
}

async function runIntegrationTests() {
  const results = [];
  let passed = 0;
  let failed = 0;

  async function test(name, fn) {
    try {
      await fn();
      console.log(`  ✓ [PASS] ${name}`);
      results.push({ name, status: 'PASS' });
      passed++;
    } catch (err) {
      console.error(`  ✗ [FAIL] ${name}: ${err.message}`);
      results.push({ name, status: 'FAIL', error: err.message });
      failed++;
    }
  }

  console.log('================================================================');
  console.log('🌾 AgroGuide Complete Crop Knowledge Integration Test Suite');
  console.log('================================================================');

  await test('GET /api/diseases/stats returns dynamic counts across all 75 crops', async () => {
    const res = await httpReq('GET', '/api/diseases/stats');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.json.stats.totalSupportedCrops, 75);
    assert.ok(res.json.stats.totalDiseases >= 40);
    assert.ok(res.json.stats.totalPests >= 70);
    assert.ok(res.json.stats.totalDisorders >= 3);
  });

  await test('GET /api/diseases/crops returns all 75 crops with coverage counts', async () => {
    const res = await httpReq('GET', '/api/diseases/crops');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.json.count, 75);
    assert.ok(res.json.crops.every(c => c.id && c.name?.en && c.name?.kn));
  });

  await test('Duplicate prevention: all unified record IDs are strictly unique', async () => {
    const res = await httpReq('GET', '/api/diseases?limit=200');
    assert.strictEqual(res.status, 200);
    const ids = res.json.data.map(d => d.id);
    assert.strictEqual(new Set(ids).size, ids.length);
  });

  await test('Pagination: page=1&limit=12 and page=2&limit=12 return distinct slices', async () => {
    const p1 = await httpReq('GET', '/api/diseases?page=1&limit=12');
    const p2 = await httpReq('GET', '/api/diseases?page=2&limit=12');
    assert.strictEqual(p1.json.data.length, 12);
    assert.strictEqual(p2.json.data.length, 12);
    assert.notStrictEqual(p1.json.data[0].id, p2.json.data[0].id);
  });

  await test('English search & Kannada search return matching records', async () => {
    const enRes = await httpReq('GET', '/api/diseases?q=Septoria');
    const knRes = await httpReq('GET', encodeURI('/api/diseases?q=ಭತ್ತ'));
    assert.ok(enRes.json.data.some(d => d.id === 'tomato_septoria_leaf_spot'));
    assert.ok(knRes.json.data.some(d => d.cropId === 'rice'));
  });

  await test('Scientific name search (Alternaria solani & Magnaporthe oryzae)', async () => {
    const alt = await httpReq('GET', encodeURI('/api/diseases?q=Alternaria solani'));
    const mag = await httpReq('GET', encodeURI('/api/diseases?q=Magnaporthe oryzae'));
    assert.ok(alt.json.data.some(d => d.id === 'tomato_early_blight'));
    assert.ok(mag.json.data.some(d => d.id === 'rice_blast'));
  });

  await test('Problem type & plant part filtering', async () => {
    const viral = await httpReq('GET', '/api/diseases?problemType=viral_disease');
    const fruit = await httpReq('GET', '/api/diseases?plantPart=fruit');
    assert.ok(viral.json.data.length >= 5 && viral.json.data.every(d => d.problemType === 'viral_disease'));
    assert.ok(fruit.json.data.length >= 10 && fruit.json.data.every(d => d.plantPartTags.includes('fruit')));
  });

  await test('GET /api/diseases/problem/:id returns enriched detail & similarProblems', async () => {
    const res = await httpReq('GET', '/api/diseases/problem/tomato_septoria_leaf_spot');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.json.data.scientificName, 'Septoria lycopersici');
    assert.ok(Array.isArray(res.json.data.similarProblems) && res.json.data.similarProblems.length >= 1);
    assert.ok(res.json.data.pesticideAdvisoryUrl.includes('/pesticide-advisory'));
  });

  await test('AI Farmer Assistant retrieves verified database records in EN & KN', async () => {
    const enChat = await httpReq('POST', '/api/assistant/chat', {
      language: 'en',
      messages: [{ role: 'user', content: 'How do I manage tomato septoria leaf spot?' }]
    });
    const knChat = await httpReq('POST', '/api/assistant/chat', {
      language: 'kn',
      messages: [{ role: 'user', content: 'ಭತ್ತದ ಬೆಂಕಿ ರೋಗ ನಿಯಂತ್ರಣ ಹೇಗೆ?' }]
    });
    assert.strictEqual(enChat.status, 200);
    assert.ok(Array.isArray(enChat.json.data.verifiedRecords) && enChat.json.data.verifiedRecords.length > 0);
    assert.strictEqual(knChat.status, 200);
    assert.ok(Array.isArray(knChat.json.data.verifiedRecords) && knChat.json.data.verifiedRecords.length > 0);
  });

  await test('SUPERVISED_DEMO_MODE=true active in backend/.env and scanner config', async () => {
    const cfg = await httpReq('GET', '/api/scanner/config');
    assert.strictEqual(cfg.status, 200);
    assert.strictEqual(cfg.json.supervisedDemoMode, true);
  });

  const out = {
    timestamp: new Date().toISOString(),
    summary: { total: passed + failed, passed, failed },
    results
  };
  fs.writeFileSync(path.join(__dirname, 'crop_disease_integration_tests.json'), JSON.stringify(out, null, 2));
  console.log('================================================================');
  console.log(`🎉 CROP KNOWLEDGE INTEGRATION SUMMARY: ${passed}/${passed + failed} Passed`);
  console.log('================================================================');
  if (failed > 0) process.exit(1);
}

runIntegrationTests().catch(err => {
  console.error('Fatal integration error:', err);
  process.exit(1);
});
