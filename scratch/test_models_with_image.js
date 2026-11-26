const fs = require('fs');
const path = require('path');

const envContent = fs.readFileSync(path.join(__dirname, '..', 'backend', '.env'), 'utf8');
const match = envContent.match(/GEMINI_API_KEY=(.*)/);
const apiKey = match ? match[1].trim() : '';

const imgBuf = fs.readFileSync(path.join(__dirname, 'real_images', 'healthy_maize.jpg'));
const base64Data = imgBuf.toString('base64');

function maskSecrets(str) {
  if (!str) return '';
  if (apiKey) str = str.replace(new RegExp(apiKey, 'g'), '[REDACTED_API_KEY]');
  return str;
}

const candidateModels = [
  'gemini-3.1-flash-lite-image',
  'gemini-3.1-flash-image',
  'gemini-2.5-flash-image',
  'gemini-3.1-flash-lite',
  'gemini-flash-latest',
  'gemini-pro-latest',
  'gemini-3.6-flash',
  'gemini-3.7-flash',
  'gemini-3.5-flash-lite',
  'gemini-flash-lite-latest'
];

async function probeImageModels() {
  console.log('Testing multimodal image generateContent across active Google models...');

  for (const m of candidateModels) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${apiKey}`;
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: 'Describe the main subject in 5 words or less.' },
                {
                  inline_data: {
                    mime_type: 'image/jpeg',
                    data: base64Data
                  }
                }
              ]
            }
          ]
        }),
        signal: AbortSignal.timeout(15000)
      });

      const data = await res.json();
      if (res.ok) {
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
        console.log(`✅ ${m.padEnd(30)} | HTTP 200 | Response: "${text}"`);
      } else {
        const errMsg = maskSecrets(data.error?.message || JSON.stringify(data.error));
        console.log(`❌ ${m.padEnd(30)} | HTTP ${res.status} | Error: ${errMsg.substring(0, 100)}...`);
      }
    } catch (e) {
      console.log(`❌ ${m.padEnd(30)} | Error: ${maskSecrets(e.message)}`);
    }
    await new Promise(r => setTimeout(r, 1200));
  }
}

probeImageModels();
