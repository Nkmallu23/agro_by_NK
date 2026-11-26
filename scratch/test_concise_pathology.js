const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const envContent = fs.readFileSync(path.join(__dirname, '..', 'backend', '.env'), 'utf8');
const match = envContent.match(/GEMINI_API_KEY=(.*)/);
const apiKey = match ? match[1].trim() : '';

const IMAGES_DIR = path.join(__dirname, 'real_images');

const testCases = [
  {
    id: 'TC-02',
    name: 'Healthy Maize',
    filename: 'healthy_maize.jpg',
    crop: 'Maize',
    part: 'leaf',
    instruction: 'Healthy monocot leaves display normal parallel veins and lighting glare. Do NOT diagnose downy mildew unless distinct chlorotic bleaching stripes with visible downy conidiophores are present. If foliage is uniform green without lesions, classify as "No visible symptoms detected (Possible healthy appearance)" with problemType "healthy".'
  },
  {
    id: 'TC-06',
    name: 'Tomato Bacterial Spot',
    filename: 'tomato_bacterial_spot.jpg',
    crop: 'Tomato',
    part: 'leaf',
    instruction: 'Inspect carefully for minute 0.5-2mm dark angular water-soaked lesions or specks. If symptoms are ambiguous, report uncertain.'
  },
  {
    id: 'TC-10',
    name: 'Tomato Spider Mites',
    filename: 'tomato_spider_mites.jpg',
    crop: 'Tomato',
    part: 'leaf',
    instruction: 'Inspect carefully for dense chlorotic stippling (thousands of microscopic pinpoint pale yellow or whitish flecks across the lamina). Do not mistake transpiration leaf curling for viral leaf curl when chlorotic stippling punctures are present. Require visible supporting evidence.'
  },
  {
    id: 'TC-01',
    name: 'Healthy Tomato',
    filename: 'healthy_tomato.jpg',
    crop: 'Tomato',
    part: 'leaf',
    instruction: 'Inspect for any lesions, spots, or wilting. If foliage is uniform green without lesions, classify as "No visible symptoms detected (Possible healthy appearance)" with problemType "healthy". Absence of visible symptoms does not certify absolute disease freedom.'
  }
];

async function runConciseTests() {
  console.log('Testing concise pathology prompts on gemini-3.5-flash-lite...');

  for (const tc of testCases) {
    const fileBuf = fs.readFileSync(path.join(IMAGES_DIR, tc.filename));
    const sha256 = crypto.createHash('sha256').update(fileBuf).digest('hex');
    const base64Data = fileBuf.toString('base64');

    const prompt = `You are AgroGuide Senior Plant Pathologist for Indian agriculture.
Crop: "${tc.crop}". Plant Part: "${tc.part}".
Scientific rules: ${tc.instruction}
Return JSON only:
{
  "problemName": "string",
  "scientificName": "Latin binomial or N/A",
  "problemType": "healthy" | "bacterial_disease" | "fungal_disease" | "mite" | "insect_pest" | "viral_disease",
  "confidence": number between 0.0 and 1.0,
  "visibleSymptoms": ["string"],
  "diagnosticEvidence": "string"
}`;

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`;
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
            responseMimeType: 'application/json'
          }
        }),
        signal: AbortSignal.timeout(20000)
      });

      const data = await res.json();
      const duration = Date.now() - startTime;

      if (res.ok) {
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        console.log(`\n==================================================`);
        console.log(`✅ [${tc.id}] ${tc.name} (${tc.filename}) -> HTTP 200 in ${duration}ms!`);
        console.log(`   SHA-256: ${sha256}`);
        console.log(`   Parsed JSON:`, JSON.parse(text));
      } else {
        console.log(`\n❌ [${tc.id}] ${tc.name} -> HTTP ${res.status} in ${duration}ms:`, data.error?.message);
      }
    } catch (e) {
      console.log(`\n❌ [${tc.id}] ${tc.name} -> Error in ${Date.now() - startTime}ms:`, e.message);
    }

    await new Promise(r => setTimeout(r, 2000));
  }
}

runConciseTests();
