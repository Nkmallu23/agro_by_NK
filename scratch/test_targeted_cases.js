const fs = require('fs');
const path = require('path');

const envContent = fs.readFileSync(path.join(__dirname, '..', 'backend', '.env'), 'utf8');
const match = envContent.match(/GEMINI_API_KEY=(.*)/);
const apiKey = match ? match[1].trim() : '';

const { buildSmartScannerPrompt } = require('../backend/routes/scanner.js');

const IMAGES_DIR = path.join(__dirname, 'real_images');

const cases = [
  {
    id: 'TC-10',
    name: 'Spider Mites',
    cropId: 'tomato',
    part: 'leaf',
    filename: 'tomato_spider_mites.jpg'
  },
  {
    id: 'TC-02',
    name: 'Healthy Maize',
    cropId: 'maize',
    part: 'leaf',
    filename: 'healthy_maize.jpg'
  },
  {
    id: 'TC-06',
    name: 'Tomato Bacterial Spot',
    cropId: 'tomato',
    part: 'leaf',
    filename: 'tomato_bacterial_spot.jpg'
  }
];

async function callModel(modelName, prompt, base64Data) {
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
            maxOutputTokens: 8192,
            responseMimeType: 'application/json'
          }
        }),
        signal: AbortSignal.timeout(25000)
      });

      if (res.ok) {
        const data = await res.json();
        return { success: true, text: data.candidates?.[0]?.content?.parts?.[0]?.text };
      }

      if (res.status === 503 && attempt < 2) {
        const delay = 2500 * (attempt + 1);
        console.warn(`  503 on ${modelName}, waiting ${delay}ms...`);
        await new Promise(r => setTimeout(r, delay));
        continue;
      }

      const errText = await res.text();
      return { success: false, status: res.status, error: errText.substring(0, 150) };
    } catch (e) {
      if (attempt < 2) {
        await new Promise(r => setTimeout(r, 2000));
        continue;
      }
      return { success: false, error: e.message };
    }
  }
}

async function runTest() {
  console.log('Testing targeted cases directly with gemini-3.5-flash-lite and gemini-flash-lite-latest...');

  for (const c of cases) {
    console.log(`\n--------------------------------------------------`);
    console.log(`Evaluating ${c.id}: ${c.name} (${c.filename})`);
    const fileBuf = fs.readFileSync(path.join(IMAGES_DIR, c.filename));
    const base64Data = fileBuf.toString('base64');
    const prompt = buildSmartScannerPrompt(c.cropId, c.part);

    let res = await callModel('gemini-3.5-flash-lite', prompt, base64Data);
    if (!res.success) {
      console.log(`  Falling back to gemini-flash-lite-latest...`);
      res = await callModel('gemini-flash-lite-latest', prompt, base64Data);
    }

    if (res.success) {
      try {
        const parsed = JSON.parse(res.text);
        console.log(`✅ Success!`);
        console.log(`  Category:`, parsed.category);
        console.log(`  Problem Name:`, parsed.diagnosis?.problemName);
        console.log(`  Scientific:`, parsed.diagnosis?.scientificName);
        console.log(`  Problem Type:`, parsed.diagnosis?.problemType);
        console.log(`  Confidence:`, parsed.diagnosis?.confidence || parsed.confidence);
        console.log(`  Diagnostic Evidence:`, parsed.diagnosis?.diagnosticEvidence);
      } catch (pe) {
        console.log(`⚠️ JSON parse error:`, pe.message);
        console.log(res.text.substring(0, 300));
      }
    } else {
      console.log(`❌ Failed:`, res.status, res.error);
    }

    await new Promise(r => setTimeout(r, 4000));
  }
}

runTest();
