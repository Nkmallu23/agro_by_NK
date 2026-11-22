/**
 * Direct Live Google Gemini Verification Script for AI Assistant
 */
const fs = require('fs');
const path = require('path');

function getApiKey() {
  const envPath = path.join(__dirname, 'backend', '.env');
  if (fs.existsSync(envPath)) {
    const text = fs.readFileSync(envPath, 'utf8');
    const m = text.match(/GEMINI_API_KEY\s*=\s*([^\r\n]+)/);
    if (m && m[1]) return m[1].trim().replace(/^["']|["']$/g, '');
  }
  return process.env.GEMINI_API_KEY;
}

function mask(str) {
  if (!str) return '';
  return str.replace(/(AIza[0-9A-Za-z-_]{35}|AQ\.[0-9A-Za-z-_]{40,})/g, m => `${m.substring(0, 5)}...${m.substring(m.length - 4)}`);
}

async function testLiveGemini() {
  const apiKey = getApiKey();
  console.log('1. Checking API Key presence...');
  if (!apiKey) {
    console.error('No API key found!');
    process.exit(1);
  }
  console.log(`Key found: ${mask(apiKey)} (Length: ${apiKey.length})`);

  const model = 'gemini-3.8-flash';
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  console.log(`\n2. Sending Live Agricultural Query to Google Gemini (${model})...`);
  const payload = {
    contents: [
      {
        parts: [
          {
            text: 'You are AgroGuide AI. Answer in 2 lines in Kannada: How to control blast disease in paddy? Return JSON {"reply": "...", "status": "ok"}'
          }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.2,
      maxOutputTokens: 512,
      responseMimeType: 'application/json'
    }
  };

  try {
    const startTime = Date.now();
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify(payload)
    });
    const elapsed = Date.now() - startTime;
    console.log(`HTTP Status: ${res.status} (${res.statusText}) in ${elapsed}ms`);

    const rawText = await res.text();
    console.log(`Google Response Body Preview:\n${mask(rawText.substring(0, 400))}`);

    if (res.ok) {
      console.log('\n✅ Genuine Live Gemini Response Received!');
    } else {
      console.log(`\n⚠️ Google returned status ${res.status}. Fallback would be engaged.`);
    }
  } catch (err) {
    console.error('Fetch error:', mask(err.message));
  }
}

testLiveGemini();

