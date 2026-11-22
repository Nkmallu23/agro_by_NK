const fs = require('fs');
const path = require('path');

const keyMatch = fs.readFileSync(path.join(__dirname, 'backend', '.env'), 'utf8').match(/GEMINI_API_KEY\s*=\s*([^\r\n]+)/);
const apiKey = keyMatch[1].trim();

const DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash';

// Let's run the exact fetch that assistant.js makes for Kannada
async function run() {
  const language = 'kn';
  const cropContext = '';
  const messages = [{ role: 'user', content: 'ಟೊಮೇಟೊ ಗಿಡಗಳಿಗೆ ತಗಲುವ ಮುಖ್ಯ ರೋಗಗಳು ಯಾವುವು ಮತ್ತು ಹತೋಟಿ ಹೇಗೆ?' }];

  // Read buildGeminiSystemPrompt from assistant.js
  const assistantFile = fs.readFileSync(path.join(__dirname, 'backend', 'routes', 'assistant.js'), 'utf8');
  
  // Extract buildGeminiSystemPrompt function
  const fnMatch = assistantFile.match(/function buildGeminiSystemPrompt[\s\S]*?^}/m);
  eval(fnMatch[0]);

  const systemPrompt = buildGeminiSystemPrompt(language, cropContext);

  const contents = [];
  contents.push({
    role: 'user',
    parts: [{ text: `System Context & Instructions:\n${systemPrompt}` }]
  });
  contents.push({
    role: 'model',
    parts: [{ text: `{"reply":"Understood. I am AgroGuide AI and will assist the farmer with verified agricultural advice formatted strictly in JSON."}` }]
  });

  for (const msg of messages) {
    contents.push({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    });
  }

  const geminiPayload = {
    contents,
    generationConfig: {
      temperature: 0.3,
      topK: 40,
      topP: 0.95,
      maxOutputTokens: 2048,
      responseMimeType: 'application/json'
    }
  };

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${DEFAULT_GEMINI_MODEL}:generateContent`;

  console.log('Sending request to Google...');
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey
    },
    body: JSON.stringify(geminiPayload)
  });

  console.log('Google status:', response.status, response.statusText);
  const text = await response.text();
  console.log('Text length:', text.length);
  console.log('Text preview:', text.slice(0, 500));
}

run().catch(err => console.error('ERROR:', err));
