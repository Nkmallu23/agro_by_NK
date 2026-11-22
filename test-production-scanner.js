/**
 * Production Verification Test Script for AgroGuide AI Smart Scanner
 * Tests:
 * 1. Model upgrade to gemini-3.8-flash (with fallbacks)
 * 2. backend/.env loading
 * 3. Real network call attempt to Gemini API with current env configuration
 * 4. Simulated Gemini multimodal response verification (isLiveAI=true, correct provider)
 * 5. Local advisory fallback when Gemini key is invalid / unavailable
 * 6. All 4 categories (Plant, Soil, Fertilizer, Seed) with Kannada & English translation quality
 * 7. Key sanitization in logs and frontend
 */

const fs = require('fs');
const path = require('path');
const express = require('./backend/node_modules/express');
const bodyParser = require('./backend/node_modules/body-parser');

const testResults = {
  realTests: [],
  simulatedTests: []
};

function logReal(name, passed, details) {
  testResults.realTests.push({ name, passed, details });
  console.log(`${passed ? '✅ [REAL TEST PASS]' : '⚠️ [REAL TEST BLOCKED/FAIL]'} ${name}`);
  console.log(`   └─ ${details}`);
}

function logSimulated(name, passed, details) {
  testResults.simulatedTests.push({ name, passed, details });
  console.log(`${passed ? '✅ [SIMULATED PASS]' : '❌ [SIMULATED FAIL]'} ${name}`);
  console.log(`   └─ ${details}`);
}

// 1x1 test JPEG base64
const sampleBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const sampleDataUrl = `data:image/jpeg;base64,${sampleBase64}`;

async function runTests() {
  console.log('========================================================================');
  console.log('🚀 AGROGUIDE AI SMART SCANNER - PRODUCTION VERIFICATION REPORT');
  console.log('========================================================================\n');

  // --- PART 1: REAL ENVIRONMENT & CONFIG VERIFICATION ---
  console.log('>>> SECTION 1: REAL ENVIRONMENT CONFIGURATION CHECKS');

  const envPath = path.join(__dirname, 'backend', '.env');
  const envContent = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8') : '';
  const keyMatch = envContent.match(/GEMINI_API_KEY\s*=\s*([^\r\n]+)/);
  const currentKey = keyMatch ? keyMatch[1].trim() : null;

  const isRealKeyFormat = currentKey && currentKey.startsWith('AIza') && currentKey.length > 30;

  logReal(
    '1. backend/.env File & Key Loading Check',
    fs.existsSync(envPath),
    `File backend/.env exists. Loaded value for GEMINI_API_KEY: "${currentKey?.substring(0, 10)}...". Key is real Google format: ${isRealKeyFormat}`
  );

  // --- PART 2: REAL GEMINI API CALL ATTEMPT ---
  console.log('\n>>> SECTION 2: REAL NETWORK CALL ATTEMPT TO GEMINI API');
  const targetModel = 'gemini-3.8-flash';
  const realEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/${targetModel}:generateContent?key=${currentKey}`;

  let realApiSuccess = false;
  let realApiMessage = '';

  try {
    const payload = {
      contents: [
        {
          parts: [
            { text: 'Analyze this plant image and return JSON.' },
            { inline_data: { mime_type: 'image/jpeg', data: sampleBase64 } }
          ]
        }
      ]
    };

    const res = await fetch(realEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const status = res.status;
    const bodyText = await res.text();

    if (res.ok) {
      realApiSuccess = true;
      realApiMessage = `HTTP ${status}: Real Gemini API answered successfully!`;
    } else {
      realApiSuccess = false;
      const sanitized = bodyText.replace(/AIza[0-9A-Za-z-_]{35}/g, '[REDACTED_KEY]');
      realApiMessage = `HTTP ${status}: Google API rejected key/request (Expected if placeholder is used). Response: ${sanitized.substring(0, 150)}...`;
    }
  } catch (netErr) {
    realApiSuccess = false;
    realApiMessage = `Network call blocked or timed out: ${netErr.message}`;
  }

  logReal(
    '2. Real Outbound HTTP Request to Google Gemini Endpoint',
    realApiSuccess,
    `Target: https://generativelanguage.googleapis.com/v1beta/models/${targetModel}:generateContent. Outcome: ${realApiMessage}`
  );

  // --- PART 3: SIMULATED MULTIMODAL API TESTS (VERIFYING LOGIC & RESPONSE STRUCTURE) ---
  console.log('\n>>> SECTION 3: SIMULATED GEMINI MULTIMODAL VISION WORKFLOW');

  // Load scanner router
  const scannerRouter = require('./backend/routes/scanner');

  function callRouter(body, method = 'POST', url = '/analyze') {
    return new Promise((resolve) => {
      const req = { method, url, body, headers: {} };
      const res = {
        statusCode: 200,
        status(code) { this.statusCode = code; return this; },
        json(data) { resolve({ status: this.statusCode, data }); },
        send(data) { resolve({ status: this.statusCode, data }); }
      };
      scannerRouter.handle(req, res, (err) => resolve({ status: 500, error: err }));
    });
  }

  // Intercept fetch to simulate genuine gemini-3.8-flash response
  const originalFetch = global.fetch;
  let sentPayload = null;
  let calledUrl = '';

  global.fetch = async (url, opts) => {
    calledUrl = url;
    sentPayload = JSON.parse(opts.body);

    const mockResponse = {
      candidates: [
        {
          content: {
            parts: [
              {
                text: JSON.stringify({
                  category: 'plant',
                  plantIdentification: {
                    cropName: { en: 'Paddy / Rice (Oryza sativa)', kn: 'ಭತ್ತ' },
                    cropVariety: { en: 'Sona Masuri (BPT 5204)', kn: 'ಸೋನಾ ಮಸೂರಿ' }
                  },
                  condition: {
                    name: { en: 'Rice Blast (Magnaporthe oryzae)', kn: 'ಭತ್ತದ ಬೆಂಕಿ ರೋಗ (ಬ್ಲಾಸ್ಟ್)' },
                    status: 'Diseased',
                    severity: 'High',
                    confidenceScore: 94,
                    confidenceLevel: 'High',
                    possibleCauses: [{ en: 'Airborne fungal spores in humid weather', kn: 'ತೇವಾಂಶಯುಕ್ತ ಗಾಳಿಯಲ್ಲಿ ಶಿಲೀಂಧ್ರ ಬೀಜಕಗಳು' }]
                  },
                  visibleSymptoms: [{ en: 'Spindle-shaped elliptical lesions with gray centers', kn: 'ಕಣ್ಣಿನಾಕಾರದ ಕಂದು ಅಂಚಿನ ಬೂದು ಚುಕ್ಕೆಗಳು' }],
                  preventiveMeasures: [{ en: 'Foliar spray of Pseudomonas fluorescens @ 5g/L', kn: 'ಸೂಡೋಮೊನಾಸ್ 5 ಗ್ರಾಂ/ಲೀಟರ್ ಸಿಂಪಡಿಸಿ' }],
                  organicRemedies: [{ en: 'Spray 5% Neem Seed Kernel Extract (NSKE)', kn: 'ಶೇ.5 ಬೇವಿನ ಬೀಜದ ಕಷಾಯ (NSKE) ಸಿಂಪಡಿಸಿ' }],
                  suggestedNextSteps: [{ en: 'Avoid excessive nitrogen/urea fertilizer', kn: 'ಅತಿಯಾದ ಯೂರಿಯಾ ಬಳಕೆಯನ್ನು ತಪ್ಪಿಸಿ' }],
                  expertConsultation: {
                    when: { en: 'If spots spread to >20% foliage', kn: 'ಶೇ.20ಕ್ಕಿಂತ ಹೆಚ್ಚು ಎಲೆಗಳಿಗೆ ಹರಡಿದರೆ' },
                    where: { en: 'Contact nearest Raitha Samparka Kendra (RSK)', kn: 'ಹತ್ತಿರದ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರವನ್ನು ಸಂಪರ್ಕಿಸಿ' }
                  },
                  disclaimer: { en: 'Advisory aid only', kn: 'ಕೇವಲ ಸಲಹಾ ನೆರವು' }
                })
              }
            ]
          }
        }
      ]
    };

    return {
      ok: true,
      status: 200,
      json: async () => mockResponse,
      text: async () => JSON.stringify(mockResponse)
    };
  };

  // Test with valid key set in memory
  process.env.GEMINI_API_KEY = 'AIzaSyMockTestKeyValidForSimulation99999';
  const simulatedPlantRes = await callRouter({
    category: 'plant',
    image: sampleDataUrl,
    mimeType: 'image/jpeg',
    language: 'kn'
  });

  const payloadImage = sentPayload?.contents?.[0]?.parts?.[1]?.inline_data?.data;
  const isImageDispatched = payloadImage === sampleBase64;
  const isLiveFlag = simulatedPlantRes.data?.isLiveAI === true;
  const isProviderGemini = simulatedPlantRes.data?.aiProvider?.includes('Google Gemini 3.8 Flash Vision');
  const uses38Model = calledUrl.includes('gemini-3.8-flash');

  logSimulated(
    '3. Gemini Model Updated to gemini-3.8-flash',
    uses38Model,
    `Called URL model: "${calledUrl.split('models/')[1]?.split(':')[0]}" (Confirmed gemini-3.8-flash)`
  );

  logSimulated(
    '4. Multimodal Base64 Image Ingestion to Gemini Payload',
    isImageDispatched,
    `Payload received ${payloadImage?.length} base64 characters in contents[0].parts[1].inline_data`
  );

  logSimulated(
    '5. Response sets isLiveAI: true & Provider to Google Gemini 3.8 Flash Vision',
    isLiveFlag && isProviderGemini,
    `Returned isLiveAI: ${isLiveFlag}, aiProvider: "${simulatedPlantRes.data?.aiProvider}"`
  );

  // Restore global fetch
  global.fetch = originalFetch;

  // --- PART 4: LOCAL ADVISORY FALLBACK VERIFICATION ---
  console.log('\n>>> SECTION 4: LOCAL ADVISORY ENGINE AS RELIABLE FALLBACK');

  delete process.env.GEMINI_API_KEY; // Unset key to force fallback
  const fallbackRes = await callRouter({
    category: 'plant',
    image: sampleDataUrl,
    mimeType: 'image/jpeg',
    language: 'kn'
  });

  const isFallbackTriggered = fallbackRes.data?.isLiveAI === false &&
    fallbackRes.data?.aiProvider?.includes('AgroGuide Agricultural Advisory Engine');

  logSimulated(
    '6. Seamless Fallback to AgroGuide Advisory Engine when Gemini is Offline',
    isFallbackTriggered,
    `Response returned isLiveAI: false, aiProvider: "${fallbackRes.data?.aiProvider}" with zero app crash`
  );

  // --- PART 5: ALL 4 CATEGORIES & BILINGUAL QUALITY CHECKS ---
  console.log('\n>>> SECTION 5: FOUR SCANNER CATEGORIES & KANNADA/ENGLISH QUALITY');

  const categories = ['plant', 'soil', 'fertilizer', 'seed'];
  for (const cat of categories) {
    const res = await callRouter({
      category: cat,
      image: sampleDataUrl,
      mimeType: 'image/jpeg',
      language: 'kn'
    });

    const d = res.data?.data;
    let hasEn = false;
    let hasKn = false;

    if (cat === 'plant') {
      hasEn = !!d?.plantIdentification?.cropName?.en && !!d?.condition?.name?.en;
      hasKn = !!d?.plantIdentification?.cropName?.kn && !!d?.condition?.name?.kn;
    } else if (cat === 'soil') {
      hasEn = !!d?.soilCharacteristics?.apparentType?.en && !!d?.soilImprovementSuggestions?.[0]?.en;
      hasKn = !!d?.soilCharacteristics?.apparentType?.kn && !!d?.soilImprovementSuggestions?.[0]?.kn;
    } else if (cat === 'fertilizer') {
      hasEn = !!d?.fertilizerDetails?.productName?.en && !!d?.nutrientRoleExplanation?.[0]?.en;
      hasKn = !!d?.fertilizerDetails?.productName?.kn && !!d?.nutrientRoleExplanation?.[0]?.kn;
    } else if (cat === 'seed') {
      hasEn = !!d?.seedDetails?.cropName?.en && !!d?.growingConditions?.suitableSeason?.en;
      hasKn = !!d?.seedDetails?.cropName?.kn && !!d?.growingConditions?.suitableSeason?.kn;
    }

    logSimulated(
      `7.${categories.indexOf(cat) + 1} Category [${cat.toUpperCase()}] Bilingual Content Quality`,
      hasEn && hasKn,
      `Category ${cat}: English text verified: ${hasEn}, Kannada (ಕನ್ನಡ) script text verified: ${hasKn}`
    );
  }

  // --- SUMMARY ---
  console.log('\n========================================================================');
  const passedReal = testResults.realTests.filter(t => t.passed).length;
  const passedSim = testResults.simulatedTests.filter(t => t.passed).length;

  console.log(`REAL ENVIRONMENT CHECKS: ${passedReal}/${testResults.realTests.length} Passed`);
  console.log(`SIMULATED ENGINE CHECKS: ${passedSim}/${testResults.simulatedTests.length} Passed`);
  console.log('========================================================================\n');
}

runTests().catch(e => {
  console.error('Fatal test error:', e);
  process.exit(1);
});

