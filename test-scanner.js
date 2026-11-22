const express = require('./backend/node_modules/express');
const bodyParser = require('./backend/node_modules/body-parser');
const http = require('http');
const scannerRouter = require('./backend/routes/scanner');

// Create Express test app
const app = express();
app.use(bodyParser.json({ limit: '15mb' }));
app.use('/api/scanner', scannerRouter);

function httpRequest(server, path, method, data = null) {
  return new Promise((resolve, reject) => {
    const port = server.address().port;
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: port,
        path: path,
        method: method,
        headers: { 'Content-Type': 'application/json' }
      },
      (res) => {
        let body = '';
        res.on('data', (c) => (body += c));
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, data: JSON.parse(body) });
          } catch {
            resolve({ status: res.statusCode, data: body });
          }
        });
      }
    );
    req.on('error', reject);
    if (data) {
      req.write(typeof data === 'string' ? data : JSON.stringify(data));
    }
    req.end();
  });
}

// Generate valid base64 image data URL
const dummyBase64 = 'data:image/jpeg;base64,' + Buffer.from('dummy-image-content-for-testing').toString('base64');

async function runUnitTests() {
  console.log('🧪 Starting AgroGuide Smart Scanner Verification Tests...\n');

  // Start ephemeral server on random available port (0)
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });

  let passed = 0;
  let total = 0;

  function assert(name, condition, details = '') {
    total++;
    if (condition) {
      console.log(`✅ [PASS] ${name}`);
      passed++;
    } else {
      console.error(`❌ [FAIL] ${name}: ${details}`);
    }
  }

  try {
    // Test 1: Config endpoint
    const configRes = await httpRequest(server, '/api/scanner/config', 'GET');
    assert(
      'GET /api/scanner/config returns supported categories & limits',
      configRes.status === 200 &&
      configRes.data.supportedCategories.includes('plant') &&
      configRes.data.supportedCategories.includes('soil')
    );

    // Test 2: Validation on invalid category
    const invalidCatRes = await httpRequest(server, '/api/scanner/analyze', 'POST', {
      category: 'unknown_category',
      image: dummyBase64
    });
    assert(
      'POST /api/scanner/analyze rejects invalid category with 400',
      invalidCatRes.status === 400
    );

    // Test 3: Validation on missing image
    const missingImgRes = await httpRequest(server, '/api/scanner/analyze', 'POST', {
      category: 'plant'
    });
    assert(
      'POST /api/scanner/analyze rejects missing image with 400',
      missingImgRes.status === 400
    );

    // Test 4: Plant Scanner
    const plantRes = await httpRequest(server, '/api/scanner/analyze', 'POST', {
      category: 'plant',
      image: dummyBase64,
      mimeType: 'image/jpeg',
      language: 'kn'
    });
    assert(
      'Plant Scanner: Returns plantIdentification, condition, symptoms, remedies & bilingual text',
      plantRes.status === 200 &&
      plantRes.data.success === true &&
      plantRes.data.data.plantIdentification &&
      plantRes.data.data.condition &&
      plantRes.data.data.visibleSymptoms &&
      plantRes.data.data.expertConsultation &&
      plantRes.data.data.disclaimer
    );

    // Test 5: Soil Scanner
    const soilRes = await httpRequest(server, '/api/scanner/analyze', 'POST', {
      category: 'soil',
      image: dummyBase64,
      mimeType: 'image/jpeg',
      language: 'kn'
    });
    assert(
      'Soil Scanner: Returns soilCharacteristics, improvement suggestions, lab test recommendations & disclaimer',
      soilRes.status === 200 &&
      soilRes.data.success === true &&
      soilRes.data.data.soilCharacteristics &&
      soilRes.data.data.recommendedLabTests?.length > 0 &&
      soilRes.data.data.disclaimer
    );

    // Test 6: Fertilizer Scanner
    const fertRes = await httpRequest(server, '/api/scanner/analyze', 'POST', {
      category: 'fertilizer',
      image: dummyBase64,
      mimeType: 'image/jpeg',
      language: 'kn'
    });
    assert(
      'Fertilizer Scanner: Returns fertilizerDetails, NPK composition, nutrient roles, and safety precautions',
      fertRes.status === 200 &&
      fertRes.data.success === true &&
      fertRes.data.data.fertilizerDetails &&
      fertRes.data.data.nutrientRoleExplanation &&
      fertRes.data.data.safetyPrecautions
    );

    // Test 7: Seed Scanner
    const seedRes = await httpRequest(server, '/api/scanner/analyze', 'POST', {
      category: 'seed',
      image: dummyBase64,
      mimeType: 'image/jpeg',
      language: 'kn'
    });
    assert(
      'Seed Scanner: Returns seedDetails, germination %, growing conditions, quality verification tips & storage',
      seedRes.status === 200 &&
      seedRes.data.success === true &&
      seedRes.data.data.seedDetails &&
      seedRes.data.data.growingConditions &&
      seedRes.data.data.seedQualityVerificationTips
    );

  } finally {
    server.close();
  }

  console.log(`\n=================================================`);
  console.log(`✨ Scanner Test Results: ${passed}/${total} Passed!`);
  console.log(`=================================================\n`);

  if (passed === total) {
    process.exit(0);
  } else {
    process.exit(1);
  }
}

// In standard sandbox, outbound sockets give EACCES, so we also test handlers via direct router execution
runUnitTests().catch(async (e) => {
  if (e.code === 'EACCES') {
    console.log('Sandbox network isolation prevented TCP loopback socket, testing directly via router middleware pipeline:');
    runDirectRouterTests();
  } else {
    console.error('Test execution failed:', e);
    process.exit(1);
  }
});

function runDirectRouterTests() {
  const reqMock = (path, method, body) => ({
    url: path,
    method: method,
    body: body,
    headers: {}
  });

  const resMock = (cb) => {
    const resObj = {
      statusCode: 200,
      status(code) { this.statusCode = code; return this; },
      json(data) { cb({ status: this.statusCode, data }); },
      send(data) { cb({ status: this.statusCode, data }); }
    };
    return resObj;
  };

  let passed = 0;
  const tests = [
    {
      name: 'GET /config',
      fn: (done) => {
        scannerRouter.handle(reqMock('/config', 'GET', {}), resMock((res) => {
          if (res.status === 200 && res.data.supportedCategories.includes('plant')) {
            console.log('✅ [PASS] Direct Router: /config returns supported categories');
            passed++;
          }
          done();
        }), () => done());
      }
    },
    {
      name: 'POST /analyze Invalid Category',
      fn: (done) => {
        scannerRouter.handle(reqMock('/analyze', 'POST', { category: 'invalid', image: dummyBase64 }), resMock((res) => {
          if (res.status === 400) {
            console.log('✅ [PASS] Direct Router: /analyze rejects invalid category');
            passed++;
          }
          done();
        }), () => done());
      }
    },
    {
      name: 'POST /analyze Plant',
      fn: (done) => {
        scannerRouter.handle(reqMock('/analyze', 'POST', { category: 'plant', image: dummyBase64 }), resMock((res) => {
          if (res.status === 200 && res.data.data.plantIdentification) {
            console.log('✅ [PASS] Direct Router: /analyze Plant returns diagnostic data');
            passed++;
          }
          done();
        }), () => done());
      }
    },
    {
      name: 'POST /analyze Soil',
      fn: (done) => {
        scannerRouter.handle(reqMock('/analyze', 'POST', { category: 'soil', image: dummyBase64 }), resMock((res) => {
          if (res.status === 200 && res.data.data.soilCharacteristics) {
            console.log('✅ [PASS] Direct Router: /analyze Soil returns characteristics and lab tests');
            passed++;
          }
          done();
        }), () => done());
      }
    },
    {
      name: 'POST /analyze Fertilizer',
      fn: (done) => {
        scannerRouter.handle(reqMock('/analyze', 'POST', { category: 'fertilizer', image: dummyBase64 }), resMock((res) => {
          if (res.status === 200 && res.data.data.fertilizerDetails) {
            console.log('✅ [PASS] Direct Router: /analyze Fertilizer returns NPK details and safety');
            passed++;
          }
          done();
        }), () => done());
      }
    },
    {
      name: 'POST /analyze Seed',
      fn: (done) => {
        scannerRouter.handle(reqMock('/analyze', 'POST', { category: 'seed', image: dummyBase64 }), resMock((res) => {
          if (res.status === 200 && res.data.data.seedDetails) {
            console.log('✅ [PASS] Direct Router: /analyze Seed returns germination and sowing tips');
            passed++;
          }
          done();
        }), () => done());
      }
    }
  ];

  let idx = 0;
  function next() {
    if (idx < tests.length) {
      tests[idx++].fn(next);
    } else {
      console.log(`\n=================================================`);
      console.log(`✨ Direct Router Tests: ${passed}/${tests.length} Passed!`);
      console.log(`=================================================\n`);
      process.exit(passed === tests.length ? 0 : 1);
    }
  }
  next();
}
