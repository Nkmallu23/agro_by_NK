const assert = require('assert');
const { invokeApp } = require('./fixtures/mockRequest');

async function run() {
  console.log('=== AgroGuide Consolidated AI Assistant Tests ===');

  // 1. Empty messages validation
  const emptyRes = await invokeApp('POST', '/api/assistant/chat', { messages: [], language: 'en' });
  assert.strictEqual(emptyRes.status, 400);
  console.log('PASS: 1. Empty assistant messages rejected with HTTP 400');

  // 2. Kannada prompt handling (either live 200 or graceful fallback/503 without crash)
  const knRes = await invokeApp('POST', '/api/assistant/chat', {
    messages: [{ role: 'user', content: 'ಭತ್ತದ ಬೆಳೆಗೆ ಕಾಂಡ ಕೊರಕ ಕೀಟದ ನಿಯಂತ್ರಣ ಹೇಗೆ?' }],
    language: 'kn'
  });
  assert.ok([200, 503].includes(knRes.status), `Unexpected assistant status: ${knRes.status}`);
  console.log(`PASS: 2. Kannada assistant endpoint handled cleanly (HTTP ${knRes.status})`);
}

run().catch((err) => {
  console.error('Assistant test failed:', err);
  process.exit(1);
});
