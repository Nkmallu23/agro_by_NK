const fs = require('fs');

function getApiKey() {
  const env = fs.existsSync('./backend/.env') ? fs.readFileSync('./backend/.env', 'utf8') : fs.readFileSync('./.env', 'utf8');
  const m = env.match(/GEMINI_API_KEY\s*=\s*([^\r\n]+)/);
  return m ? m[1].trim().replace(/^["']|["']$/g, '') : null;
}

async function testMultimodal() {
  const key = getApiKey();
  const imgUrl = 'https://raw.githubusercontent.com/spMohanty/PlantVillage-Dataset/master/raw/color/Tomato___Early_blight/0012b9d2-2130-4a06-a834-b1f3af34f57e___RS_Erly.B%208389.JPG';
  const imgRes = await fetch(imgUrl);
  const buf = await imgRes.arrayBuffer();
  const b64 = Buffer.from(buf).toString('base64');
  console.log('Fetched image:', buf.byteLength, 'bytes');

  const prompt = 'Identify the crop, plant part, and any visible disease or pest symptoms on this leaf. Respond in JSON with keys: crop, plantPart, diagnosis, confidence, visibleSymptoms.';

  const payload = {
    contents: [
      {
        parts: [
          { text: prompt },
          { inline_data: { mime_type: 'image/jpeg', data: b64 } }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.1,
      responseMimeType: 'application/json'
    }
  };

  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${key}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  console.log('Status:', res.status);
  const json = await res.json();
  const text = json.candidates?.[0]?.content?.parts?.[0]?.text;
  console.log('AI Vision Output:', text);
}

testMultimodal();
