const app = require('./backend/server');

// Helper to invoke Express routes directly
function testRoute(method, path, body = null) {
  return new Promise((resolve) => {
    const req = {
      method,
      url: path,
      originalUrl: path,
      body: body || {},
      headers: { 'content-type': 'application/json' }
    };
    const res = {
      statusCode: 200,
      status(code) { this.statusCode = code; return this; },
      json(data) { resolve({ status: this.statusCode, data }); },
      send(data) { resolve({ status: this.statusCode, data }); },
      setHeader() {}
    };
    app.handle(req, res, (err) => {
      resolve({ status: err ? (err.status || 500) : 404, error: err });
    });
  });
}

// Sample 1x1 test image
const dummyImage = 'data:image/jpeg;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

async function run() {
  console.log('========================================================================');
  console.log('🚀 AgroGuide Full System Integration Test Suite');
  console.log('========================================================================\n');

  const tests = [
    { name: '1. API Status Check', path: '/api/status', method: 'GET' },
    { name: '2. Crops Catalog (Rice, Ragi, etc.)', path: '/api/crops', method: 'GET' },
    { name: '3. Crop Detail (Rice)', path: '/api/crops/rice', method: 'GET' },
    { name: '4. Pesticide Advisory (Rice)', path: '/api/pesticides/rice', method: 'GET' },
    { name: '5. Organic Farming Guidelines', path: '/api/organic', method: 'GET' },
    { name: '6. Crop Diseases Catalog', path: '/api/diseases', method: 'GET' },
    { name: '7. Karnataka Weather Advisory', path: '/api/weather', method: 'GET' },
    { name: '8. Learning Center Articles', path: '/api/articles', method: 'GET' },
    {
      name: '9. Farmer Profile Save',
      path: '/api/farmers',
      method: 'POST',
      body: { name: 'Basavaraj Gowda', village: 'Shivalli', district: 'Mandya', preferredLanguage: 'kn', crops: ['rice', 'ragi'] }
    },
    {
      name: '10. Expert Question Submission',
      path: '/api/questions',
      method: 'POST',
      body: { name: 'Basavaraj Gowda', crop: 'rice', category: 'Pest Management', question: 'How to safely control leaf folder?' }
    },
    {
      name: '11. Admin Secure Login',
      path: '/api/admin/login',
      method: 'POST',
      body: { username: 'admin', password: 'admin123' }
    },
    {
      name: '12. AI Scanner Config Check (/api/scanner/config)',
      path: '/api/scanner/config',
      method: 'GET'
    },
    {
      name: '13. AI Smart Scanner – Plant Diagnostic',
      path: '/api/scanner/analyze',
      method: 'POST',
      body: { category: 'plant', image: dummyImage, language: 'kn' }
    },
    {
      name: '14. AI Smart Scanner – Soil Diagnostic',
      path: '/api/scanner/analyze',
      method: 'POST',
      body: { category: 'soil', image: dummyImage, language: 'kn' }
    },
    {
      name: '15. AI Smart Scanner – Fertilizer OCR & Safety',
      path: '/api/scanner/analyze',
      method: 'POST',
      body: { category: 'fertilizer', image: dummyImage, language: 'kn' }
    },
    {
      name: '16. AI Smart Scanner – Seed Variety & Germination',
      path: '/api/scanner/analyze',
      method: 'POST',
      body: { category: 'seed', image: dummyImage, language: 'kn' }
    },
    {
      name: '17. AI Farmer Assistant Chat (/api/assistant/chat)',
      path: '/api/assistant/chat',
      method: 'POST',
      body: { messages: [{ role: 'user', content: 'ಭತ್ತದ ಬೆಂಕಿ ರೋಗ ನಿಯಂತ್ರಣ ಹೇಗೆ?' }], language: 'kn' }
    }
  ];

  let passed = 0;
  for (const t of tests) {
    try {
      const res = await testRoute(t.method, t.path, t.body);
      if (res.status >= 200 && res.status < 300) {
        console.log(`✅ [PASS] ${t.name} (HTTP ${res.status})`);
        passed++;
      } else {
        console.error(`❌ [FAIL] ${t.name} (HTTP ${res.status}):`, res.data);
      }
    } catch (err) {
      console.error(`❌ [ERROR] ${t.name}:`, err.message);
    }
  }

  console.log(`\n========================================================================`);
  console.log(`✨ Integration Results: ${passed}/${tests.length} Endpoints Passed!`);
  console.log(`========================================================================\n`);

  process.exit(passed === tests.length ? 0 : 1);
}

run();
