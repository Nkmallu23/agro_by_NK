const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const envContent = fs.readFileSync(path.join(__dirname, '..', 'backend', '.env'), 'utf8');
const match = envContent.match(/GEMINI_API_KEY=(.*)/);
const apiKey = match ? match[1].trim() : '';

function maskSecrets(str) {
  if (!str) return '';
  if (apiKey) str = str.replace(new RegExp(apiKey, 'g'), '[REDACTED_API_KEY]');
  return str;
}

const PRIMARY_MODEL = 'gemini-3.5-flash-lite';
const FALLBACK_MODEL = 'gemini-flash-lite-latest';

async function runHealthCheck() {
  console.log('========================================================================');
  console.log('🏥 AGROGUIDE PHASE 6 — LIGHTWEIGHT API HEALTH CHECK');
  console.log('========================================================================\n');

  const report = {
    timestamp: new Date().toISOString(),
    primaryModel: PRIMARY_MODEL,
    fallbackModel: FALLBACK_MODEL,
    textProbe: null,
    imageProbe: null,
    isOperational: false
  };

  // Step 1: Minimal text request to primary model
  console.log(`[1/2] Sending minimal text probe to primary model: ${PRIMARY_MODEL}...`);
  const textStart = Date.now();
  try {
    const textEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/${PRIMARY_MODEL}:generateContent?key=${apiKey}`;
    const res = await fetch(textEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: 'PONG' }] }]
      }),
      signal: AbortSignal.timeout(15000)
    });
    const textData = await res.json();
    const textDuration = Date.now() - textStart;
    if (res.ok) {
      const respText = textData.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
      console.log(`  ✅ Text Probe SUCCESS: HTTP 200 in ${textDuration}ms -> "${respText}"`);
      report.textProbe = { success: true, httpStatus: 200, durationMs: textDuration, response: respText };
    } else {
      const errMsg = maskSecrets(textData.error?.message || JSON.stringify(textData.error));
      console.log(`  ❌ Text Probe FAILED: HTTP ${res.status} in ${textDuration}ms -> ${errMsg.substring(0, 100)}`);
      report.textProbe = { success: false, httpStatus: res.status, durationMs: textDuration, error: errMsg };
    }
  } catch (e) {
    console.log(`  ❌ Text Probe Error: ${maskSecrets(e.message)}`);
    report.textProbe = { success: false, error: maskSecrets(e.message) };
  }

  // Step 2: Minimal image request using real test photograph
  const imgPath = path.join(__dirname, 'real_images', 'healthy_maize.jpg');
  const fileBuf = fs.readFileSync(imgPath);
  const sha256 = crypto.createHash('sha256').update(fileBuf).digest('hex');
  const base64Data = fileBuf.toString('base64');

  console.log(`\n[2/2] Sending minimal image probe using healthy_maize.jpg (${fileBuf.length} bytes, SHA-256: ${sha256.substring(0, 12)}...)...`);
  const imgStart = Date.now();
  try {
    const imgEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/${PRIMARY_MODEL}:generateContent?key=${apiKey}`;
    const res = await fetch(imgEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: 'Describe in 3 words' },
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
      signal: AbortSignal.timeout(20000)
    });
    const imgData = await res.json();
    const imgDuration = Date.now() - imgStart;
    if (res.ok) {
      const respImg = imgData.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
      console.log(`  ✅ Image Probe SUCCESS: HTTP 200 in ${imgDuration}ms -> "${respImg}"`);
      report.imageProbe = { success: true, httpStatus: 200, durationMs: imgDuration, response: respImg };
      report.isOperational = true;
    } else {
      const errMsg = maskSecrets(imgData.error?.message || JSON.stringify(imgData.error));
      console.log(`  ❌ Image Probe FAILED: HTTP ${res.status} in ${imgDuration}ms -> ${errMsg.substring(0, 120)}`);
      report.imageProbe = { success: false, httpStatus: res.status, durationMs: imgDuration, error: errMsg };
      report.isOperational = false;
    }
  } catch (e) {
    console.log(`  ❌ Image Probe Error: ${maskSecrets(e.message)}`);
    report.imageProbe = { success: false, error: maskSecrets(e.message) };
    report.isOperational = false;
  }

  console.log('\n========================================================================');
  console.log(`API Health Check Result: ${report.isOperational ? 'OPERATIONAL (Image Inference Ready)' : 'DEGRADED / UNAVAILABLE (Multimodal 503 / 429)'}`);
  console.log('========================================================================\n');

  fs.writeFileSync(
    path.join(__dirname, 'gemini_api_health_phase6.json'),
    JSON.stringify(report, null, 2)
  );

  return report;
}

runHealthCheck();
