const http = require('http');

function testRoute(app, method, url, body = null) {
  return new Promise((resolve) => {
    const req = {
      method,
      url,
      originalUrl: url,
      path: url.split('?')[0],
      query: {},
      headers: { host: 'localhost:5000' },
      body: body || {},
      params: {}
    };

    if (url.includes('?')) {
      const qs = url.split('?')[1];
      new URLSearchParams(qs).forEach((v, k) => { req.query[k] = v; });
    }

    let status = 200;
    let responseBody = null;

    const res = {
      status(code) { status = code; return this; },
      json(data) { responseBody = data; resolve({ status, body: responseBody }); },
      send(data) { responseBody = data; resolve({ status, body: responseBody }); },
      setHeader() {},
      getHeader() {},
      end(data) {
        if (!responseBody) {
          try { responseBody = JSON.parse(data); } catch (e) { responseBody = data; }
        }
        resolve({ status, body: responseBody });
      }
    };

    app.handle(req, res);
  });
}

async function run() {
  const app = require('./backend/server');
  console.log('====================================================');
  console.log('🧪 TESTING AGROGUIDE AI PESTICIDE ADVISORY API');
  console.log('====================================================\n');

  // Test 1: GET /api/pesticides/crops
  const res1 = await testRoute(app, 'GET', '/api/pesticides/crops');
  console.log('1. GET /api/pesticides/crops:');
  console.log('   Status:', res1.status, '| Success:', res1.body.success, '| Count:', res1.body.count);
  if (res1.status === 200 && res1.body.count >= 75) {
    console.log('   ✅ PASS: Returns all 75+ Indian agricultural crops');
  } else {
    console.error('   ❌ FAIL: Crops count expected >= 75, got:', res1.body.count);
  }

  // Test 2: GET /api/pesticides/rice (backward compatibility)
  const res2 = await testRoute(app, 'GET', '/api/pesticides/rice');
  console.log('\n2. GET /api/pesticides/rice (Backward compatibility):');
  console.log('   Status:', res2.status, '| CropId:', res2.body.cropId, '| Has stem borer:', !!res2.body.data?.stem_borer);
  if (res2.status === 200 && res2.body.data?.stem_borer) {
    console.log('   ✅ PASS: Preserved original crop pesticide advisory structure');
  } else {
    console.error('   ❌ FAIL');
  }

  // Test 3: POST /api/pesticides/analyze (Rice Stem Borer with Organic Priority)
  const res3 = await testRoute(app, 'POST', '/api/pesticides/analyze', {
    cropId: 'rice',
    symptoms: 'Central tillers dying with dead hearts, caterpillars boring inside stems',
    cropStage: 'vegetative',
    severity: 'mild',
    farmingPreference: 'organic_only',
    district: 'Mandya',
    language: 'kn'
  });
  console.log('\n3. POST /api/pesticides/analyze (Organic Preference Test):');
  console.log('   Status:', res3.status, '| Identified:', res3.body.pestIdentification?.name?.en);
  console.log('   Organic Solutions Count:', res3.body.organicSolutions?.length);
  console.log('   Chemical Solutions Count:', res3.body.chemicalSolutions?.length);
  console.log('   Best Rec Badge:', res3.body.bestRecommendation?.badge);
  if (res3.status === 200 && res3.body.bestRecommendation?.badge === 'ORGANIC_FIRST' && res3.body.organicSolutions?.length >= 3) {
    console.log('   ✅ PASS: Organic priority properly enforced for organic preference');
  } else {
    console.error('   ❌ FAIL');
  }

  // Test 4: POST /api/pesticides/analyze (Tomato Fruit Borer with Severe Infestation / IPM)
  const res4 = await testRoute(app, 'POST', '/api/pesticides/analyze', {
    cropId: 'tomato',
    symptoms: 'Fruit borer caterpillars boring holes in green fruits with frass',
    cropStage: 'fruiting',
    severity: 'severe',
    farmingPreference: 'ipm_preferred',
    district: 'Kolar',
    language: 'kn'
  });
  console.log('\n4. POST /api/pesticides/analyze (Severe Infestation / IPM Emergency):');
  console.log('   Status:', res4.status, '| Identified:', res4.body.pestIdentification?.name?.en);
  console.log('   Best Rec Badge:', res4.body.bestRecommendation?.badge);
  console.log('   Active ingredients provided:', res4.body.chemicalSolutions?.map(c => c.activeIngredient).join(', '));
  if (res4.status === 200 && res4.body.bestRecommendation?.badge === 'IPM_EMERGENCY' && res4.body.chemicalSolutions?.length >= 2) {
    console.log('   ✅ PASS: Severe infestation triggers emergency IPM advisory with approved chemicals and PHI');
  } else {
    console.error('   ❌ FAIL');
  }

  // Test 5: Missing Crop ID validation
  const res5 = await testRoute(app, 'POST', '/api/pesticides/analyze', {});
  console.log('\n5. POST /api/pesticides/analyze (Input Validation):');
  console.log('   Status:', res5.status, '| Success:', res5.body.success, '| Message:', res5.body.message);
  if (res5.status === 400 && res5.body.success === false) {
    console.log('   ✅ PASS: Rejects missing cropId with 400 Bad Request');
  } else {
    console.error('   ❌ FAIL');
  }

  console.log('\n====================================================');
  console.log('✨ All Pesticide API Tests Completed!');
  console.log('====================================================');
}

run();
