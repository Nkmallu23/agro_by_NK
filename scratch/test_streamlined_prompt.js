const fs = require('fs');
const path = require('path');

const envContent = fs.readFileSync(path.join(__dirname, '..', 'backend', '.env'), 'utf8');
const match = envContent.match(/GEMINI_API_KEY=(.*)/);
const apiKey = match ? match[1].trim() : '';

const imgBuf = fs.readFileSync(path.join(__dirname, 'real_images', 'healthy_maize.jpg'));
const base64Data = imgBuf.toString('base64');

// Streamlined prompt retaining 100% of diagnostic criteria and JSON schema
function getStreamlinedPrompt(cropName = 'Maize (Corn)', sciName = 'Zea mays', plantPart = 'leaf') {
  return `You are "AgroGuide Smart Scanner", Senior Plant Pathologist & Entomologist for Indian agriculture.
Analyze this agricultural photo with strict scientific accuracy.

TARGET CROP CONTEXT: "${cropName}" (${sciName})
TARGET PLANT PART: "${plantPart.toUpperCase()}"

CRITICAL PATHOLOGY & OPTICAL RULES:
1. Spider Mites vs. Viral Leaf Curl: Sucking mites (Tetranychus urticae) cause thousands of pinpoint chlorotic stippling flecks (sandpaper texture). Mite feeding causes secondary transpiration margin curl, but this is NOT viral leaf curl when chlorotic stippling is present. Viral leaf curl shows severe leaf rolling, rugosity, and swollen veins WITHOUT chlorotic stippling.
2. Healthy Monocot vs. Downy Mildew: Healthy maize foliage naturally displays parallel longitudinal veins and photographic lighting/flash glare running along the blade. Do NOT mistake normal parallel veins, leaf ribs, or flash reflections for Downy Mildew or chlorotic striping! Downy mildew requires distinct chlorotic bleaching stripes with visible downy fungal growth (conidiophores). If only uniform green blade with normal parallel venation/glare is visible, diagnose conservatively as "No visible symptoms detected (Possible healthy appearance)" with problemType: "healthy".
3. Bacterial Spot / Speck: Minute 0.5-2mm dark angular water-soaked specks.
4. Absence of symptoms is NOT proof of health: When symptoms are absent, diagnose as "No visible symptoms detected (Possible healthy appearance)" with problemType "healthy" and conservative confidence (0.75-0.85).
5. Gatekeeping: Non-agricultural subjects -> category "NON_AGRICULTURAL". Blurry/dark/unclear images -> category "UNCERTAIN", identifiedName: "Unable to identify reliably". Require visible supporting evidence before diagnosing!

Output ONLY valid JSON matching this schema:
{
  "category": "PLANT" | "SOIL" | "FERTILIZER_PRODUCT" | "SEED" | "NON_AGRICULTURAL" | "UNCERTAIN",
  "identifiedName": { "en": "string", "kn": "string" },
  "confidence": number between 0.0 and 1.0,
  "diagnosis": {
    "problemName": { "en": "string", "kn": "string" },
    "scientificName": "Latin binomial or N/A",
    "problemType": "insect_pest" | "mite" | "nematode" | "fungal_disease" | "bacterial_disease" | "viral_disease" | "nutrient_deficiency" | "physiological_disorder" | "healthy",
    "confidence": number between 0.0 and 1.0,
    "severity": "Low" | "Medium" | "High",
    "affectedPlantParts": ["leaf"],
    "visibleSymptoms": ["string"],
    "diagnosticEvidence": { "en": "string", "kn": "string" },
    "differentialDiagnoses": [{ "problemName": { "en": "string" }, "distinguishingFactor": "string" }]
  },
  "validation": { "status": "VALID_AGRICULTURAL" | "NON_AGRICULTURAL" | "UNCERTAIN" }
}`;
}

async function testStreamlined() {
  const prompt = getStreamlinedPrompt();
  console.log('Streamlined prompt length:', prompt.length);

  const models = ['gemini-flash-lite-latest', 'gemini-3.5-flash-lite'];
  for (const m of models) {
    console.log(`Testing model: ${m}...`);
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
        signal: AbortSignal.timeout(20000)
      });

      const data = await res.json();
      const duration = Date.now() - startTime;
      if (res.ok) {
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
        console.log(`🎉 SUCCESS on ${m}! HTTP 200 in ${duration}ms!`);
        const parsed = JSON.parse(text);
        console.log('Problem Name:', parsed.diagnosis?.problemName);
        console.log('Scientific Name:', parsed.diagnosis?.scientificName);
        console.log('Problem Type:', parsed.diagnosis?.problemType);
        console.log('Confidence:', parsed.diagnosis?.confidence);
        console.log('Evidence:', parsed.diagnosis?.diagnosticEvidence);
        return;
      } else {
        console.log(`❌ ${m}: HTTP ${res.status} in ${duration}ms:`, data.error?.message);
      }
    } catch (e) {
      console.log(`❌ ${m}: Error in ${Date.now() - startTime}ms:`, e.message);
    }
    await new Promise(r => setTimeout(r, 2000));
  }
}

testStreamlined();
