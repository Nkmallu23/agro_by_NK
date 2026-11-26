const fs = require('fs');
const path = require('path');

const envContent = fs.readFileSync(path.join(__dirname, '..', 'backend', '.env'), 'utf8');
const match = envContent.match(/GEMINI_API_KEY=(.*)/);
const apiKey = match ? match[1].trim() : '';

console.log('Testing Gemini API key presence:', !!apiKey);

const models = [
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-1.5-flash',
  'gemini-3-flash-preview',
  'gemini-3.5-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-3.5-flash'
];

async function checkModels() {
  for (const m of models) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${apiKey}`;
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: 'Respond with exactly one word: PONG' }] }]
        })
      });
      const data = await res.json();
      if (res.ok) {
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        console.log(`✅ Model ${m}: OK -> ${text}`);
      } else {
        console.log(`❌ Model ${m}: status ${res.status} -> ${JSON.stringify(data.error?.message || data.error)}`);
      }
    } catch (e) {
      console.log(`❌ Model ${m}: network error ${e.message}`);
    }
    await new Promise(r => setTimeout(r, 1000));
  }
}

checkModels();
