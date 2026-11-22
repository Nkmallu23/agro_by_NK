const fs = require('fs');
const path = require('path');

const keyMatch = fs.readFileSync(path.join(__dirname, 'backend', '.env'), 'utf8').match(/GEMINI_API_KEY\s*=\s*([^\r\n]+)/);
const apiKey = keyMatch[1].trim();

// Simulate what assistant.js does
const assistantCode = fs.readFileSync(path.join(__dirname, 'backend', 'routes', 'assistant.js'), 'utf8');

// Let's call the assistant endpoint on port 5000 directly and see what happens now
async function test() {
  const payload = JSON.stringify({
    messages: [{ role: 'user', content: 'ಟೊಮೇಟೊ ಗಿಡಗಳಿಗೆ ತಗಲುವ ಮುಖ್ಯ ರೋಗಗಳು ಯಾವುವು ಮತ್ತು ಹತೋಟಿ ಹೇಗೆ?' }],
    language: 'kn'
  });

  const res = await fetch('http://127.0.0.1:5000/api/assistant/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: payload
  });

  const json = await res.json();
  console.log('HTTP:', res.status);
  console.log('isLiveAI:', json.isLiveAI);
  console.log('provider:', json.provider);
  console.log('reply:', json.data?.reply?.slice(0, 300));
}

test();
