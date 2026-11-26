const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const envContent = fs.readFileSync(path.join(__dirname, '..', 'backend', '.env'), 'utf8');
const match = envContent.match(/GEMINI_API_KEY=(.*)/);
const apiKey = match ? match[1].trim() : '';

const IMAGES_DIR = path.join(__dirname, 'real_images');
const filename = 'tomato_bacterial_spot.jpg';

const fileBuf = fs.readFileSync(path.join(IMAGES_DIR, filename));
const sha256 = crypto.createHash('sha256').update(fileBuf).digest('hex');
const base64Data = fileBuf.toString('base64');

const prompt = `You are "AgroGuide Smart Scanner", Senior Plant Pathologist & Entomologist for Indian agriculture.
Analyze this agricultural photo with rigorous scientific accuracy.
TARGET CROP: "Tomato" (Solanum lycopersicum)
TARGET PLANT PART: "LEAF"

PATHOLOGY RULES:
- Inspect foliage carefully for minute 0.5mm - 2mm dark brown to black water-soaked or angular specks/lesions.
- If distinct small dark necrotic specks/spots are present on the leaflets, classify as bacterial spot or speck.
- If foliage is completely healthy without lesions, classify as "No visible symptoms detected (Possible healthy appearance)" with problemType "healthy".
- Require visible supporting evidence. If ambiguous, set category "UNCERTAIN".

Output ONLY valid JSON:
{
  "category": "PLANT" | "UNCERTAIN",
  "confidence": number,
  "diagnosis": {
    "problemName": { "en": "string", "kn": "string" },
    "scientificName": "Latin binomial",
    "problemType": "bacterial_disease" | "fungal_disease" | "healthy" | "insect_pest",
    "confidence": number,
    "visibleSymptoms": [ { "en": "string" } ],
    "diagnosticEvidence": { "en": "string" }
  }
}`;

async function testTc06() {
  console.log(`Testing TC-06 independently: ${filename} (SHA-256: ${sha256})...`);
  const models = ['gemini-3.5-flash-lite', 'gemini-flash-lite-latest'];

  for (const m of models) {
    console.log(`Calling model: ${m}...`);
    for (let attempt = 0; attempt <= 3; attempt++) {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${apiKey}`;
      const startTime = Date.now();
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  { text: prompt },
                  {
                    inline_data: {
                      mime_type: 'image/jpeg',
                      data: base64Data
                    }
                  }
                ]
              }
            ],
            generationConfig: {
              temperature: 0.1,
              maxOutputTokens: 2048,
              responseMimeType: 'application/json'
            }
          }),
          signal: AbortSignal.timeout(25000)
        });

        const data = await res.json();
        const duration = Date.now() - startTime;
        if (res.ok) {
          const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
          console.log(`✅ SUCCESS on ${m}! HTTP 200 in ${duration}ms!`);
          const parsed = JSON.parse(text);
          console.log('Problem:', parsed.diagnosis?.problemName);
          console.log('Scientific:', parsed.diagnosis?.scientificName);
          console.log('Problem Type:', parsed.diagnosis?.problemType);
          console.log('Confidence:', parsed.diagnosis?.confidence);
          console.log('Evidence:', parsed.diagnosis?.diagnosticEvidence);
          return;
        }

        if (res.status === 503 && attempt < 3) {
          const delay = 3000 * (attempt + 1);
          console.log(`  503 on ${m}, waiting ${delay}ms before attempt ${attempt + 2}...`);
          await new Promise(r => setTimeout(r, delay));
          continue;
        }

        console.log(`❌ ${m}: HTTP ${res.status} in ${duration}ms:`, data.error?.message);
        break;
      } catch (e) {
        console.log(`❌ ${m}: Error:`, e.message);
        if (attempt < 3) await new Promise(r => setTimeout(r, 2000));
      }
    }
    await new Promise(r => setTimeout(r, 4000));
  }
}

testTc06();
