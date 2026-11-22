/**
 * Live Gemini Text Generation Verification Script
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

function maskKey(key) {
  if (!key) return 'MISSING';
  return key.substring(0, 6) + '...' + key.substring(key.length - 4) + ` (${key.length} chars)`;
}

async function verifyLiveGeneration() {
  console.log('========================================================================');
  console.log('🌾 AGROGUIDE – LIVE GEMINI GENERATION VERIFICATION');
  console.log('========================================================================\n');

  // Task 2: Check API key without exposing
  const apiKey = getApiKey();
  console.log('Task 2: API Key Configuration Check:');
  console.log(`- API Key Configured: ${!!apiKey}`);
  console.log(`- API Key Fingerprint: ${maskKey(apiKey)}`);
  if (!apiKey) {
    console.error('ERROR: No valid API key found in backend/.env');
    process.exit(1);
  }

  // Task 3: Verify configured model using Google's official API
  console.log('\nTask 3: Verify Configured Model against Google API:');
  const configuredModel = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
  console.log(`- Configured Model: ${configuredModel}`);

  try {
    const modelsRes = await fetch('https://generativelanguage.googleapis.com/v1beta/models', {
      headers: { 'x-goog-api-key': apiKey }
    });
    console.log(`- Google Models API HTTP Status: ${modelsRes.status} ${modelsRes.statusText}`);
    if (modelsRes.ok) {
      const modelsData = await modelsRes.json();
      const modelInfo = (modelsData.models || []).find(m => m.name === `models/${configuredModel}`);
      if (modelInfo) {
        console.log(`- Model Exists in Google Catalog: YES`);
        console.log(`- Display Name: ${modelInfo.displayName}`);
        console.log(`- Supported Generation Methods: ${JSON.stringify(modelInfo.supportedGenerationMethods)}`);
        console.log(`- Thinking Supported: ${modelInfo.thinking}`);
      } else {
        console.log(`- Model Exists in Google Catalog: NO`);
      }
    } else {
      const errText = await modelsRes.text();
      console.log(`- Google Models Error: ${errText}`);
    }
  } catch (err) {
    console.error(`- Network error querying models: ${err.message}`);
  }

  // Task 4 & 5: Send one simple live request
  console.log('\nTask 4 & 5: Live Text Generation Request:');
  const query = 'Explain how to identify healthy tomato plants.';
  console.log(`- Prompt: "${query}"`);

  // Direct Google API Call
  console.log(`- Sending directly to Google endpoint: https://generativelanguage.googleapis.com/v1beta/models/${configuredModel}:generateContent`);
  const startTime = Date.now();
  let googleStatus = 0;
  let googleStatusText = '';
  let googleResponseData = null;
  let googleLatency = 0;

  try {
    const directRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${configuredModel}:generateContent`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: `You are AgroGuide AI. Answer in 2 short bullet points: ${query}` }]
          }
        ],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 256
        }
      })
    });

    googleLatency = Date.now() - startTime;
    googleStatus = directRes.status;
    googleStatusText = directRes.statusText;
    const bodyText = await directRes.text();

    try {
      googleResponseData = JSON.parse(bodyText);
    } catch (e) {
      googleResponseData = bodyText;
    }

    console.log(`- Actual HTTP Status: ${googleStatus} ${googleStatusText}`);
    console.log(`- Response Latency: ${googleLatency}ms`);
    console.log(`- Actual Model Name: ${configuredModel}`);

    if (directRes.ok) {
      const generatedText = googleResponseData?.candidates?.[0]?.content?.parts?.[0]?.text;
      console.log(`- Actual Generated Response:\n${generatedText}`);
      console.log(`- isLiveAI: true`);
      console.log(`- Provider: Google Gemini (${configuredModel})`);
    } else {
      console.log(`- Google Response Body:`, JSON.stringify(googleResponseData, null, 2));
      if (googleStatus === 503) {
        console.log(`- Diagnosis: Google upstream model capacity spike (503 Service Unavailable).`);
      } else if (googleStatus === 429) {
        console.log(`- Diagnosis: Google upstream API quota / rate limit reached (429 Too Many Requests).`);
      }
    }
  } catch (err) {
    console.error(`- Direct call network error: ${err.message}`);
  }

  // Now test AgroGuide Assistant Endpoint
  console.log('\nTask 5 (cont.): Testing AgroGuide Assistant Pipeline (/api/assistant/chat):');
  const app = require('./backend/server');
  const assistantStartTime = Date.now();

  const assistantReq = {
    method: 'POST',
    url: '/api/assistant/chat',
    originalUrl: '/api/assistant/chat',
    headers: { 'content-type': 'application/json' },
    body: {
      messages: [{ role: 'user', content: query }],
      language: 'en',
      cropContext: 'tomato'
    }
  };

  let assistantResCode = 200;
  let assistantResData = null;

  await new Promise((resolve) => {
    const res = {
      statusCode: 200,
      setHeader: () => {},
      status: function(c) { this.statusCode = c; assistantResCode = c; return this; },
      json: function(d) { assistantResData = d; resolve(); }
    };
    app.handle(assistantReq, res, () => resolve());
  });

  const assistantLatency = Date.now() - assistantStartTime;
  console.log(`- AgroGuide HTTP Status: ${assistantResCode}`);
  console.log(`- Pipeline Latency: ${assistantLatency}ms`);
  console.log(`- isLiveAI: ${assistantResData?.isLiveAI}`);
  console.log(`- Provider: ${assistantResData?.provider}`);
  console.log(`- Summary: ${assistantResData?.data?.summary}`);

  // Task 6: If successful, repeat with Kannada query
  if (googleStatus === 200) {
    console.log('\nTask 6: Repeat with Kannada Agricultural Question:');
    const knQuery = 'ಟೊಮೇಟೊ ಗಿಡ ಆರೋಗ್ಯವಾಗಿದೆಯೇ ಎಂದು ತಿಳಿಯುವುದು ಹೇಗೆ?';
    console.log(`- Kannada Prompt: "${knQuery}"`);

    const knRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${configuredModel}:generateContent`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: `You are AgroGuide AI. Answer in 2 short bullet points in Kannada: ${knQuery}` }]
          }
        ],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 256
        }
      })
    });

    console.log(`- Kannada Query HTTP Status: ${knRes.status} ${knRes.statusText}`);
    if (knRes.ok) {
      const knData = await knRes.json();
      const knGeneratedText = knData?.candidates?.[0]?.content?.parts?.[0]?.text;
      console.log(`- Kannada Generated Response:\n${knGeneratedText}`);
    } else {
      console.log(`- Kannada Query Failed with status: ${knRes.status}`);
    }
  } else {
    console.log('\nTask 6: Skipped Kannada live call because initial English call did not return HTTP 200.');
  }

  console.log('\n========================================================================');
  console.log('VERIFICATION RUN COMPLETE');
  console.log('========================================================================\n');
}

verifyLiveGeneration();

