const fs = require('fs');
const http = require('http');
const path = require('path');

const imgPath = 'C:\\Users\\Chetankumar\\.gemini\\antigravity\\brain\\df609d57-9f42-45ca-b8e3-60a66ff6bfb9\\.user_uploaded\\media_1794920760877_10fa2583.png';
const base64Data = fs.readFileSync(imgPath).toString('base64');
const dataUrl = `data:image/png;base64,${base64Data}`;

async function testPesticideEngineWithNonAgImage() {
  console.log('--- Testing Pesticide Advisory with Non-Agricultural Image ---');
  const payload = JSON.stringify({
    cropId: 'tomato',
    image: dataUrl,
    language: 'en'
  });

  const req = http.request('http://127.0.0.1:5000/api/pesticides/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(payload)
    }
  }, res => {
    let body = '';
    res.on('data', c => body += c);
    res.on('end', () => {
      console.log('HTTP Status:', res.statusCode);
      try {
        const json = JSON.parse(body);
        console.log('Success:', json.success);
        console.log('isLiveAI:', json.isLiveAI);
        console.log('Provider:', json.provider);
        console.log('ErrorType:', json.errorType);
        console.log('Message:', json.message);
      } catch (e) {
        console.log('Raw:', body);
      }
    });
  });
  req.on('error', err => console.error(err));
  req.write(payload);
  req.end();
}

testPesticideEngineWithNonAgImage();
