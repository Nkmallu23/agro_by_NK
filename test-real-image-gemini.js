const fs = require('fs');
const https = require('https');
const path = require('path');

const keyMatch = fs.readFileSync(path.join(__dirname, 'backend', '.env'), 'utf8').match(/GEMINI_API_KEY\s*=\s*([^\r\n]+)/);
const apiKey = keyMatch[1].trim();

const imgPath = 'C:\\Users\\Chetankumar\\.gemini\\antigravity\\brain\\df609d57-9f42-45ca-b8e3-60a66ff6bfb9\\.user_uploaded\\media_1794920760877_10fa2583.png';
const imgBase64 = fs.readFileSync(imgPath).toString('base64');

console.log('Sending real image of size:', fs.statSync(imgPath).size, 'bytes');

const postData = JSON.stringify({
  contents: [
    {
      parts: [
        { text: "What is shown in this image? If it is a plant, agricultural crop, disease, or document, describe it clearly in 2 sentences." },
        {
          inline_data: {
            mime_type: "image/png",
            data: imgBase64
          }
        }
      ]
    }
  ]
});

const req = https.request(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${apiKey}`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
}, res => {
  let body = '';
  res.on('data', c => body += c);
  res.on('end', () => {
    console.log('HTTP Status:', res.statusCode);
    const json = JSON.parse(body);
    if (json.candidates) {
      console.log('Gemini Analysis:', json.candidates[0].content.parts[0].text);
    } else {
      console.log('Error:', json);
    }
  });
});
req.on('error', err => console.error(err));
req.write(postData);
req.end();
