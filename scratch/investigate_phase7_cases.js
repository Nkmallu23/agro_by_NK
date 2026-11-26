const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const envContent = fs.readFileSync(path.join(__dirname, '..', 'backend', '.env'), 'utf8');
const match = envContent.match(/GEMINI_API_KEY=(.*)/);
const apiKey = match ? match[1].trim() : '';

const IMAGES_DIR = path.join(__dirname, 'real_images');

async function probeImage(filename, cropName, query) {
  const filePath = path.join(IMAGES_DIR, filename);
  const fileBuf = fs.readFileSync(filePath);
  const base64Data = fileBuf.toString('base64');
  const sha256 = crypto.createHash('sha256').update(fileBuf).digest('hex');

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`;

  const prompt = `You are an expert plant pathologist and entomologist.
Image: ${filename} (SHA-256: ${sha256})
Crop: ${cropName}

Task:
${query}

Respond in concise, factual bullet points focusing strictly on visible pixels.`;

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
          maxOutputTokens: 1024
        }
      }),
      signal: AbortSignal.timeout(25000)
    });

    const data = await res.json();
    if (!res.ok) {
      return { success: false, status: res.status, error: data.error?.message };
    }
    return {
      success: true,
      text: data.candidates?.[0]?.content?.parts?.[0]?.text
    };
  } catch (e) {
    return { success: false, error: e.message };
  }
}

async function runInvestigation() {
  console.log('========================================================================');
  console.log('🔬 PHASE 7 SCIENTIFIC INVESTIGATION: TC-01, TC-06, TC-09, TC-07');
  console.log('========================================================================\n');

  // 1. TC-01 Investigation
  console.log('--- Probing TC-01 (healthy_tomato.jpg) ---');
  const res1 = await probeImage(
    'healthy_tomato.jpg',
    'Tomato',
    `1. Carefully inspect the leaf lamina. Are there true chlorotic stippling punctures (sandpaper flecking) from spider mites, or is this natural leaf surface texture / trichomes / lighting?
2. Are there any actual pests, webbing, or distinct necrotic lesions visible?
3. What is the most scientifically sound diagnosis: Healthy, Spider Mites, or Uncertain?`
  );
  console.log('TC-01 Findings:\n', res1.text || res1.error, '\n');

  await new Promise(r => setTimeout(r, 4000));

  // 2. TC-06 Investigation
  console.log('--- Probing TC-06 (tomato_bacterial_spot.jpg) ---');
  const res6 = await probeImage(
    'tomato_bacterial_spot.jpg',
    'Tomato',
    `1. Closely examine the leaf blade, margins, and veins. Are there small dark brown/black water-soaked or necrotic bacterial specks/spots?
2. If bacterial lesions are visible, where are they located and how large are they?
3. If they are tiny, faint, or ambiguous, is there sufficient evidence to confirm Bacterial Spot, or is it ambiguous/uncertain?`
  );
  console.log('TC-06 Findings:\n', res6.text || res6.error, '\n');

  await new Promise(r => setTimeout(r, 4000));

  // 3. TC-09 Investigation
  console.log('--- Probing TC-09 (tomato_mosaic.jpg) ---');
  const res9 = await probeImage(
    'tomato_mosaic.jpg',
    'Tomato',
    `1. Inspect the leaf coloration and morphology. Do you see a mottled mosaic pattern (alternating light-green/yellow and dark-green patches), blistering/bubbling, or primarily leaf curl/thickened veins?
2. Compare Tomato Mosaic Virus (ToMV) vs Tomato Leaf Curl Virus (TYLCV). What visual evidence points toward which virus?`
  );
  console.log('TC-09 Findings:\n', res9.text || res9.error, '\n');

  await new Promise(r => setTimeout(r, 4000));

  // 4. TC-07 Investigation
  console.log('--- Probing TC-07 (pepper_bacterial_spot.jpg) ---');
  const res7 = await probeImage(
    'pepper_bacterial_spot.jpg',
    'Bell Pepper / Chilli',
    `1. What specific lesions/spots are visible on this pepper leaf?
2. Are they Bacterial Spot (Xanthomonas campestris) lesions (small angular water-soaked brown spots, sometimes with halos) or Cercospora Leaf Spot (circular spots with distinct white/grey center and dark ring)?
3. What is the differential diagnosis?`
  );
  console.log('TC-07 Findings:\n', res7.text || res7.error, '\n');
}

runInvestigation();
