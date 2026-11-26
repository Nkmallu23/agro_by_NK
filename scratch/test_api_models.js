const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', 'backend', '.env');
const envText = fs.readFileSync(envPath, 'utf8');
const key = envText.match(/GEMINI_API_KEY\s*=\s*([^\r\n]+)/)[1].trim();

const models = [
  'gemini-3.5-flash',
  'gemini-3.5-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-flash-latest',
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
  'gemini-3-flash-preview'
];

async function probeModels() {
  console.log('Testing Gemini API Models for latency, availability & quota:');
  for (const m of models) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${key}`;
    const t0 = Date.now();
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: 'Respond with exactly: OK' }] }]
        }),
        signal: AbortSignal.timeout(10000)
      });
      const elapsed = Date.now() - t0;
      if (res.ok) {
        const data = await res.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        console.log(`[PASS] ${m.padEnd(26)} -> Status: ${res.status} (${elapsed}ms) Text: "${text}"`);
      } else {
        const err = await res.text();
        let errMsg = '';
        try {
          const parsed = JSON.parse(err);
          errMsg = parsed.error?.message || err;
        } catch(e) { errMsg = err; }
        console.log(`[FAIL] ${m.padEnd(26)} -> Status: ${res.status} (${elapsed}ms) Reason: ${errMsg.substring(0, 90)}`);
      }
    } catch (e) {
      const elapsed = Date.now() - t0;
      console.log(`[ERR ] ${m.padEnd(26)} -> (${elapsed}ms) ${e.name}: ${e.message}`);
    }
  }
}

probeModels().catch(console.error);
