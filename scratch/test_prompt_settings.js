const fs = require('fs');
const path = require('path');

const envContent = fs.readFileSync(path.join(__dirname, '..', 'backend', '.env'), 'utf8');
const match = envContent.match(/GEMINI_API_KEY=(.*)/);
const apiKey = match ? match[1].trim() : '';

const imgBuf = fs.readFileSync(path.join(__dirname, 'real_images', 'healthy_maize.jpg'));
const base64Data = imgBuf.toString('base64');

// Read the prompt generator from scanner.js
// We will extract buildSmartScannerPrompt directly
const scannerSource = fs.readFileSync(path.join(__dirname, '..', 'backend', 'routes', 'scanner.js'), 'utf8');
const evalScope = {};
const fnMatch = scannerSource.match(/function buildSmartScannerPrompt[\s\S]*?return `[\s\S]*?`;\s*\}/);

let promptText = '';
if (fnMatch) {
  const fn = new Function('userCategory', 'language', 'cropContext', 'plantPart', fnMatch[0] + '\nreturn buildSmartScannerPrompt(userCategory, language, cropContext, plantPart);');
  promptText = fn('plant', 'kn', { name: { en: 'Maize (Corn)', kn: 'ಮೆಕ್ಕೆಜೋಳ' }, scientificName: 'Zea mays', id: 'maize' }, 'leaf');
}

console.log('Prompt length:', promptText.length);

async function testFullPrompt(withJsonMime, maxTokens) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`;
  const startTime = Date.now();
  try {
    const config = {
      temperature: 0.1,
      maxOutputTokens: maxTokens
    };
    if (withJsonMime) {
      config.responseMimeType = 'application/json';
    }

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: promptText },
              {
                inline_data: {
                  mime_type: 'image/jpeg',
                  data: base64Data
                }
              }
            ]
          }
        ],
        generationConfig: config
      }),
      signal: AbortSignal.timeout(30000)
    });

    const data = await res.json();
    const duration = Date.now() - startTime;
    if (res.ok) {
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
      console.log(`✅ [withJsonMime=${withJsonMime}, maxTokens=${maxTokens}] HTTP 200 in ${duration}ms! Text length: ${text.length}`);
      console.log('Sample text:', text.substring(0, 150));
    } else {
      console.log(`❌ [withJsonMime=${withJsonMime}, maxTokens=${maxTokens}] HTTP ${res.status} in ${duration}ms:`, data.error?.message?.substring(0, 100));
    }
  } catch (e) {
    console.log(`❌ [withJsonMime=${withJsonMime}, maxTokens=${maxTokens}] Error in ${Date.now() - startTime}ms:`, e.message);
  }
}

async function run() {
  console.log('Test 1: withJsonMime=true, maxTokens=8192');
  await testFullPrompt(true, 8192);
  await new Promise(r => setTimeout(r, 2000));

  console.log('Test 2: withJsonMime=false, maxTokens=4096');
  await testFullPrompt(false, 4096);
  await new Promise(r => setTimeout(r, 2000));

  console.log('Test 3: withJsonMime=true, maxTokens=2048');
  await testFullPrompt(true, 2048);
}

run();
