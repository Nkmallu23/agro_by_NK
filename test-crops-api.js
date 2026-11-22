const app = require('./backend/server');

function testRoute(method, path, body = null) {
  return new Promise((resolve) => {
    const req = {
      method,
      url: path,
      originalUrl: path,
      query: {},
      params: {},
      body: body || {},
      headers: { 'content-type': 'application/json' }
    };

    // Parse query params if any
    const qIndex = path.indexOf('?');
    if (qIndex !== -1) {
      const qs = path.substring(qIndex + 1);
      req.url = path.substring(0, qIndex);
      req.query = Object.fromEntries(new URLSearchParams(qs));
    }

    const res = {
      statusCode: 200,
      status(code) { this.statusCode = code; return this; },
      json(data) { resolve({ status: this.statusCode, body: data }); },
      send(data) { resolve({ status: this.statusCode, body: data }); },
      setHeader() {}
    };

    app.handle(req, res, (err) => {
      resolve({ status: err ? (err.status || 500) : 404, error: err });
    });
  });
}

async function runTests() {
  console.log('========================================================================');
  console.log('🧪 Testing AgroGuide Crops API Endpoints');
  console.log('========================================================================\n');

  let passed = 0;
  let total = 0;

  async function check(name, fn) {
    total++;
    try {
      const ok = await fn();
      if (ok) {
        console.log(`✅ [PASS] ${name}`);
        passed++;
      } else {
        console.log(`❌ [FAIL] ${name}`);
      }
    } catch (e) {
      console.log(`❌ [ERROR] ${name}: ${e.message}`);
    }
  }

  // 1. All crops
  await check('1. GET /api/crops returns all 75 crops', async () => {
    const res = await testRoute('GET', '/api/crops');
    return res.status === 200 && res.body.success && res.body.count === 75;
  });

  // 2. Categories
  await check('2. GET /api/crops/categories returns 10 categories', async () => {
    const res = await testRoute('GET', '/api/crops/categories');
    return res.status === 200 && res.body.success && res.body.count === 10;
  });

  // 3. Search Rice
  await check('3. GET /api/crops/search?q=Rice finds Rice', async () => {
    const res = await testRoute('GET', '/api/crops/search?q=Rice');
    return res.status === 200 && res.body.data.some(c => c.id === 'rice');
  });

  // 4. Search ಭತ್ತ (Kannada)
  await check('4. GET /api/crops/search?q=ಭತ್ತ finds Rice in Kannada', async () => {
    const res = await testRoute('GET', '/api/crops/search?q=' + encodeURIComponent('ಭತ್ತ'));
    return res.status === 200 && res.body.data.some(c => c.id === 'rice');
  });

  // 5. Search Tomato
  await check('5. GET /api/crops/search?q=Tomato finds Tomato', async () => {
    const res = await testRoute('GET', '/api/crops/search?q=Tomato');
    return res.status === 200 && res.body.data.some(c => c.id === 'tomato');
  });

  // 6. Search ಟೊಮೇಟೊ (Kannada)
  await check('6. GET /api/crops/search?q=ಟೊಮೇಟೊ finds Tomato in Kannada', async () => {
    const res = await testRoute('GET', '/api/crops/search?q=' + encodeURIComponent('ಟೊಮೇಟೊ'));
    return res.status === 200 && res.body.data.some(c => c.id === 'tomato');
  });

  // 7. Search Groundnut
  await check('7. GET /api/crops/search?q=Groundnut finds Groundnut', async () => {
    const res = await testRoute('GET', '/api/crops/search?q=Groundnut');
    return res.status === 200 && res.body.data.some(c => c.id === 'groundnut');
  });

  // 8. Search ಅಡಿಕೆ (Kannada)
  await check('8. GET /api/crops/search?q=ಅಡಿಕೆ finds Arecanut in Kannada', async () => {
    const res = await testRoute('GET', '/api/crops/search?q=' + encodeURIComponent('ಅಡಿಕೆ'));
    return res.status === 200 && res.body.data.some(c => c.id === 'arecanut');
  });

  // 9. Filter Vegetables
  await check('9. GET /api/crops/category/vegetables returns 19 vegetables', async () => {
    const res = await testRoute('GET', '/api/crops/category/vegetables');
    return res.status === 200 && res.body.count === 19;
  });

  // 10. Filter Pulses
  await check('10. GET /api/crops/category/pulses returns 8 pulses', async () => {
    const res = await testRoute('GET', '/api/crops/category/pulses');
    return res.status === 200 && res.body.count === 8;
  });

  // 11. Combine Category and Search
  await check('11. GET /api/crops?q=tom&category=vegetables returns Tomato', async () => {
    const res = await testRoute('GET', '/api/crops?q=tom&category=vegetables');
    return res.status === 200 && res.body.data.length >= 1 && res.body.data[0].id === 'tomato';
  });

  // 12. Clear / Reset filter
  await check('12. GET /api/crops without query returns all 75 crops', async () => {
    const res = await testRoute('GET', '/api/crops');
    return res.status === 200 && res.body.data.length === 75;
  });

  // 13. Open Crop Details
  await check('13. GET /api/crops/rice returns full 22-field crop detail', async () => {
    const res = await testRoute('GET', '/api/crops/rice');
    const c = res.body.data;
    return res.status === 200 && c.id === 'rice' && c.scientificName && c.growthStages && c.pests && c.diseases && c.disclaimer;
  });

  // 14. Unknown crop name
  await check('14. GET /api/crops/unknown_crop_xyz returns 404', async () => {
    const res = await testRoute('GET', '/api/crops/unknown_crop_xyz');
    return res.status === 404 && res.body.success === false;
  });

  // 15. Pagination
  await check('15. GET /api/crops?page=1&limit=12 returns paginated response', async () => {
    const res = await testRoute('GET', '/api/crops?page=1&limit=12');
    return res.status === 200 && res.body.count === 12 && res.body.totalPages === 7 && res.body.hasMore === true;
  });

  // 16. Smart Crop Discovery (Red soil)
  await check('16. POST /api/crops/discover (Red soil) returns recommended crops', async () => {
    const res = await testRoute('POST', '/api/crops/discover', { soil: 'Red soil', season: 'kharif' });
    return res.status === 200 && res.body.success && res.body.data.length > 0;
  });

  console.log(`\n========================================================================`);
  console.log(`Results: ${passed} / ${total} tests passed (${Math.round((passed / total) * 100)}%)`);
  console.log(`========================================================================\n`);

  process.exit(passed === total ? 0 : 1);
}

runTests();
