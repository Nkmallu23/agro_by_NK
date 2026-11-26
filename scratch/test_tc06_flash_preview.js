const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', 'backend', '.env');
const key = fs.readFileSync(envPath, 'utf8').match(/GEMINI_API_KEY\s*=\s*([^\r\n]+)/)[1].trim();

const imgPath = path.join(__dirname, 'real_images', 'tomato_bacterial_spot.jpg');
const base64Data = fs.readFileSync(imgPath).toString('base64');

// Read the prompt builder logic
const cropContext = {
  id: 'tomato',
  name: { en: 'Tomato', kn: 'ಟೊಮೇಟೊ' },
  scientificName: 'Solanum lycopersicum'
};

const prompt = `You are "AgroGuide Smart Scanner", a Senior Plant Pathologist, Agricultural Entomologist, and Computer Vision Extension Specialist for Indian agriculture (ICAR, UAS Bangalore, UAS Dharwad).

IMPORTANT USER-SELECTED CROP CONTEXT:
The farmer has selected the crop: "Tomato" (Solanum lycopersicum).
You MUST prioritize diagnosing diseases, insect pests, nutrient deficiencies, or physiological disorders known to affect this crop under Indian / Karnataka agricultural conditions.

TARGET PLANT PART CONTEXT:
The farmer indicated this photo depicts the: "LEAF". Focus your optical assessment primarily on visible symptoms affecting this specific plant part.

CRITICAL EXAMINATION PROCEDURE FOR LEAF SPECIMENS:
1. Examine leaflet margins, tips, and interveinal areas under high visual attention:
   - Early bacterial diseases (e.g., Bacterial Spot, Bacterial Speck) frequently manifest as minute, sub-millimeter dark brown to black angular water-soaked specks (0.5mm - 2mm), often without wide chlorotic halos in early stages.
   - Sucking mite damage manifests as fine stippling/bronzing or webbing.
   - Do NOT disregard pinpoint specks or subtle puckering as mere camera noise or lighting variation.
2. A lack of detected disease is NOT proof of a healthy plant:
   - When symptoms are unclear, faint, or evidence is insufficient, set "category": "UNCERTAIN" and request a closer macro photograph. Never force a diagnosis and never assume health without clear uniform tissue evidence.

Return ONLY a valid JSON object matching:
{
  "category": "PLANT" | "NON_AGRICULTURAL" | "UNCERTAIN",
  "identifiedName": { "en": "...", "kn": "..." },
  "confidence": 0.88,
  "validation": { "status": "VALID_AGRICULTURAL" | "NON_AGRICULTURAL" | "UNCERTAIN", "detectedCategory": "PLANT", "confidence": 0.88 },
  "identification": { "commonName": { "en": "Tomato", "kn": "ಟೊಮೇಟೊ" }, "scientificName": "Solanum lycopersicum", "cropId": "tomato", "plantPart": "leaf" },
  "diagnosis": {
    "problemName": { "en": "...", "kn": "..." },
    "scientificName": "...",
    "problemType": "bacterial_disease" | "fungal_disease" | "viral_disease" | "healthy" | "uncertain",
    "confidence": 0.88,
    "severity": "Low" | "Medium" | "High",
    "affectedPlantParts": ["leaf"],
    "visibleSymptoms": [ { "en": "...", "kn": "..." } ],
    "diagnosticEvidence": { "en": "...", "kn": "..." },
    "differentialDiagnoses": [ { "problemName": { "en": "...", "kn": "..." }, "scientificName": "...", "confidence": 0.3 } ]
  }
}`;

async function run() {
  console.log('Sending TC-06 to gemini-3-flash-preview...');
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${key}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        parts: [
          { text: prompt },
          { inline_data: { mime_type: 'image/jpeg', data: base64Data } }
        ]
      }],
      generationConfig: {
        temperature: 0.1,
        topK: 20,
        topP: 0.95,
        maxOutputTokens: 2048,
        responseMimeType: 'application/json'
      }
    })
  });

  if (res.ok) {
    const data = await res.json();
    console.log(data.candidates[0].content.parts[0].text);
  } else {
    console.error('Error:', res.status, await res.text());
  }
}

run().catch(console.error);
