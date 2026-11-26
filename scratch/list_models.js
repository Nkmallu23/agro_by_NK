const fs = require('fs');
const path = require('path');

const envContent = fs.readFileSync(path.join(__dirname, '..', 'backend', '.env'), 'utf8');
const match = envContent.match(/GEMINI_API_KEY=(.*)/);
const apiKey = match ? match[1].trim() : '';

async function listAllModels() {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
  try {
    const res = await fetch(endpoint);
    const data = await res.json();
    if (res.ok) {
      console.log(`Successfully listed ${data.models?.length || 0} models:`);
      const visionModels = [];
      for (const m of (data.models || [])) {
        const canGenerate = m.supportedGenerationMethods?.includes('generateContent');
        console.log(`- ${m.name} | Methods: ${m.supportedGenerationMethods?.join(', ')}`);
        if (canGenerate) visionModels.push(m.name);
      }
      fs.writeFileSync(
        path.join(__dirname, 'available_models_list.json'),
        JSON.stringify(data, null, 2)
      );
    } else {
      console.error('ListModels error:', res.status, data);
    }
  } catch (e) {
    console.error('Fetch error:', e.message);
  }
}

listAllModels();
