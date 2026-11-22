const express = require('express');
const router = express.Router();

const DEFAULT_GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash';

/**
 * Safely retrieve API key from process.env or .env files without logging or exposing it
 */
function getGeminiApiKey() {
  let key = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();
  if (!key) {
    const fs = require('fs');
    const path = require('path');
    const envPaths = [path.join(__dirname, '..', '.env'), path.join(__dirname, '..', '..', '.env')];
    for (const p of envPaths) {
      if (fs.existsSync(p)) {
        try {
          const match = fs.readFileSync(p, 'utf8').match(/GEMINI_API_KEY\s*=\s*([^\r\n]+)/);
          if (match && match[1]) {
            key = match[1].trim().replace(/^["']|["']$/g, '');
            process.env.GEMINI_API_KEY = key;
            break;
          }
        } catch (e) {
          // ignore
        }
      }
    }
  }
  if (!key || key.includes('your_actual') || key.includes('your_gemini') || key.includes('PASTE_') || key === 'undefined' || key.length < 20) {
    return null;
  }
  return key;
}

/**
 * Redact API key from log strings
 */
function maskSecret(text) {
  if (!text) return '';
  return text
    .replace(/(AIza[0-9A-Za-z-_]{35}|AQ\.[0-9A-Za-z-_]{40,})/g, (m) => `${m.substring(0, 5)}...${m.substring(m.length - 4)}`)
    .replace(/key=[^&\s]+/gi, 'key=[REDACTED]');
}

/**
 * Clean & extract JSON from Gemini multimodal response
 */
function parseGeminiJson(rawText) {
  if (!rawText || typeof rawText !== 'string') return null;
  let cleaned = rawText.trim();
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.replace(/^```json\s*/, '').replace(/\s*```$/, '');
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```\s*/, '').replace(/\s*```$/, '');
  }
  try {
    return JSON.parse(cleaned);
  } catch (err1) {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (match) {
      try {
        return JSON.parse(match[0]);
      } catch (err2) {
        console.warn('[Scanner 2.0] Failed to parse extracted JSON block:', err2.message);
      }
    }
    return null;
  }
}

/**
 * Standard rejection messages specified by user requirement
 */
const REJECTION_MESSAGES = {
  NON_AGRICULTURAL: {
    en: 'This image does not appear to contain a supported agricultural subject. AgroGuide Smart Scanner currently analyzes plants, soil, fertilizers and agricultural seeds. Please upload a relevant agricultural image.',
    kn: 'ಈ ಚಿತ್ರವು ಬೆಂಬಲಿತ ಕೃಷಿ ವಿಷಯವನ್ನು ಹೊಂದಿಲ್ಲ. ಅಗ್ರೋಗೈಡ್ ಸ್ಮಾರ್ಟ್ ಸ್ಕ್ಯಾನರ್ ಪ್ರಸ್ತುತ ಸಸ್ಯಗಳು, ಮಣ್ಣು, ರಸಗೊಬ್ಬರಗಳು ಮತ್ತು ಕೃಷಿ ಬೀಜಗಳನ್ನು ಮಾತ್ರ ವಿಶ್ಲೇಷಿಸುತ್ತದೆ. ದಯವಿಟ್ಟು ಸೂಕ್ತವಾದ ಕೃಷಿ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.'
  },
  UNCERTAIN: {
    en: 'We could not confidently identify the agricultural subject. Please upload a clearer image or select a different photograph.',
    kn: 'ಚಿತ್ರದಲ್ಲಿನ ಕೃಷಿ ವಿಷಯವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟವಾದ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಬೇರೆ ಫೋಟೋವನ್ನು ಆಯ್ಕೆಮಾಡಿ.'
  }
};

/**
 * Build Gemini prompt for Smart Scanner 2.0
 * Performs Stage 1 (Classification & Rejection) and Stage 2 (Specialized Module Analysis)
 */
function buildSmartScannerPrompt(userCategory = 'plant', language = 'kn') {
  return `You are "AgroGuide Smart Scanner 2.0", a Senior Computer Vision Specialist, Senior Agricultural Scientist, and Indian Agricultural Extension Expert (specifically specializing in Karnataka and South Indian farming).

Your task is to analyze this uploaded image through a strict TWO-STAGE evaluation process.
You MUST output ONLY a valid JSON object matching the exact schema provided below. Do not wrap with markdown backticks outside the JSON, and do not output conversational text.

================================================================================
STAGE 1: STRICT AGRICULTURAL CATEGORY CLASSIFICATION & GATEKEEPING
================================================================================
First, inspect the visual contents of the image and determine its true category:
1. "PLANT": Crop, farm plant, leaf, stem, fruit, vegetable, agricultural foliage, flower, tree, or plant disease/pest symptom.
2. "SOIL": Soil sample, farmland soil, earth, clay, mud, compost, potting soil, or field surface.
3. "FERTILIZER_PRODUCT": Commercial or organic fertilizer bag, packet, chemical bottle, pesticide, fungicide, herbicide, insecticide, biopesticide, plant growth regulator (PGR), micronutrient bottle, or agricultural input packaging/label.
4. "SEED": Agricultural seeds, seed grains, pulses, seed packet, or certified seed tag.
5. "NON_AGRICULTURAL": Human faces, people, pets, dogs, cats, wild animals, vehicles, cars, bikes, buildings, architecture, furniture, electronic gadgets, household appliances, cooked food/dishes, unrelated documents/screenshots, random internet graphics, or non-agricultural commercial products.
6. "UNCERTAIN": Completely blurry, pitch black, extreme motion blur, corrupted pixels, empty solid frames, or ambiguous/indistinguishable objects.

CRITICAL REJECTION RULES:
- If the image is NON_AGRICULTURAL, you MUST set "category": "NON_AGRICULTURAL" and "validation.status": "NON_AGRICULTURAL". Do NOT fabricate any agricultural diagnosis!
- If the image is UNCERTAIN (unclear/blurry), you MUST set "category": "UNCERTAIN" and "validation.status": "UNCERTAIN". Do NOT guess or hallucinate!

================================================================================
STAGE 2: SPECIALIZED ANALYSIS MODULES (ONLY IF VALID AGRICULTURAL CATEGORY)
================================================================================
If the image belongs to PLANT, SOIL, FERTILIZER_PRODUCT, or SEED, execute the corresponding specialized module:

MODULE A: PLANT AND CROP IDENTIFICATION (category = "PLANT")
- Identify common name and scientific name (when identifiable).
- Crop variety (if distinguishable), growth stage, leaf color/texture, and visible health.
- Evidence-based disease/pest symptoms and possible causes. Do NOT claim 100% confirmation from an image alone; list alternative possibilities if symptoms overlap.
- Preventive measures, organic treatment options (e.g. Neem Seed Kernel Extract, Trichoderma, Pseudomonas), and safe chemical options (only when supported by reliable agricultural guidelines).
- Fertilizer/irrigation suggestions and follow-up monitoring.

MODULE B: SOIL IDENTIFICATION AND ANALYSIS (category = "SOIL")
- Possible soil type (Red soil, Black cotton soil, Sandy loam, Clay, Loamy, Laterite, Alluvial).
- Visible soil color, apparent texture/structure, moisture condition, visible organic matter, and drainage.
- Suitable crops for this soil type, organic matter improvement (Farm Yard Manure, vermicompost, green manuring with Sunn hemp/Dhaincha).
- MANDATORY SCIENTIFIC LIMITATION: A photograph CANNOT reliably determine exact pH, nitrogen, phosphorus, potassium, micronutrient concentration, electrical conductivity (EC), or exact fertility. State clearly that laboratory soil testing (ಮಣ್ಣು ಪರೀಕ್ಷೆ) at an authorized lab is mandatory.

MODULE C: FERTILIZER & AGRICULTURAL PRODUCT IDENTIFICATION (category = "FERTILIZER_PRODUCT")
- Use OCR and multimodal understanding to extract visible packaging details: product/brand name, category, manufacturer, active ingredients, NPK ratio, concentration, and registration details.
- Explain: What is this product? Why is it used? Which crops can use it? When should it be used? How should it be applied?
- Dosage: ONLY provide dosage per liter or per acre when directly supported by the visible product label or university package of practices. If unreadable, explicitly state "Dosage cannot be verified from label; check physical packaging".
- Safety: PPE (gloves, mask, goggles), pre-harvest interval (PHI), storage instructions, and compatibility warnings (what to avoid mixing with).
- Organic alternatives where appropriate.

MODULE D: SEED IDENTIFICATION AND ANALYSIS (category = "SEED")
- Seed identification, common and scientific name, crop category, possible variety/hybrid, seed shape, color, size, and visible physical purity.
- For seed packets: extract brand, variety, lot number, packing/expiry date, germination percentage, and purity percentage.
- Sowing season (Kharif/Rabi/Summer), sowing method, spacing (ಹಂತರ), seed rate per acre, and seed treatment recommendations.
- State clearly that certified status cannot be verified solely from seed appearance; physical certification tags must be inspected.

================================================================================
BILINGUAL LANGUAGE REQUIREMENT:
================================================================================
Every text field and array item must provide bilingual objects with both "en" (English) and "kn" (Kannada script in respectful, idiomatic agricultural language).

================================================================================
EXACT JSON SCHEMA TO RETURN:
================================================================================
{
  "category": "PLANT" | "SOIL" | "FERTILIZER_PRODUCT" | "SEED" | "NON_AGRICULTURAL" | "UNCERTAIN",
  "identifiedName": {
    "en": "Detected Common/Product Name (or Non-Agricultural Subject)",
    "kn": "ಪತ್ತೆಯಾದ ಹೆಸರು"
  },
  "confidence": 0.92,
  "validation": {
    "status": "VALID_AGRICULTURAL" | "NON_AGRICULTURAL" | "UNCERTAIN",
    "detectedCategory": "PLANT" | "SOIL" | "FERTILIZER_PRODUCT" | "SEED" | "NON_AGRICULTURAL" | "UNCERTAIN",
    "confidence": 0.92,
    "rejectionReason": null | {
      "en": "Rejection explanation string...",
      "kn": "ತಿರಸ್ಕಾರ ವಿವರಣೆ..."
    }
  },
  "identification": {
    "commonName": { "en": "...", "kn": "..." },
    "scientificName": "...",
    "brandName": "...",
    "productType": { "en": "...", "kn": "..." },
    "composition": "..."
  },
  "analysis": {
    "purpose": { "en": "...", "kn": "..." },
    "suitableCrops": [ { "en": "...", "kn": "..." } ],
    "observations": [ { "en": "...", "kn": "..." } ],
    "soilCharacteristics": {
      "soilType": { "en": "...", "kn": "..." },
      "visibleColor": { "en": "...", "kn": "..." },
      "visibleTexture": { "en": "...", "kn": "..." },
      "apparentMoisture": { "en": "...", "kn": "..." },
      "visibleOrganicMatter": { "en": "...", "kn": "..." },
      "drainage": { "en": "...", "kn": "..." }
    },
    "plantHealth": {
      "growthStage": { "en": "...", "kn": "..." },
      "healthStatus": "Healthy" | "Diseased" | "Pest Infested" | "Nutrient Deficient",
      "severity": "Low" | "Medium" | "High" | "Critical",
      "symptoms": [ { "en": "...", "kn": "..." } ],
      "possibleDiseases": [ { "en": "...", "kn": "..." } ]
    },
    "seedDetails": {
      "cropCategory": { "en": "...", "kn": "..." },
      "varietyOrHybrid": { "en": "...", "kn": "..." },
      "seedPurityAndHealth": { "en": "...", "kn": "..." },
      "germinationPercent": "...",
      "lotNumber": "..."
    }
  },
  "usage": {
    "applicationMethod": { "en": "...", "kn": "..." },
    "dosage": "...",
    "dosageSource": "...",
    "timing": { "en": "...", "kn": "..." },
    "frequency": { "en": "...", "kn": "..." }
  },
  "precautions": [ { "en": "...", "kn": "..." } ],
  "recommendations": [ { "en": "...", "kn": "..." } ],
  "limitations": [ { "en": "...", "kn": "..." } ],
  "suggestedQuestions": [ { "en": "...", "kn": "..." } ]
}`;
}

/**
 * GET /api/scanner and GET /api/scanner/config
 */
router.get(['/', '/config'], (req, res) => {
  const apiKey = getGeminiApiKey();
  res.json({
    success: true,
    version: '2.0.0',
    system: 'AgroGuide AI Smart Scanner 2.0 (Advanced Agricultural Image Recognition & Gatekeeper)',
    hasApiKey: !!apiKey,
    provider: apiKey ? `Google Gemini Multimodal Vision (${DEFAULT_GEMINI_MODEL})` : 'Cloud Vision Inactive',
    model: DEFAULT_GEMINI_MODEL,
    supportedCategories: ['PLANT', 'SOIL', 'FERTILIZER_PRODUCT', 'SEED'],
    rejectedCategories: ['NON_AGRICULTURAL', 'UNCERTAIN'],
    maxImageSizeBytes: 10 * 1024 * 1024,
    supportedMimeTypes: ['image/jpeg', 'image/png', 'image/webp']
  });
});

/**
 * POST /api/scanner/analyze
 * Body: { category, image, mimeType, language }
 */
router.post('/analyze', async (req, res) => {
  try {
    const { category, image, mimeType = 'image/jpeg', language = 'kn' } = req.body || {};

    // 1. Server-side validation of input payload presence
    if (!image || typeof image !== 'string' || !image.trim()) {
      return res.status(400).json({
        success: false,
        errorType: 'MISSING_IMAGE',
        message: 'Image data is required. Provide a valid base64 image or data URL.'
      });
    }

    // 2. Extract Base64 and validate MIME
    let base64Data = image;
    let actualMime = mimeType;
    if (image.startsWith('data:')) {
      const match = image.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/);
      if (match) {
        actualMime = match[1];
        base64Data = match[2];
      } else {
        return res.status(400).json({
          success: false,
          errorType: 'INVALID_BASE64',
          message: 'Malformed base64 data URI format.'
        });
      }
    }

    const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    if (!allowedMimes.includes(actualMime.toLowerCase())) {
      return res.status(400).json({
        success: false,
        errorType: 'UNSUPPORTED_FORMAT',
        message: 'Unsupported image format. Allowed formats: JPG, JPEG, PNG, WEBP.'
      });
    }

    // 3. Payload size validation (Max 10MB)
    const rawByteSize = Buffer.byteLength(image);
    const byteSize = Buffer.byteLength(base64Data, 'base64');
    if (rawByteSize > 10 * 1024 * 1024 || byteSize > 10 * 1024 * 1024) {
      return res.status(413).json({
        success: false,
        errorType: 'PAYLOAD_TOO_LARGE',
        message: 'Image exceeds maximum allowed size of 10MB. Please use a compressed image.'
      });
    }

    // 4. Degenerate image detection (empty/corrupted/tiny images < 64 bytes)
    if (byteSize < 64) {
      return res.json({
        success: false,
        category: 'UNCERTAIN',
        identifiedName: { en: 'Corrupted / Empty Image', kn: 'ದೋಷಯುಕ್ತ / ಖಾಲಿ ಚಿತ್ರ' },
        confidence: 0,
        validation: {
          status: 'UNCERTAIN',
          detectedCategory: 'UNCERTAIN',
          confidence: 0,
          rejectionReason: REJECTION_MESSAGES.UNCERTAIN
        }
      });
    }

    const apiKey = getGeminiApiKey();

    // 5. Execute Gemini Multimodal Vision if API Key configured
    if (apiKey) {
      try {
        const promptText = buildSmartScannerPrompt(category, language);
        const modelsToTry = [DEFAULT_GEMINI_MODEL, 'gemini-3.5-flash', 'gemini-flash-latest'];
        let candidateText = null;
        let successfulModel = DEFAULT_GEMINI_MODEL;

        const geminiPayload = {
          contents: [
            {
              parts: [
                { text: promptText },
                {
                  inline_data: {
                    mime_type: actualMime,
                    data: base64Data
                  }
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.2,
            topK: 32,
            topP: 0.95,
            maxOutputTokens: 4096,
            responseMimeType: 'application/json'
          }
        };

        for (const modelName of modelsToTry) {
          const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent`;
          try {
            const response = await fetch(endpoint, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey
              },
              body: JSON.stringify(geminiPayload),
              signal: AbortSignal.timeout(20000)
            });

            if (response.ok) {
              const result = await response.json();
              candidateText = result.candidates?.[0]?.content?.parts?.[0]?.text;
              if (candidateText) {
                successfulModel = modelName;
                break;
              }
            } else {
              const errText = await response.text();
              console.warn(`[Scanner 2.0] Model ${modelName} returned status ${response.status}: ${maskSecret(errText.substring(0, 200))}`);
              if (response.status === 429) {
                break; // Stop trying additional models when project quota is exhausted
              }
            }
          } catch (fetchErr) {
            console.warn(`[Scanner 2.0] Model ${modelName} fetch error: ${maskSecret(fetchErr.message)}`);
          }
        }

        if (candidateText) {
          const parsed = parseGeminiJson(candidateText);
          if (parsed && typeof parsed === 'object') {
            const detectedCat = (parsed.category || parsed.validation?.detectedCategory || '').toUpperCase();

            // Check if non-agricultural or uncertain
            if (detectedCat === 'NON_AGRICULTURAL' || parsed.validation?.status === 'NON_AGRICULTURAL') {
              return res.json({
                success: false,
                isLiveAI: true,
                provider: `Google Gemini (${successfulModel})`,
                category: 'NON_AGRICULTURAL',
                identifiedName: parsed.identifiedName || { en: 'Non-Agricultural Subject', kn: 'ಅಕೃಷಿ ವಿಷಯ' },
                confidence: parsed.confidence || 0.95,
                language,
                timestamp: new Date().toISOString(),
                validation: {
                  status: 'NON_AGRICULTURAL',
                  detectedCategory: 'NON_AGRICULTURAL',
                  confidence: parsed.confidence || 0.95,
                  rejectionReason: REJECTION_MESSAGES.NON_AGRICULTURAL
                }
              });
            }

            if (detectedCat === 'UNCERTAIN' || parsed.validation?.status === 'UNCERTAIN') {
              return res.json({
                success: false,
                isLiveAI: true,
                provider: `Google Gemini (${successfulModel})`,
                category: 'UNCERTAIN',
                identifiedName: parsed.identifiedName || { en: 'Unclear / Uncertain Subject', kn: 'ಅಸ್ಪಷ್ಟ ವಿಷಯ' },
                confidence: parsed.confidence || 0.4,
                language,
                timestamp: new Date().toISOString(),
                validation: {
                  status: 'UNCERTAIN',
                  detectedCategory: 'UNCERTAIN',
                  confidence: parsed.confidence || 0.4,
                  rejectionReason: REJECTION_MESSAGES.UNCERTAIN
                }
              });
            }

            // Valid Agricultural Result
            return res.json({
              success: true,
              isLiveAI: true,
              provider: `Google Gemini Multimodal Vision (${successfulModel})`,
              category: detectedCat,
              identifiedName: parsed.identifiedName || { en: 'Agricultural Subject', kn: 'ಕೃಷಿ ವಿಷಯ' },
              confidence: parsed.confidence || 0.9,
              language,
              timestamp: new Date().toISOString(),
              validation: {
                status: 'VALID_AGRICULTURAL',
                detectedCategory: detectedCat,
                confidence: parsed.confidence || 0.9,
                rejectionReason: null
              },
              identification: parsed.identification || {},
              analysis: parsed.analysis || {},
              usage: parsed.usage || {},
              precautions: parsed.precautions || [],
              recommendations: parsed.recommendations || [],
              limitations: parsed.limitations || [],
              suggestedQuestions: parsed.suggestedQuestions || []
            });
          }
        }
      } catch (geminiError) {
        console.warn('[Scanner 2.0] Gemini Vision call encountered issue:', maskSecret(geminiError.message));
      }
    }

    // 6. Honest Fallback / Offline Notice
    // Under Rule 4 & 10: Text-only fallbacks must NEVER pretend to have visually analyzed an image!
    // We return an honest unavailable status so the user knows cloud vision is busy or offline.
    return res.json({
      success: false,
      isLiveAI: false,
      provider: 'AgroGuide Visual Advisory Engine',
      errorType: 'AI_VISION_UNAVAILABLE',
      category: 'UNCERTAIN',
      timestamp: new Date().toISOString(),
      validation: {
        status: 'UNCERTAIN',
        detectedCategory: 'UNCERTAIN',
        confidence: 0,
        rejectionReason: {
          en: 'Cloud AI Vision is temporarily unavailable due to high server demand or network connectivity. AgroGuide never fabricates visual analysis without a live vision connection. Please try again shortly or use the AI Farmer Assistant.',
          kn: 'ಕ್ಲೌಡ್ AI ದೃಷ್ಟಿ ವಿಶ್ಲೇಷಣೆ ಪ್ರಸ್ತುತ ಲಭ್ಯವಿಲ್ಲ. ಲೈವ್ ಸಂಪರ್ಕವಿಲ್ಲದೆ ಅಗ್ರೋಗೈಡ್ ನಕಲಿ ದೃಶ್ಯ ವರದಿಯನ್ನು ನೀಡುವುದಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಪುನಃ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ AI ಕೃಷಿ ಮಿತ್ರನನ್ನು ಬಳಸಿ.'
        }
      },
      message: {
        en: 'Cloud AI Vision is temporarily unavailable. Please retry in a few moments.',
        kn: 'ಕ್ಲೌಡ್ AI ದೃಷ್ಟಿ ವಿಶ್ಲೇಷಣೆ ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಪುನಃ ಪ್ರಯತ್ನಿಸಿ.'
      }
    });

  } catch (error) {
    console.error('[Scanner 2.0] Critical Server error:', maskSecret(error.message));
    res.status(500).json({
      success: false,
      errorType: 'SERVER_ERROR',
      message: 'Failed to process image scan request. Please try again.'
    });
  }
});

module.exports = router;
