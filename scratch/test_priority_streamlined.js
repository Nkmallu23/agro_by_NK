const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const envContent = fs.readFileSync(path.join(__dirname, '..', 'backend', '.env'), 'utf8');
const match = envContent.match(/GEMINI_API_KEY=(.*)/);
const apiKey = match ? match[1].trim() : '';

const IMAGES_DIR = path.join(__dirname, 'real_images');

const PRIORITY_CASES = [
  {
    id: 'TC-02',
    name: 'Healthy Maize',
    filename: 'healthy_maize.jpg',
    cropName: 'Maize (Corn)',
    sciName: 'Zea mays',
    part: 'leaf',
    groundTruth: 'Healthy Foliage (Zea mays)'
  },
  {
    id: 'TC-06',
    name: 'Tomato Bacterial Spot',
    filename: 'tomato_bacterial_spot.jpg',
    cropName: 'Tomato',
    sciName: 'Solanum lycopersicum',
    part: 'leaf',
    groundTruth: 'Bacterial Spot (Xanthomonas campestris pv. vesicatoria)'
  },
  {
    id: 'TC-10',
    name: 'Tomato Spider Mites',
    filename: 'tomato_spider_mites.jpg',
    cropName: 'Tomato',
    sciName: 'Solanum lycopersicum',
    part: 'leaf',
    groundTruth: 'Two-Spotted Spider Mite Damage (Tetranychus urticae)'
  },
  {
    id: 'TC-01',
    name: 'Healthy Tomato',
    filename: 'healthy_tomato.jpg',
    cropName: 'Tomato',
    sciName: 'Solanum lycopersicum',
    part: 'leaf',
    groundTruth: 'Healthy Foliage (Solanum lycopersicum)'
  }
];

function getPrompt(cropName, sciName, plantPart) {
  return `You are "AgroGuide Smart Scanner", Senior Plant Pathologist & Agricultural Entomologist for Indian agriculture (ICAR, UAS Bangalore, UAS Dharwad).
Analyze this agricultural photo with rigorous scientific accuracy.

TARGET CROP: "${cropName}" (${sciName})
TARGET PLANT PART: "${plantPart.toUpperCase()}"

CRITICAL PATHOLOGY & OPTICAL RULES:
1. Spider Mites vs. Viral Leaf Curl:
   * Sucking mite damage (Tetranychus urticae) hallmark symptom is dense pinpoint chlorotic stippling (thousands of microscopic pale yellow or whitish flecks across the leaf lamina, sandpaper texture, bronzing), especially along secondary veins.
   * Mite feeding causes secondary upward curling of leaf margins due to transpiration stress, but this is NOT viral leaf curl when chlorotic stippling punctures are present!
   * Viral leaf curl (ToLCV, TYLCV) shows morphological distortion: severe upward/downward leaf rolling/cupping, puckering (rugosity), and swollen veins WITHOUT dense pinpoint chlorotic stippling punctures.
2. Healthy Monocot vs. Downy Mildew:
   * Healthy maize foliage naturally displays longitudinal, parallel veins (parallel venation) and camera lighting glare running along the blade.
   * Do NOT mistake normal parallel venation, natural leaf ribs, or photographic flash reflections for Downy Mildew or chlorotic striping!
   * Downy Mildew requires distinct chlorotic bleaching stripes with visible downy fungal conidiophores. If only uniform green blade with normal parallel veins/glare is visible, diagnose conservatively as "No visible symptoms detected (Possible healthy appearance)" under problemType "healthy".
3. Small Bacterial Specks (Bacterial Spot / Bacterial Speck):
   * Manifest as minute 0.5mm - 2mm dark brown to black water-soaked or angular specks on dark green foliage. Inspect margins and lamina carefully.
4. Absence of detected disease is NOT proof of health:
   * If foliage shows uniform green tissue without lesions, spots, wilting or frass, diagnose conservatively: problemName { en: "No visible symptoms detected (Possible healthy appearance)", kn: "ಯಾವುದೇ ಸ್ಪಷ್ಟ ರೋಗ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ (ಆರೋಗ್ಯಕರವಾಗಿ ಕಾಣುತ್ತಿದೆ)" }, problemType: "healthy", confidence: 0.75-0.85.
5. Gatekeeping:
   * Non-agricultural subjects -> category "NON_AGRICULTURAL".
   * Blurry/dark/unclear images -> category "UNCERTAIN", identifiedName: "Unable to identify reliably".
   * Every diagnosis MUST be supported by concrete visible diagnostic features actually present in the image.

Output ONLY a valid JSON object matching this schema:
{
  "category": "PLANT" | "NON_AGRICULTURAL" | "UNCERTAIN",
  "identifiedName": { "en": "string", "kn": "string" },
  "confidence": number,
  "validation": { "status": "VALID_AGRICULTURAL" | "NON_AGRICULTURAL" | "UNCERTAIN" },
  "identification": {
    "commonName": { "en": "string", "kn": "string" },
    "scientificName": "Latin binomial",
    "cropName": { "en": "string", "kn": "string" },
    "plantPart": "${plantPart}"
  },
  "diagnosis": {
    "problemName": { "en": "string", "kn": "string" },
    "scientificName": "Latin binomial or N/A",
    "problemType": "insect_pest" | "mite" | "fungal_disease" | "bacterial_disease" | "viral_disease" | "nutrient_deficiency" | "healthy",
    "confidence": number,
    "severity": "Low" | "Medium" | "High",
    "affectedPlantParts": ["${plantPart}"],
    "visibleSymptoms": [ { "en": "string", "kn": "string" } ],
    "diagnosticEvidence": { "en": "string", "kn": "string" },
    "differentialDiagnoses": [
      { "problemName": { "en": "string", "kn": "string" }, "scientificName": "string", "confidence": number, "distinguishingFeatures": { "en": "string", "kn": "string" } }
    ]
  }
}`;
}

async function callGemini(modelName, prompt, base64Data) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
  for (let attempt = 0; attempt <= 2; attempt++) {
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
      if (res.ok) {
        return { success: true, text: data.candidates?.[0]?.content?.parts?.[0]?.text, status: res.status };
      }

      if (res.status === 503 && attempt < 2) {
        const delay = 2500 * (attempt + 1);
        console.warn(`    503 on ${modelName}, waiting ${delay}ms before attempt ${attempt + 2}...`);
        await new Promise(r => setTimeout(r, delay));
        continue;
      }

      return { success: false, status: res.status, error: data.error?.message };
    } catch (e) {
      if (attempt < 2) {
        await new Promise(r => setTimeout(r, 2000));
        continue;
      }
      return { success: false, error: e.message };
    }
  }
}

async function testAll() {
  console.log('========================================================================');
  console.log('🧪 TESTING 4 PRIORITY CASES WITH STREAMLINED PROMPT');
  console.log('========================================================================\n');

  for (const pc of PRIORITY_CASES) {
    console.log(`------------------------------------------------------------------------`);
    console.log(`Evaluating [${pc.id}] ${pc.name} (${pc.filename})...`);
    const fileBuf = fs.readFileSync(path.join(IMAGES_DIR, pc.filename));
    const sha256 = crypto.createHash('sha256').update(fileBuf).digest('hex');
    const base64Data = fileBuf.toString('base64');
    const prompt = getPrompt(pc.cropName, pc.sciName, pc.part);

    const startTime = Date.now();
    let result = await callGemini('gemini-3.5-flash-lite', prompt, base64Data);
    if (!result.success) {
      console.log(`    Primary model failed (${result.status}), falling back to gemini-flash-lite-latest...`);
      result = await callGemini('gemini-flash-lite-latest', prompt, base64Data);
    }

    const duration = Date.now() - startTime;
    if (result.success) {
      try {
        const parsed = JSON.parse(result.text);
        console.log(`✅ SUCCESS in ${duration}ms!`);
        console.log(`   Problem:`, parsed.diagnosis?.problemName?.en || parsed.diagnosis?.problemName);
        console.log(`   Scientific:`, parsed.diagnosis?.scientificName);
        console.log(`   Problem Type:`, parsed.diagnosis?.problemType);
        console.log(`   Confidence:`, parsed.diagnosis?.confidence);
        console.log(`   Evidence:`, parsed.diagnosis?.diagnosticEvidence?.en || parsed.diagnosis?.diagnosticEvidence);
      } catch (pe) {
        console.log(`⚠️ Parse error:`, pe.message);
        console.log(result.text?.substring(0, 200));
      }
    } else {
      console.log(`❌ FAILED in ${duration}ms: HTTP ${result.status} -> ${result.error}`);
    }

    await new Promise(r => setTimeout(r, 4000));
  }
}

testAll();
