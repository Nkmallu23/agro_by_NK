const fs = require('fs');
const path = require('path');

const keyMatch = fs.readFileSync(path.join(__dirname, 'backend', '.env'), 'utf8').match(/GEMINI_API_KEY\s*=\s*([^\r\n]+)/);
const apiKey = keyMatch[1].trim();

async function test() {
  const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent';
  const contents = [
    {
      role: 'user',
      parts: [{ text: 'System Context & Instructions: You are AgroGuide AI Assistant. Respond in Kannada in valid JSON: {"reply":"..."}' }]
    },
    {
      role: 'model',
      parts: [{ text: '{"reply":"ತಿಳಿದಿದೆ."}' }]
    },
    {
      role: 'user',
      parts: [{ text: 'ಟೊಮೇಟೊ ಗಿಡಗಳಿಗೆ ತಗಲುವ ಮುಖ್ಯ ರೋಗಗಳು ಯಾವುವು ಮತ್ತು ಹತೋಟಿ ಹೇಗೆ?' }]
    }
  ];

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey
    },
    body: JSON.stringify({
      contents,
      generationConfig: {
        temperature: 0.3,
        responseMimeType: 'application/json'
      }
    })
  });

  console.log('STATUS:', res.status, res.statusText);
  const text = await res.text();
  console.log('RESPONSE:', text.slice(0, 500));
}

test();
