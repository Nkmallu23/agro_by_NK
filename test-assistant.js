/**
 * Unit & Integration Test for AgroGuide AI Farmer Assistant
 */
const app = require('./backend/server');

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✅ PASS: ${message}`);
    passed++;
  } else {
    console.error(`  ❌ FAIL: ${message}`);
    failed++;
  }
}

async function testEndpoint(method, path, body = null) {
  return new Promise((resolve) => {
    const req = {
      method,
      url: path,
      originalUrl: path,
      headers: { 'content-type': 'application/json' },
      body: body || {},
    };

    let statusCode = 200;
    const resHeaders = {};
    let responseData = null;

    const res = {
      statusCode: 200,
      setHeader: (k, v) => { resHeaders[k] = v; },
      status: (code) => { statusCode = code; res.statusCode = code; return res; },
      json: (data) => { responseData = data; resolve({ status: statusCode, body: data }); },
      send: (data) => { responseData = data; resolve({ status: statusCode, body: data }); },
      end: () => { resolve({ status: statusCode, body: responseData }); }
    };

    try {
      app.handle(req, res, (err) => {
        if (err) {
          resolve({ status: err.status || 500, body: { error: err.message } });
        } else {
          resolve({ status: 404, body: { message: 'Not found' } });
        }
      });
    } catch (e) {
      resolve({ status: 500, body: { error: e.message } });
    }
  });
}

async function runTests() {
  console.log('====================================================');
  console.log('🌾 AGROGUIDE – AI FARMER ASSISTANT TEST SUITE');
  console.log('====================================================\n');

  // Test 1: Empty messages validation
  console.log('Test 1: Input Validation - Empty messages rejection');
  const res1 = await testEndpoint('POST', '/api/assistant/chat', { messages: [] });
  assert(res1.status === 400, 'Rejects empty messages array with 400 Bad Request');
  assert(res1.body.success === false, 'Returns success: false');

  // Test 2: Oversized content validation
  console.log('\nTest 2: Input Validation - Message length limit');
  const longText = 'A'.repeat(2500);
  const res2 = await testEndpoint('POST', '/api/assistant/chat', {
    messages: [{ role: 'user', content: longText }]
  });
  assert(res2.status === 400, 'Rejects >2000 character messages with 400');

  // Test 3: Kannada query (Paddy Blast)
  console.log('\nTest 3: Kannada Query - Paddy Blast (ಭತ್ತದ ಬೆಂಕಿ ರೋಗ)');
  const res3 = await testEndpoint('POST', '/api/assistant/chat', {
    messages: [
      { role: 'user', content: 'ಭತ್ತದ ಬೆಳೆಯಲ್ಲಿ ಬೆಂಕಿ ರೋಗ ನಿಯಂತ್ರಣ ಹೇಗೆ?' }
    ],
    language: 'kn',
    cropContext: 'rice'
  });
  assert(res3.status === 200, 'Responds with HTTP 200 OK');
  assert(res3.body.success === true, 'Success flag is true');
  assert(typeof res3.body.isLiveAI === 'boolean', 'Includes isLiveAI flag');
  assert(res3.body.data && res3.body.data.reply.length > 50, 'Contains substantive reply');
  assert(Array.isArray(res3.body.data.verifiedFacts), 'Provides verified facts array');
  assert(res3.body.data.verifiedFacts.length > 0, 'Verified facts has items');
  assert(Array.isArray(res3.body.data.suggestions), 'Provides suggestions array');
  assert(Array.isArray(res3.body.data.suggestedFollowUps), 'Provides suggested follow-ups');

  // Test 4: English query (Organic Farming & Jeevamrutha)
  console.log('\nTest 4: English Query - Organic Jeevamrutha preparation');
  const res4 = await testEndpoint('POST', '/api/assistant/chat', {
    messages: [
      { role: 'user', content: 'How do I prepare Jeevamrutha for 1 acre organically?' }
    ],
    language: 'en'
  });
  assert(res4.status === 200, 'Responds with HTTP 200 OK');
  assert(res4.body.data && res4.body.data.reply.includes('Jeevamrutha'), 'Mentions Jeevamrutha in reply');
  assert(res4.body.data.verifiedFacts.length > 0, 'Includes verified facts in English');

  // Test 5: Multi-turn Conversation
  console.log('\nTest 5: Multi-turn Conversation Context');
  const res5 = await testEndpoint('POST', '/api/assistant/chat', {
    messages: [
      { role: 'user', content: 'What is attacking my tomato leaves?' },
      { role: 'assistant', content: 'It could be whiteflies or leaf curl virus.' },
      { role: 'user', content: 'What organic spray can I use right now?' }
    ],
    language: 'en',
    cropContext: 'tomato'
  });
  assert(res5.status === 200, 'Multi-turn conversation responds with HTTP 200');
  assert(res5.body.data && res5.body.data.reply.length > 0, 'Provides follow-up reply in context');

  // Test 6: Security - Zero API key exposure
  console.log('\nTest 6: Security - API Key Redaction Check');
  const serialized = JSON.stringify(res3) + JSON.stringify(res4) + JSON.stringify(res5);
  const rawKeyDetected = /AQ\.Ab[0-9A-Za-z-_]{40,}/.test(serialized) || /AIza[0-9A-Za-z-_]{30,}/.test(serialized);
  assert(!rawKeyDetected, 'No raw Gemini API keys are exposed in responses');

  console.log('\n====================================================');
  console.log(`TEST SUMMARY: ${passed} Passed, ${failed} Failed`);
  console.log('====================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runTests();

