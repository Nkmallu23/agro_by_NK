const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', 'backend', '.env');
const key = fs.readFileSync(envPath, 'utf8').match(/GEMINI_API_KEY\s*=\s*([^\r\n]+)/)[1].trim();

async function inspectImageDiagnosis(filename, cropName, groundTruthProblem) {
  const imgPath = path.join(__dirname, 'real_images', filename);
  const base64Data = fs.readFileSync(imgPath).toString('base64');

  const prompt = `You are a Senior Plant Pathologist and Computer Vision Entomologist.
Analyze this agricultural photo of a ${cropName} leaf.
1. Describe EXACTLY what you observe on the leaf surface (color, patterns, spots, stippling, curling, webbing, lesions, veins, margin).
2. What differential diagnoses are plausible?
3. Which symptoms distinguish:
   - Sucking mite damage (chlorotic stippling/flecking, bronzing, fine webbing) vs viral leaf curl (upward/downward leaf curling, puckering, vein thickening)?
   - Healthy uniform leaf vs fungal downy mildew (chlorotic striping/streaking, white downy growth underneath)?
4. What is your diagnosis and confidence? If visual evidence is insufficient or ambiguous, declare UNCERTAIN.`;

  console.log(`\n========================================================================`);
  console.log(`Inspecting ${filename} (Ground Truth: ${groundTruthProblem})...`);
  console.log(`========================================================================`);

  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${key}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: prompt },
            { inline_data: { mime_type: 'image/jpeg', data: base64Data } }
          ]
        }]
      })
    });

    console.log(`HTTP Status: ${res.status} ${res.statusText}`);
    const resHeaders = Object.fromEntries(res.headers.entries());
    console.log(`Rate limit headers:`, {
      'x-ratelimit-limit-requests': resHeaders['x-ratelimit-limit-requests'],
      'x-ratelimit-remaining-requests': resHeaders['x-ratelimit-remaining-requests'],
      'retry-after': resHeaders['retry-after']
    });

    if (res.ok) {
      const data = await res.json();
      console.log(`\nModel Output:\n`, data.candidates?.[0]?.content?.parts?.[0]?.text);
    } else {
      const err = await res.text();
      console.error(`API Error:`, err);
    }
  } catch (e) {
    console.error(`Network Exception:`, e.message);
  }
}

async function run() {
  await inspectImageDiagnosis('tomato_spider_mites.jpg', 'Tomato', 'Two-Spotted Spider Mite Damage');
  await new Promise(r => setTimeout(r, 3000));
  await inspectImageDiagnosis('healthy_maize.jpg', 'Maize (Corn)', 'Healthy Foliage');
}

run().catch(console.error);
