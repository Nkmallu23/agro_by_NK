const fs = require('fs');
const path = require('path');

const envContent = fs.readFileSync(path.join(__dirname, '..', 'backend', '.env'), 'utf8');
const match = envContent.match(/GEMINI_API_KEY=(.*)/);
const apiKey = match ? match[1].trim() : '';

const imgBuf = fs.readFileSync(path.join(__dirname, 'real_images', 'healthy_maize.jpg'));
const base64Data = imgBuf.toString('base64');

async function testMode(name, generationConfig, textPrompt) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`;
  const startTime = Date.now();
  try {
    const body = {
      contents: [
        {
          parts: [
            { text: textPrompt },
            {
              inline_data: {
                mime_type: 'image/jpeg',
                data: base64Data
              }
            }
          ]
        }
      ]
    };
    if (generationConfig) body.generationConfig = generationConfig;

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15000)
    });

    const data = await res.json();
    const duration = Date.now() - startTime;
    if (res.ok) {
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
      console.log(`✅ [${name}] HTTP 200 in ${duration}ms! Response: "${text.substring(0, 100)}..."`);
      return true;
    } else {
      console.log(`❌ [${name}] HTTP ${res.status} in ${duration}ms: ${data.error?.message}`);
      return false;
    }
  } catch (e) {
    console.log(`❌ [${name}] Error in ${Date.now() - startTime}ms: ${e.message}`);
    return false;
  }
}

async function run() {
  console.log('--- Experiment 1: Plain text request with simple prompt ---');
  await testMode('simple_text_no_config', null, 'Describe what you see in this photo.');
  await new Promise(r => setTimeout(r, 2000));

  console.log('--- Experiment 2: Simple prompt with responseMimeType: application/json ---');
  await testMode('simple_json_mime', { responseMimeType: 'application/json' }, 'Output a JSON object {"subject": "string", "health": "string"} describing this photo.');
  await new Promise(r => setTimeout(r, 2000));

  console.log('--- Experiment 3: Pathology prompt asking for JSON WITHOUT responseMimeType: application/json ---');
  const pathPrompt = 'You are an agricultural plant pathologist. Output a JSON object { "problemName": "string", "scientificName": "string", "healthStatus": "healthy" | "diseased" } analyzing this maize leaf.';
  await testMode('pathology_no_json_mime', { temperature: 0.1 }, pathPrompt);
}

run();
