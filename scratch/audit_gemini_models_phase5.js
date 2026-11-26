const fs = require('fs');
const path = require('path');

const envContent = fs.readFileSync(path.join(__dirname, '..', 'backend', '.env'), 'utf8');
const match = envContent.match(/GEMINI_API_KEY=(.*)/);
const apiKey = match ? match[1].trim() : '';

function maskSecrets(str) {
  if (!str) return '';
  return str.replace(new RegExp(apiKey, 'g'), '[REDACTED_API_KEY]');
}

const testModels = [
  'gemini-flash-lite-latest',
  'gemini-3.5-flash-lite',
  'gemini-3.8-flash',
  'gemini-3-flash-preview',
  'gemini-3.5-flash',
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-1.5-flash',
  'gemini-1.5-pro'
];

async function runModelAudit() {
  console.log('========================================================================');
  console.log('🔍 PHASE 5 GEMINI MODEL AVAILABILITY & HTTP STATUS CODE AUDIT');
  console.log('========================================================================\n');

  const results = [];

  for (const m of testModels) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${apiKey}`;
    const startTime = Date.now();
    let status = 0;
    let classification = 'UNKNOWN';
    let rawError = '';
    let success = false;
    let responseText = '';

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: 'Respond with exactly: PONG' }] }]
        }),
        signal: AbortSignal.timeout(15000)
      });
      status = res.status;
      const data = await res.json();
      if (res.ok) {
        success = true;
        responseText = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
        classification = 'OPERATIONAL (HTTP 200)';
      } else {
        rawError = maskSecrets(data.error?.message || JSON.stringify(data.error));
        if (status === 429) {
          if (rawError.toLowerCase().includes('quota') || rawError.toLowerCase().includes('limit: 20')) {
            classification = 'HTTP 429: HARD DAILY QUOTA EXHAUSTION';
          } else {
            classification = 'HTTP 429: TRANSIENT RATE LIMIT';
          }
        } else if (status === 503) {
          classification = 'HTTP 503: TEMPORARY OVERLOAD / HIGH DEMAND';
        } else if (status === 404) {
          classification = 'HTTP 404: UNAVAILABLE / DEPRECATED MODEL';
        } else if (status === 400) {
          classification = 'HTTP 400: INVALID REQUEST';
        } else if (status === 401 || status === 403) {
          classification = 'HTTP 401/403: AUTH / PERMISSION FAILURE';
        } else {
          classification = `HTTP ${status}: SERVER ERROR`;
        }
      }
    } catch (e) {
      if (e.name === 'TimeoutError' || e.message.includes('timeout')) {
        classification = 'NETWORK TIMEOUT';
      } else {
        classification = `NETWORK ERROR: ${maskSecrets(e.message)}`;
      }
      rawError = maskSecrets(e.message);
    }

    const durationMs = Date.now() - startTime;
    console.log(`Model: ${m.padEnd(25)} | Status: ${String(status).padEnd(3)} | ${classification}`);
    if (rawError) console.log(`   Details: ${rawError.substring(0, 160)}...`);
    if (responseText) console.log(`   Response: ${responseText}`);
    console.log(`   Latency: ${durationMs}ms\n`);

    results.push({
      model: m,
      httpStatus: status,
      classification,
      success,
      details: rawError || responseText,
      durationMs
    });

    await new Promise(r => setTimeout(r, 1500));
  }

  fs.writeFileSync(
    path.join(__dirname, 'gemini_models_audit_phase5.json'),
    JSON.stringify(results, null, 2)
  );
  console.log('Saved model audit to scratch/gemini_models_audit_phase5.json');
}

runModelAudit();
