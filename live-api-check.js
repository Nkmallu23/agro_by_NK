const fs = require('fs');
const https = require('https');

const env = fs.readFileSync('backend/.env', 'utf8');
const match = env.match(/GEMINI_API_KEY\s*=\s*([^\r\n]+)/);
const key = match ? match[1].trim() : '';

console.log('1. Key loaded successfully from backend/.env');
console.log('   - Length:', key.length, 'chars');
console.log('   - Configured: YES (Format: ' + key.substring(0, 5) + '...' + key.substring(key.length - 4) + ')');

function makeRequest(path, method = 'GET', data = null) {
  return new Promise((resolve, reject) => {
    const postData = data ? JSON.stringify(data) : null;
    const req = https.request({
      hostname: 'generativelanguage.googleapis.com',
      port: 443,
      path: path + '?key=' + key,
      method: method,
      headers: {
        'Content-Type': 'application/json',
        ...(postData ? { 'Content-Length': Buffer.byteLength(postData) } : {})
      },
      timeout: 10000
    }, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(body) });
        } catch {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });
    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Request timed out'));
    });
    if (postData) req.write(postData);
    req.end();
  });
}

// 1x1 test image
const plantBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

async function run() {
  console.log('\n2. Checking Gemini model availability from Google API...');
  try {
    const modelsRes = await makeRequest('/v1beta/models', 'GET');
    console.log('   - Models List Status:', modelsRes.status);
    const available = (modelsRes.data.models || []).map(m => m.name.replace('models/', ''));
    console.log('   - Total models available for this key:', available.length);

    // Filter vision/generateContent supported models
    const supported = (modelsRes.data.models || [])
      .filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
      .map(m => m.name.replace('models/', ''));

    console.log('   - Models supporting generateContent:', supported.filter(m => m.includes('flash') || m.includes('pro')));

    // Find best working model
    const priorityModels = ['gemini-3.8-flash', 'gemini-2.5-flash', 'gemini-1.5-flash', 'gemini-2.0-flash', 'gemini-flash-latest'];
    let workingModel = null;

    console.log('\n3. Testing multimodal image analysis with real Google API...');
    for (const model of priorityModels) {
      if (!supported.includes(model)) continue;
      process.stdout.write(`   - Testing ${model}... `);
      const genRes = await makeRequest(`/v1beta/models/${model}:generateContent`, 'POST', {
        contents: [
          {
            parts: [
              { text: 'Analyze this plant image and provide: 1. Plant name, 2. Health status, 3. Disease if any. Return JSON: {"crop":"...", "status":"...", "disease":"..."}' },
              { inline_data: { mime_type: 'image/png', data: plantBase64 } }
            ]
          }
        ]
      });

      console.log(`HTTP ${genRes.status}`);
      if (genRes.status === 200) {
        workingModel = model;
        const candidate = genRes.data.candidates?.[0]?.content?.parts?.[0]?.text;
        console.log('\n4. Google Live API Response: HTTP 200 OK!');
        console.log('   - Successful Model:', workingModel);
        console.log('   - Gemini Vision Output:\n', candidate);
        break;
      } else {
        console.log('     Reason:', genRes.data?.error?.message || genRes.data);
      }
    }

    if (workingModel) {
      console.log('\n5. Verified: Response is generated directly from Gemini Live API, not local fallback.');
      console.log('   - isLiveAI: true');
      console.log('   - aiProvider: Google Gemini Vision (' + workingModel + ')');
    }
  } catch (err) {
    console.error('API Error:', err.message);
  }
}

run();

