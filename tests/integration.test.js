const assert = require('assert');
const { invokeApp } = require('./fixtures/mockRequest');

async function run() {
  console.log('=== AgroGuide Consolidated Integration Tests ===');
  let passed = 0;

  const checks = [
    ['GET /api/health', 'GET', '/api/health', null, (r) => assert.strictEqual(r.status, 200) || assert.strictEqual(r.data.ok, true)],
    ['GET /api/status', 'GET', '/api/status', null, (r) => assert.strictEqual(r.status, 200)],
    ['GET /api/crops (75 crops)', 'GET', '/api/crops', null, (r) => {
      assert.strictEqual(r.status, 200);
      const list = Array.isArray(r.data) ? r.data : r.data.data;
      assert.strictEqual(list.length, 75);
    }],
    ['GET /api/crops/rice', 'GET', '/api/crops/rice', null, (r) => assert.strictEqual(r.status, 200)],
    ['GET /api/crops/bengal_gram (Chickpea)', 'GET', '/api/crops/bengal_gram', null, (r) => assert.strictEqual(r.status, 200)],
    ['GET /api/pesticides/crops', 'GET', '/api/pesticides/crops', null, (r) => {
      assert.strictEqual(r.status, 200);
      assert.strictEqual(r.data.data.length, 75);
    }],
    ['GET /api/pesticides/crops/bengal_gram/problems', 'GET', '/api/pesticides/crops/bengal_gram/problems?stageMode=all', null, (r) => {
      assert.strictEqual(r.status, 200);
      assert.ok(r.data.problems.length >= 1);
    }],
    ['GET /api/organic', 'GET', '/api/organic', null, (r) => assert.strictEqual(r.status, 200)],
    ['GET /api/diseases', 'GET', '/api/diseases', null, (r) => assert.strictEqual(r.status, 200)],
    ['GET /api/weather', 'GET', '/api/weather', null, (r) => assert.strictEqual(r.status, 200)],
    ['GET /api/articles', 'GET', '/api/articles', null, (r) => assert.strictEqual(r.status, 200)],
    ['POST /api/farmers', 'POST', '/api/farmers', { name: 'Basavaraj Gowda', village: 'Shivalli', district: 'Mandya', preferredLanguage: 'kn', crops: ['rice', 'ragi'] }, (r) => assert.strictEqual(r.status, 200)],
    ['POST /api/questions', 'POST', '/api/questions', { name: 'Basavaraj Gowda', crop: 'rice', category: 'Pest Management', question: 'How to safely control leaf folder?' }, (r) => assert.strictEqual(r.status, 201)],
    ['POST /api/admin/login', 'POST', '/api/admin/login', { username: 'admin', password: process.env.ADMIN_PASSWORD || 'admin123' }, (r) => assert.ok([200, 401].includes(r.status))],
    ['GET /api/scanner/config', 'GET', '/api/scanner/config', null, (r) => {
      assert.strictEqual(r.status, 200);
      assert.deepStrictEqual(r.data.supportedCategories, ['PLANT', 'SOIL', 'FERTILIZER_PRODUCT', 'SEED']);
    }],
    ['GET /api/scanner/crops', 'GET', '/api/scanner/crops', null, (r) => {
      assert.strictEqual(r.status, 200);
      assert.strictEqual(r.data.crops.length, 75);
    }]
  ];

  for (const [label, method, url, body, validate] of checks) {
    const res = await invokeApp(method, url, body);
    validate(res);
    console.log(`PASS: ${label} (HTTP ${res.status})`);
    passed++;
  }

  console.log(`\nIntegration Suite Passed: ${passed}/${checks.length}`);
}

run().catch((err) => {
  console.error('Integration test failed:', err);
  process.exit(1);
});
