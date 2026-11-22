const fs = require('fs');
const path = require('path');

const keyMatch = fs.readFileSync(path.join(__dirname, 'backend', '.env'), 'utf8').match(/GEMINI_API_KEY\s*=\s*([^\r\n]+)/);
const apiKey = keyMatch[1].trim();

async function compare() {
  const t1 = Date.now();
  // 1. With query param ?key=
  const res1 = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: "hi" }] }] })
  });
  console.log('Query param ?key=: HTTP', res1.status, 'Time:', Date.now() - t1, 'ms');

  const t2 = Date.now();
  // 2. With header x-goog-api-key
  const res2 = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey
    },
    body: JSON.stringify({ contents: [{ parts: [{ text: "hi" }] }] })
  });
  console.log('Header x-goog-api-key: HTTP', res2.status, 'Time:', Date.now() - t2, 'ms');
}

compare().catch(console.error);
