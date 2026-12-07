const express = require('express');
const router = express.Router();
const { ALL_CROP_PESTS, getCropPests } = require('../data/pests');
const { UNIVERSAL_DISORDERS, PROBLEM_TYPES } = require('../data/cropProtectionBase');
const allCrops = require('../data/crops');
const { MULTI_IMAGE_SLOTS } = require('../services/hybridDiagnosticEngine');
const {
  SEED_IMAGE_SLOTS,
  SEED_CAPTURE_RECOMMENDATIONS,
  buildSeedScannerPrompt,
  enrichSeedAnalysis,
  buildManualSeedAnalysis
} = require('../services/seedAnalysisService');
const {
  FERTILIZER_IMAGE_SLOTS,
  FERTILIZER_CAPTURE_RECOMMENDATIONS,
  buildFertilizerScannerPrompt,
  enrichFertilizerAnalysis
} = require('../services/fertilizerAnalysisService');

// Default to fast, accurate multimodal vision model + distinct transient fallback
const DEFAULT_GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-flash-lite-latest';
const RAW_FALLBACK_MODEL = (process.env.GEMINI_FALLBACK_MODEL || '').trim();
const FALLBACK_GEMINI_MODEL =
  RAW_FALLBACK_MODEL && RAW_FALLBACK_MODEL !== DEFAULT_GEMINI_MODEL
    ? RAW_FALLBACK_MODEL
    : DEFAULT_GEMINI_MODEL === 'gemini-3.1-flash-lite-preview'
    ? 'gemini-flash-lite-latest'
    : 'gemini-3.1-flash-lite-preview';
const VISION_TOTAL_BUDGET_MS = Number(process.env.SCANNER_VISION_BUDGET_MS || 22000);

/**
 * Supported Plant Parts
 */
const PLANT_PARTS = [
  { id: 'leaf', name: { en: 'Leaf / Foliage', kn: 'ಎಲೆ / ಚಿಗುರು' }, icon: '🍃' },
  { id: 'stem', name: { en: 'Stem / Branch', kn: 'ಕಾಂಡ / ಕೊಂಬೆ' }, icon: '🪵' },
  { id: 'root', name: { en: 'Root / Crown', kn: 'ಬೇರು' }, icon: '🥕' },
  { id: 'flower', name: { en: 'Flower / Bud', kn: 'ಹೂವು / ಮೊಗ್ಗು' }, icon: '🌸' },
  { id: 'fruit', name: { en: 'Fruit / Pod / Grain', kn: 'ಕಾಯಿ / ಹಣ್ಣು / ತೆನೆ' }, icon: '🍎' },
  { id: 'insect', name: { en: 'Insect / Pest Specimen', kn: 'ಕೀಟ / ಹುಳು' }, icon: '🐛' },
  { id: 'whole_plant', name: { en: 'Whole Plant / Canopy', kn: 'ಸಂಪೂರ್ಣ ಸಸ್ಯ / ಗಿಡ' }, icon: '🪴' }
];

/**
 * Distinct Diagnostic Verification Labels required by Scientific Audit & Task 2:
 * 1. MATCHED_REFERENCE: Matched to AgroGuide reference database
 * 2. AI_OBSERVATIONAL: Possible disease detected (AI observational diagnosis)
 * 3. UNCERTAIN: Uncertain diagnosis
 * 4. NO_VISIBLE_SYMPTOMS: No visible symptoms detected (Possible healthy appearance)
 */
const DIAGNOSTIC_LABELS = {
  MATCHED_REFERENCE: {
    statusKey: 'MATCHED_REFERENCE',
    en: 'Matched to AgroGuide reference catalog (Visual match — NOT a confirmed diagnosis)',
    kn: 'ಅಗ್ರೋಗೈಡ್ ಉಲ್ಲೇಖ ದತ್ತಸಂಚಯಕ್ಕೆ ತಾಳೆಯಾಗಿದೆ (ದೃಶ್ಯ ಹೋಲಿಕೆ — ದೃಢೀಕೃತ ನಿರ್ಣಯವಲ್ಲ)',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-300'
  },
  AI_OBSERVATIONAL: {
    statusKey: 'AI_OBSERVATIONAL',
    en: 'Possible disease detected (AI observational diagnosis)',
    kn: 'ಸಂಭಾವ್ಯ ರೋಗ ಪತ್ತೆಯಾಗಿದೆ (AI ವೀಕ್ಷಣಾ ವರದಿ)',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-300'
  },
  UNCERTAIN: {
    statusKey: 'UNCERTAIN',
    en: 'Uncertain diagnosis',
    kn: 'ಅನಿಶ್ಚಿತ ರೋಗ ನಿರ್ಣಯ',
    badgeClass: 'bg-gray-100 text-gray-800 border-gray-300'
  },
  NO_VISIBLE_SYMPTOMS: {
    statusKey: 'NO_VISIBLE_SYMPTOMS',
    en: 'No visible symptoms detected (Possible healthy appearance)',
    kn: 'ಯಾವುದೇ ಸ್ಪಷ್ಟ ರೋಗ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ (ಆರೋಗ್ಯಕರವಾಗಿ ಕಾಣುತ್ತಿದೆ)',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-300'
  }
};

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
 * Clean, repair & extract JSON from Gemini multimodal response
 */
function parseGeminiJson(rawText) {
  if (!rawText || typeof rawText !== 'string') return null;
  let str = rawText.trim();
  if (str.startsWith('```json')) {
    str = str.replace(/^```json\s*/, '').replace(/\s*```$/, '');
  } else if (str.startsWith('```')) {
    str = str.replace(/^```\s*/, '').replace(/\s*```$/, '');
  }

  // 1. Direct parse attempt
  try {
    return JSON.parse(str);
  } catch (e1) {}

  // 2. Remove trailing commas
  str = str.replace(/,\s*([\]}])/g, '$1');
  try {
    return JSON.parse(str);
  } catch (e2) {}

  // 3. Repair unclosed quotes and brackets if generation was truncated
  let inString = false;
  let escaped = false;
  const stack = [];

  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === '\\') {
      escaped = true;
      continue;
    }
    if (ch === '"') {
      inString = !inString;
      continue;
    }
    if (!inString) {
      if (ch === '{') stack.push('}');
      else if (ch === '[') stack.push(']');
      else if (ch === '}' || ch === ']') {
        if (stack.length && stack[stack.length - 1] === ch) {
          stack.pop();
        }
      }
    }
  }

  let repaired = str;
  if (inString) repaired += '"';
  while (stack.length) {
    repaired += stack.pop();
  }

  repaired = repaired.replace(/,\s*([\]}])/g, '$1');
  try {
    return JSON.parse(repaired);
  } catch (e3) {
    // 4. Try regex block extraction
    const match = repaired.match(/\{[\s\S]*\}/);
    if (match) {
      try {
        return JSON.parse(match[0].replace(/,\s*([\]}])/g, '$1'));
      } catch (e4) {
        console.warn('[Scanner 2.5] Failed to parse repaired JSON block:', e4.message);
      }
    }
    return null;
  }
}

/**
 * Execute a single Gemini Vision call within a bounded time budget,
 * retrying at most once ONLY for transient 5xx/network errors if budget permits.
 */
async function callGeminiBounded(modelName, geminiPayload, apiKey, budgetMs = VISION_TOTAL_BUDGET_MS) {
  const startedAt = Date.now();
  const maxAttempts = 2; // 1 initial call + at most 1 transient retry (switching to fallback model on 5xx/timeout)

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const activeModel = attempt === 1 ? modelName : FALLBACK_GEMINI_MODEL;
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${activeModel}:generateContent?key=${apiKey}`;
    const attemptStartedAt = Date.now();
    const elapsed = attemptStartedAt - startedAt;
    const remaining = budgetMs - elapsed;
    if (remaining <= 1500) {
      return {
        success: false,
        httpStatus: 504,
        errorType: 'VISION_TIMEOUT',
        durationMs: elapsed,
        detail: 'Time budget exhausted before vision call'
      };
    }

    const callTimeoutMs = attempt === 1 ? Math.min(remaining, 10000) : Math.min(remaining, 12000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(geminiPayload),
        signal: AbortSignal.timeout(callTimeoutMs)
      });

      const attemptMs = Date.now() - attemptStartedAt;
      const totalMs = Date.now() - startedAt;
      console.log(`[Scanner] Attempt ${attempt}/${maxAttempts} model=${activeModel} status=${response.status} durationMs=${attemptMs}`);

      if (response.ok) {
        const result = await response.json();
        const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          return { success: true, text, model: activeModel, durationMs: totalMs };
        }
        return {
          success: false,
          httpStatus: 502,
          errorType: 'INVALID_MODEL_OUTPUT',
          durationMs: totalMs,
          detail: 'Empty candidate text from vision provider'
        };
      }

      const errText = await response.text().catch(() => '');
      const status = response.status;
      const durationMs = totalMs;

      if (status === 401 || status === 403 || (status === 400 && /api key not valid|api_key_invalid/i.test(errText))) {
        return { success: false, httpStatus: 502, errorType: 'INVALID_CREDENTIALS', providerStatus: status, durationMs, detail: maskSecret(errText.slice(0, 180)) };
      }
      if (status === 404) {
        return { success: false, httpStatus: 502, errorType: 'INVALID_MODEL', providerStatus: status, durationMs, detail: maskSecret(errText.slice(0, 180)) };
      }
      if (status === 400) {
        return { success: false, httpStatus: 400, errorType: 'BAD_IMAGE_INPUT', providerStatus: status, durationMs, detail: maskSecret(errText.slice(0, 180)) };
      }
      if (status === 429) {
        return { success: false, httpStatus: 429, errorType: 'QUOTA_EXHAUSTED', providerStatus: status, durationMs, detail: maskSecret(errText.slice(0, 180)) };
      }

      const isTransient = [500, 502, 503, 504].includes(status);
      const timeLeftAfterCall = budgetMs - (Date.now() - startedAt);
      if (isTransient && attempt < maxAttempts && timeLeftAfterCall > 6000) {
        console.warn(`[Scanner] Transient provider HTTP ${status} on ${activeModel} (${durationMs}ms). Retrying once on ${FALLBACK_GEMINI_MODEL}...`);
        await new Promise((r) => setTimeout(r, 400));
        continue;
      }

      return {
        success: false,
        httpStatus: 503,
        errorType: 'PROVIDER_OVERLOAD',
        providerStatus: status,
        durationMs,
        detail: maskSecret(errText.slice(0, 180))
      };
    } catch (err) {
      const attemptMs = Date.now() - attemptStartedAt;
      const durationMs = Date.now() - startedAt;
      const isTimeout = err.name === 'TimeoutError' || err.name === 'AbortError' || /timeout|aborted/i.test(err.message || '');
      console.warn(`[Scanner] Attempt ${attempt}/${maxAttempts} model=${activeModel} status=${isTimeout ? 'TIMEOUT' : 'NETWORK_ERROR'} durationMs=${attemptMs}`);
      const timeLeftAfterErr = budgetMs - durationMs;
      if (attempt < maxAttempts && timeLeftAfterErr > 6000) {
        console.warn(`[Scanner] ${isTimeout ? 'Timeout' : 'Network error'} on ${activeModel} (${durationMs}ms). Retrying once on ${FALLBACK_GEMINI_MODEL}...`);
        await new Promise((r) => setTimeout(r, 400));
        continue;
      }
      return {
        success: false,
        httpStatus: isTimeout ? 504 : 503,
        errorType: isTimeout ? 'VISION_TIMEOUT' : 'PROVIDER_OVERLOAD',
        durationMs,
        detail: maskSecret(err.message || 'Network error')
      };
    }
  }
}

const PROVIDER_ERROR_MESSAGES = {
  MISSING_CREDENTIALS: {
    en: 'AI Vision is not configured on the backend (GEMINI_API_KEY missing). Please add a valid API key or use Manual Seed Check.',
    kn: 'ಬ್ಯಾಕೆಂಡ್‌ನಲ್ಲಿ AI ದೃಷ್ಟಿ ಸೇವೆ ಕಾನ್ಫಿಗರ್ ಆಗಿಲ್ಲ (GEMINI_API_KEY ಲಭ್ಯವಿಲ್ಲ). ದಯವಿಟ್ಟು API ಕೀ ಸೇರಿಸಿ ಅಥವಾ ಕೈಯಾರೆ ಬೀಜ ಪರಿಶೀಲನೆ ಬಳಸಿ.'
  },
  INVALID_CREDENTIALS: {
    en: 'AI Vision credentials were rejected by the provider (401/403). Please verify GEMINI_API_KEY or use Manual Seed Check.',
    kn: 'AI ಸೇವೆಯ API ಕೀ ತಿರಸ್ಕರಿಸಲ್ಪಟ್ಟಿದೆ (401/403). ದಯವಿಟ್ಟು GEMINI_API_KEY ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಕೈಯಾರೆ ಬೀಜ ಪರಿಶೀಲನೆ ಬಳಸಿ.'
  },
  INVALID_MODEL: {
    en: 'Configured AI Vision model was not found (404). Please check GEMINI_MODEL or use Manual Seed Check.',
    kn: 'ಕಾನ್ಫಿಗರ್ ಮಾಡಿದ AI ಮಾದರಿ ಕಂಡುಬಂದಿಲ್ಲ (404). ದಯವಿಟ್ಟು GEMINI_MODEL ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಕೈಯಾರೆ ಬೀಜ ಪರಿಶೀಲನೆ ಬಳಸಿ.'
  },
  QUOTA_EXHAUSTED: {
    en: 'AI Vision quota or rate limit was exceeded (429). Please wait a moment and retry, or use Manual Seed Check.',
    kn: 'AI ದೃಷ್ಟಿ ಸೇವೆಯ ಕೋಟಾ ಮಿತಿ ಮೀರಿದೆ (429). ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಕೈಯಾರೆ ಬೀಜ ಪರಿಶೀಲನೆ ಬಳಸಿ.'
  },
  VISION_TIMEOUT: {
    en: 'AI Vision timed out before completing analysis. Please retry or use Manual Seed Check.',
    kn: 'AI ವಿಶ್ಲೇಷಣೆ ಸಮಯ ಮೀರಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಕೈಯಾರೆ ಬೀಜ ಪರಿಶೀಲನೆ ಬಳಸಿ.'
  },
  BAD_IMAGE_INPUT: {
    en: 'The uploaded image could not be processed by the vision service (400). Please upload a clear JPEG or PNG photo.',
    kn: 'ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಚಿತ್ರವನ್ನು ವಿಶ್ಲೇಷಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ (400). ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟ JPEG ಅಥವಾ PNG ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.'
  },
  INVALID_MODEL_OUTPUT: {
    en: 'The AI service returned an unreadable response. Please retry or use Manual Seed Check.',
    kn: 'AI ಸೇವೆಯಿಂದ ಅಸ್ಪಷ್ಟ ಉತ್ತರ ಬಂದಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಕೈಯಾರೆ ಬೀಜ ಪರಿಶೀಲನೆ ಬಳಸಿ.'
  },
  PROVIDER_OVERLOAD: {
    en: 'Cloud AI Vision is temporarily overloaded or unreachable. Please retry in a moment or use Manual Seed Check.',
    kn: 'ಕ್ಲೌಡ್ AI ಸೇವೆ ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಕೈಯಾರೆ ಬೀಜ ಪರಿಶೀಲನೆ ಬಳಸಿ.'
  }
};

/**
 * Standard rejection messages specified by user requirement
 */
const REJECTION_MESSAGES = {
  NON_AGRICULTURAL: {
    en: 'This image does not appear to contain a supported agricultural subject. AgroGuide Smart Scanner analyzes crops, plant diseases, pests, soil, fertilizers and seeds. Please upload a clear photo of an affected plant or agricultural subject.',
    kn: 'ಈ ಚಿತ್ರವು ಬೆಂಬಲಿತ ಕೃಷಿ ವಿಷಯವನ್ನು ಹೊಂದಿಲ್ಲ. ಅಗ್ರೋಗೈಡ್ ಸ್ಮಾರ್ಟ್ ಸ್ಕ್ಯಾನರ್ ಬೆಳೆಗಳು, ಸಸ್ಯ ರೋಗಗಳು, ಕೀಟಗಳು, ಮಣ್ಣು ಮತ್ತು ಬೀಜಗಳನ್ನು ಮಾತ್ರ ವಿಶ್ಲೇಷಿಸುತ್ತದೆ. ದಯವಿಟ್ಟು ಬಾಧಿತ ಬೆಳೆಯ ಸ್ಪಷ್ಟ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.'
  },
  UNCERTAIN: {
    en: 'Unable to identify reliably. Visual symptoms are unclear, blurry, or ambiguous. Please upload a closer, well-lit photograph of the damaged plant part.',
    kn: 'ವಿಶ್ವಾಸಾರ್ಹವಾಗಿ ಗುರುತಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ರೋಗ ಲಕ್ಷಣಗಳು ಅಸ್ಪಷ್ಟವಾಗಿವೆ ಅಥವಾ ಮಬ್ಬಾಗಿವೆ. ದಯವಿಟ್ಟು ಬಾಧಿತ ಭಾಗದ ಹತ್ತಿರದಿಂದ ತೆಗೆದ ಸ್ಪಷ್ಟ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.'
  },
  INFRASTRUCTURE_FAILURE: {
    en: 'Cloud AI Vision is temporarily unavailable due to external server quota limits or high demand. AgroGuide strictly adheres to scientific integrity and never fabricates artificial diagnoses when offline. Please retry in a few moments.',
    kn: 'ಕ್ಲೌಡ್ AI ದೃಷ್ಟಿ ವಿಶ್ಲೇಷಣೆ ಪ್ರಸ್ತುತ ಸರ್ವರ್ ದಟ್ಟಣೆಯಿಂದಾಗಿ ಲಭ್ಯವಿಲ್ಲ. ಅಗ್ರೋಗೈಡ್ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿರುವಾಗ ನಕಲಿ ರೋಗ ನಿರ್ಣಯಗಳನ್ನು ನೀಡುವುದಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಪುನಃ ಪ್ರಯತ್ನಿಸಿ.'
  }
};

/**
 * Normalize text for string matching
 */
function normalizeStr(s) {
  return (s || '')
    .toString()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Tokenize string into meaningful words (len > 2)
 */
function tokenizeStr(s) {
  return normalizeStr(s)
    .split(' ')
    .filter((w) => w.length > 2 && !['and', 'the', 'for', 'with', 'crop', 'leaf', 'plant'].includes(w));
}

/**
 * Check category compatibility between AI diagnosis and database problemType
 */
function isCategoryCompatible(aiCategory, dbCategory) {
  if (!aiCategory || !dbCategory) return true;
  const a = aiCategory.toLowerCase();
  const d = dbCategory.toLowerCase();
  if (a === d) return true;

  // Groupings
  const insectGroup = ['insect_pest', 'pest', 'mite', 'nematode'];
  if (insectGroup.includes(a) && insectGroup.includes(d)) return true;

  const diseaseGroup = ['fungal_disease', 'bacterial_disease', 'viral_disease', 'phytoplasma_disease', 'disease'];
  if (diseaseGroup.includes(a) && diseaseGroup.includes(d)) return true;

  const disorderGroup = ['nutrient_deficiency', 'nutrient', 'physiological_disorder', 'environmental'];
  if (disorderGroup.includes(a) && disorderGroup.includes(d)) return true;

  return false;
}

/**
 * Strict Multifactor Database Match:
 * Checks:
 * - Crop Identity (must match selected crop or be a universal disorder)
 * - Scientific Name / Problem ID
 * - Problem Category Compatibility
 * - Affected Plant Part Congruence
 */
function findStrictDatabaseMatch(cropId, scientificName, problemName, problemCategory, plantPart) {
  const sciClean = normalizeStr(scientificName);
  const nameClean = normalizeStr(typeof problemName === 'string' ? problemName : (problemName?.en || ''));
  const nameTokens = tokenizeStr(nameClean);

  // Pool 1: Crop-specific records (if cropId specified)
  const cropRecords = (cropId && ALL_CROP_PESTS[cropId]) ? [...ALL_CROP_PESTS[cropId]] : [];
  // Pool 2: Universal disorders (apply across all crops)
  const universalRecords = Array.isArray(UNIVERSAL_DISORDERS) ? [...UNIVERSAL_DISORDERS] : [];

  const priorityPool = [...cropRecords, ...universalRecords];

  // Helper to test if a record matches all scientific criteria
  function matchesCriteria(rec, testSci, testName, testTokens) {
    // 1. Category check
    if (problemCategory && rec.problemType && !isCategoryCompatible(problemCategory, rec.problemType)) {
      return false;
    }

    // 2. Scientific name match
    if (testSci.length >= 4) {
      const recSci = normalizeStr(rec.scientificName);
      if (recSci && (recSci.includes(testSci) || testSci.includes(recSci))) {
        return true;
      }
    }

    // 3. Problem ID match
    if (testName.length >= 3) {
      const recId = normalizeStr(rec.id);
      if (recId && (recId.includes(testName) || testName.includes(recId))) {
        return true;
      }
    }

    // 4. Common name match
    if (testName.length >= 3) {
      const recEn = normalizeStr(rec.name?.en);
      if (recEn && (recEn.includes(testName) || testName.includes(recEn))) {
        return true;
      }
    }

    // 5. Multi-token match
    if (testTokens.length >= 2) {
      const recTokens = tokenizeStr((rec.name?.en || '') + ' ' + (rec.id || '') + ' ' + (rec.scientificName || ''));
      const matchesAll = testTokens.every((tok) => recTokens.includes(tok));
      if (matchesAll) return true;
    }

    return false;
  }

  // First search priority pool (exact crop or universal disorder)
  for (const rec of priorityPool) {
    if (matchesCriteria(rec, sciClean, nameClean, nameTokens)) {
      return { record: rec, isCropMatch: true };
    }
  }

  // Fallback search across all 75 crops:
  // If found in another crop, it is an observational match, NOT a verified crop-specific match!
  for (const [otherCropId, recList] of Object.entries(ALL_CROP_PESTS)) {
    if (otherCropId !== cropId && Array.isArray(recList)) {
      for (const rec of recList) {
        if (matchesCriteria(rec, sciClean, nameClean, nameTokens)) {
          return { record: rec, isCropMatch: false, originalCropId: otherCropId };
        }
      }
    }
  }

  return null;
}

/**
 * Cross-checks AI prediction against AgroGuide verified database
 * Enforces:
 * - 3 Distinct Labels: MATCHED_REFERENCE vs AI_OBSERVATIONAL vs UNCERTAIN
 * - Strict pesticide safety: chemical controls ONLY returned for MATCHED_REFERENCE with confidence >= 0.65
 * - Inferred/unverified chemicals are suppressed
 * - Clear calibration note for confidence
 */
function crossCheckAndEnrichDiagnosis(parsed, cropId, plantPart, language = 'kn') {
  const confidence = Number(parsed.confidence ?? parsed.diagnosis?.confidence ?? 0.85);
  const diagName = parsed.diagnosis?.problemName || parsed.identifiedName || { en: 'Crop Issue', kn: 'ಬೆಳೆ ಸಮಸ್ಯೆ' };
  const sciName = parsed.diagnosis?.scientificName || parsed.identification?.scientificName || '';
  const problemType = parsed.diagnosis?.problemType || parsed.analysis?.plantHealth?.healthStatus || 'insect_pest';
  const severity = parsed.diagnosis?.severity || 'Medium';

  // Quality gate: Is confidence low or diagnosis uncertain?
  const isLowConfidence = confidence < 0.60;
  const isHealthy = diagName?.en?.toLowerCase().includes('healthy') ||
    diagName?.en?.toLowerCase().includes('no visible symptoms') ||
    diagName?.en?.toLowerCase().includes('possible healthy') ||
    parsed.analysis?.plantHealth?.healthStatus === 'Healthy' ||
    problemType === 'healthy';

  // Multifactor database match
  const matchResult = findStrictDatabaseMatch(cropId, sciName, diagName, problemType, plantPart);
  const matchedProblem = matchResult?.record || null;
  const isExactCropMatch = matchResult?.isCropMatch || false;

  // Determine the distinct audit labels
  let diagnosticLabel = DIAGNOSTIC_LABELS.UNCERTAIN;
  let statusKey = 'UNCERTAIN';
  let isDatabaseVerified = false;

  if (isLowConfidence || parsed.validation?.status === 'UNCERTAIN') {
    diagnosticLabel = DIAGNOSTIC_LABELS.UNCERTAIN;
    statusKey = 'UNCERTAIN';
    isDatabaseVerified = false;
  } else if (isHealthy) {
    // Conservative Healthy Plant Result: No visible symptoms detected (Possible healthy appearance)
    diagnosticLabel = DIAGNOSTIC_LABELS.NO_VISIBLE_SYMPTOMS;
    statusKey = 'NO_VISIBLE_SYMPTOMS';
    isDatabaseVerified = false;
  } else if (matchedProblem && isExactCropMatch) {
    // Matched to AgroGuide reference database
    diagnosticLabel = DIAGNOSTIC_LABELS.MATCHED_REFERENCE;
    statusKey = 'MATCHED_REFERENCE';
    isDatabaseVerified = true;
  } else {
    // AI observational diagnosis (either not in database, or cross-crop match without verified registration)
    diagnosticLabel = DIAGNOSTIC_LABELS.AI_OBSERVATIONAL;
    statusKey = 'AI_OBSERVATIONAL';
    isDatabaseVerified = false;
  }

  // Prepare verified management controls
  let cultural = parsed.management?.cultural || parsed.recommendations || [];
  let mechanical = parsed.management?.mechanical || [];
  let biological = parsed.management?.biological || [];
  let organic = parsed.management?.organic || [];
  let chemicalControls = [];
  let sourceReferences = [];

  if (isDatabaseVerified && matchedProblem) {
    // Enrich with audited IPM data from database
    if (matchedProblem.ipm) {
      if (matchedProblem.ipm.cultural) {
        cultural = [
          {
            en: matchedProblem.ipm.cultural.en || matchedProblem.ipm.cultural,
            kn: matchedProblem.ipm.cultural.kn || matchedProblem.ipm.cultural
          },
          ...cultural
        ];
      }
      if (matchedProblem.ipm.mechanical) {
        mechanical = [
          {
            en: matchedProblem.ipm.mechanical.en || matchedProblem.ipm.mechanical,
            kn: matchedProblem.ipm.mechanical.kn || matchedProblem.ipm.mechanical
          },
          ...mechanical
        ];
      }
      if (matchedProblem.ipm.biological) {
        biological = [
          {
            en: matchedProblem.ipm.biological.en || matchedProblem.ipm.biological,
            kn: matchedProblem.ipm.biological.kn || matchedProblem.ipm.biological
          },
          ...biological
        ];
      }
    }

    if (Array.isArray(matchedProblem.organicSolutions)) {
      organic = matchedProblem.organicSolutions.map((sol) => ({
        en: `${sol.name || ''} - Dosage: ${sol.dosage || ''}. ${sol.preparation || ''}`.trim(),
        kn: `${sol.name || ''} - ಪ್ರಮಾಣ: ${sol.dosage || ''}. ${sol.preparation || ''}`.trim()
      }));
    }

    if (Array.isArray(matchedProblem.sourceReferences)) {
      sourceReferences = matchedProblem.sourceReferences;
    }

    // STRICT CHEMICAL SAFETY AUDIT:
    // Only attach chemicals if:
    // 1. Status is MATCHED_REFERENCE (verified on approved crop)
    // 2. Confidence >= 0.65
    // 3. Every chemical field is present and verified
    if (confidence >= 0.65 && Array.isArray(matchedProblem.chemicalControl) && matchedProblem.chemicalControl.length > 0) {
      chemicalControls = matchedProblem.chemicalControl
        .filter((c) => c.activeIngredient && c.formulation && c.dosage && c.cibrcApproved !== false)
        .map((c) => ({
          approvedCrop: matchedProblem.cropId || cropId,
          targetProblem: matchedProblem.name?.en || diagName.en,
          activeIngredient: c.activeIngredient,
          formulation: c.formulation,
          tradeName: c.tradeName || 'Registered Formulations',
          applicationMethod: c.formulation === 'WS' || c.formulation === 'FS' ? 'Seed Treatment' : 'Foliar Spray',
          dosage: c.dosage,
          unit: c.unit,
          waterVolume: c.waterVolume || '200 L/acre',
          phi: c.phi,
          rei: c.rei || '24 hours',
          toxicityBand: c.toxicityBand || 'Green Label',
          safetyNotes: c.safetyNotes || 'Wear nitrile gloves, particulate mask, and safety goggles during spray preparation.',
          cibrcApproved: true
        }));
    }
  }

  // Explanatory safety notices
  let safetyAdvisory = null;
  if (statusKey === 'UNCERTAIN') {
    chemicalControls = []; // ZERO chemical recommendations on uncertain diagnoses
    safetyAdvisory = {
      en: 'Unable to identify reliably. Visual symptoms are unclear or ambiguous. Chemical pesticide recommendations are strictly withheld for crop safety. Please capture a closer, well-lit photograph of the damaged plant part.',
      kn: 'ವಿಶ್ವಾಸಾರ್ಹವಾಗಿ ಗುರುತಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ರೋಗ ಲಕ್ಷಣಗಳು ಅಸ್ಪಷ್ಟವಾಗಿವೆ. ಸುರಕ್ಷತೆಯ ದೃಷ್ಟಿಯಿಂದ ರಾಸಾಯನಿಕ ಶಿಫಾರಸುಗಳನ್ನು ತಡೆಹಿಡಿಯಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಬಾಧಿತ ಭಾಗದ ಹತ್ತಿರದಿಂದ ತೆಗೆದ ಸ್ಪಷ್ಟ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.'
    };
  } else if (statusKey === 'AI_OBSERVATIONAL') {
    chemicalControls = []; // ZERO chemical recommendations on AI observational diagnoses
    safetyAdvisory = {
      en: 'AI observational diagnosis. No exact matching registered formulation found in AgroGuide verified CIBRC database for this specific crop. Chemical pesticide recommendations are suppressed. Please consult an authorized local agricultural extension officer (KVK) before applying any chemical.',
      kn: 'AI ವೀಕ್ಷಣಾ ವರದಿ. ಈ ನಿರ್ದಿಷ್ಟ ಬೆಳೆಗೆ ಅಗ್ರೋಗೈಡ್‌ನ ಅಧಿಕೃತ CIBRC ದತ್ತಸಂಚಯದಲ್ಲಿ ಅನುಮೋದಿತ ರಾಸಾಯನಿಕ ಸೂತ್ರೀಕರಣ ತಾಳೆಯಾಗಿಲ್ಲ. ರಾಸಾಯನಿಕ ಶಿಫಾರಸುಗಳನ್ನು ತಡೆಹಿಡಿಯಲಾಗಿದೆ. ಯಾವುದೇ ರಾಸಾಯನಿಕ ಬಳಸುವ ಮುನ್ನ ಸ್ಥಳೀಯ ಕೃಷಿ ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.'
    };
  } else if (statusKey === 'NO_VISIBLE_SYMPTOMS' || statusKey === 'HEALTHY_PLANT') {
    chemicalControls = [];
    safetyAdvisory = {
      en: 'No visible symptoms detected on the examined foliage (Possible healthy appearance). A lack of detected disease is not definitive proof of disease freedom (early systemic infections, vascular wilts, or microscopic lesions may not be apparent). No chemical pesticide treatment is recommended. If symptoms progress or appear unclear, capture a closer macro photograph or consult your local Krishi Vigyan Kendra (KVK).',
      kn: 'ಪರಿಶೀಲಿಸಿದ ಎಲೆಗಳಲ್ಲಿ ಯಾವುದೇ ಸ್ಪಷ್ಟ ರೋಗ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ (ಆರೋಗ್ಯಕರವಾಗಿ ಕಾಣುತ್ತಿದೆ). ರೋಗ ಲಕ್ಷಣಗಳು ಕಾಣಿಸದಿರುವುದು ರೋಗ ಮುಕ್ತತೆಯ ಸಂಪೂರ್ಣ ದೃಢೀಕರಣವಲ್ಲ. ಸದ್ಯ ಯಾವುದೇ ರಾಸಾಯನಿಕ ಸಿಂಪಡಣೆ ಅಗತ್ಯವಿಲ್ಲ. ಲಕ್ಷಣಗಳು ಅಸ್ಪಷ್ಟವಾಗಿದ್ದರೆ ಹತ್ತಿರದಿಂದ ಸ್ಪಷ್ಟ ಫೋಟೋ ತೆಗೆಯಿರಿ ಅಥವಾ ಸ್ಥಳೀಯ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರವನ್ನು (KVK) ಸಂಪರ್ಕಿಸಿ.'
    };
  }

  // Environment-controlled Supervised Demonstration Mode:
  // Disables automatic chemical prescriptions during supervised farmer trials while preserving IPM & educational data.
  const supervisedDemoMode = process.env.SUPERVISED_DEMO_MODE === 'true';
  if (supervisedDemoMode) {
    chemicalControls = [];
    if (statusKey === 'MATCHED_REFERENCE') {
      safetyAdvisory = {
        en: 'Supervised Demonstration Mode active: Automatic chemical pesticide recommendations are disabled for farmer safety. Review the educational IPM practices above and confirm any treatment with your local Krishi Vigyan Kendra (KVK) or agricultural extension officer.',
        kn: 'ಮೇಲ್ವಿಚಾರಣಾ ಪ್ರದರ್ಶನ ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ: ರೈತರ ಸುರಕ್ಷತೆಗಾಗಿ ಸ್ವಯಂಚಾಲಿತ ರಾಸಾಯನಿಕ ಕೀಟನಾಶಕ ಶಿಫಾರಸುಗಳನ್ನು ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಮೇಲಿನ IPM ಕ್ರಮಗಳನ್ನು ಅನುಸರಿಸಿ ಮತ್ತು ಯಾವುದೇ ರಾಸಾಯನಿಕ ಬಳಸುವ ಮುನ್ನ ಸ್ಥಳೀಯ KVK ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.'
      };
    }
  }

  // Model calibration advisory
  const calibrationNote = {
    en: 'Model confidence score reflects visual pattern similarity, not a mathematically calibrated frequentist probability. Database matching alone does NOT confirm a diagnosis. Always corroborate with field scouting and KVK/laboratory confirmation.',
    kn: 'ಮಾದರಿಯ ಖಚಿತತೆಯು ದೃಶ್ಯ ಲಕ್ಷಣಗಳ ಹೋಲಿಕೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ, ಇದು ಸಂಖ್ಯಾಶಾಸ್ತ್ರೀಯ ಖಚಿತತೆಯಲ್ಲ. ದತ್ತಸಂಚಯ ಹೋಲಿಕೆಯು ದೃಢೀಕೃತ ನಿರ್ಣಯವಲ್ಲ. ಮಹತ್ವದ ನಿರ್ಧಾರಗಳಿಗೆ KVK ಪರಿಶೀಲನೆ ಅತ್ಯಗತ್ಯ.'
  };

  const activeCrop = allCrops.find((c) => c.id === (cropId || matchedProblem?.cropId));

  return {
    databaseVerified: isDatabaseVerified,
    supervisedDemoMode,
    diagnosticLabel,
    statusKey,
    matchedRecordId: matchedProblem?.id || null,
    matchedCropId: activeCrop?.id || cropId || null,
    matchedCropName: activeCrop ? activeCrop.name : null,
    targetPlantPart: plantPart || 'leaf',
    isLowConfidence,
    calibrationNote,
    safetyAdvisory,
    sourceReferences,
    chemicalControls,
    management: {
      cultural: cultural.slice(0, 5),
      mechanical: mechanical.slice(0, 5),
      biological: biological.slice(0, 5),
      organic: organic.slice(0, 4)
    }
  };
}

/**
 * Build Gemini prompt for Smart Scanner
 */
function buildSmartScannerPrompt(userCategory = 'plant', language = 'kn', cropContext = null, plantPart = null, isMultiImage = false, slotsProvided = ['leaf_close_up']) {
  let cropDirective = '';
  if (cropContext && cropContext.name) {
    cropDirective = `
IMPORTANT USER-SELECTED CROP CONTEXT:
The farmer has selected the crop: "${cropContext.name.en || cropContext.name}" (${cropContext.scientificName || cropContext.id || ''}).
You MUST prioritize diagnosing diseases, insect pests, nutrient deficiencies, or physiological disorders known to affect this crop under Indian / Karnataka agricultural conditions.`;
  }

  let plantPartDirective = '';
  if (plantPart) {
    plantPartDirective = `
TARGET PLANT PART CONTEXT:
The farmer indicated this photo depicts the: "${plantPart.toUpperCase()}". Focus your optical assessment primarily on visible symptoms affecting this specific plant part (leaf, stem, root, flower, fruit/pod, whole plant or insect pest).`;
  }

  let multiImageDirective = '';
  if (isMultiImage) {
    multiImageDirective = `
MULTI-IMAGE SUBMISSION (${slotsProvided.length} perspectives provided: ${slotsProvided.join(', ')}):
Cross-evaluate physical symptoms across all provided image angles (e.g. leaf close-up, leaf underside, entire plant, stem/fruit). Check for consistency, identify any contradictory observations between views, and synthesize findings into a unified diagnosis.`;
  }

  return `You are "AgroGuide Smart Scanner", a Senior Plant Pathologist, Agricultural Entomologist, and Computer Vision Extension Specialist for Indian agriculture (ICAR, UAS Bangalore, UAS Dharwad).

Your task is to analyze this agricultural image through a strict TWO-STAGE evaluation process.
${cropDirective}
${plantPartDirective}
${multiImageDirective}

You MUST output ONLY a valid JSON object matching the exact schema provided below. Do not wrap with markdown backticks outside the JSON, and do not output conversational text.

================================================================================
STAGE 1: STRICT AGRICULTURAL GATEKEEPING & CATEGORY CLASSIFICATION
================================================================================
Inspect the visual contents of the image and determine its true category:
1. "PLANT": Crop plant, foliage, leaf, stem, branch, flower, bud, fruit, pod, seed head, root, or insect pest specimen attacking crops.
2. "SOIL": Agricultural soil sample, farmland soil, earth, clay, red loam, black cotton soil, compost, or field surface.
3. "FERTILIZER_PRODUCT": Fertilizer bag, pesticide/fungicide/herbicide bottle, agrochemical container, or input label.
4. "SEED": Agricultural crop seeds, seed grains, pulses, certified seed packet, or seed tag.
5. "NON_AGRICULTURAL": Human faces/bodies, pets, wild animals, cars, bikes, vehicles, furniture, household items, electronics, office documents, cooked food, or non-farming commercial items.
6. "UNCERTAIN": Pitch black, extreme blur, corrupted image, solid empty color, distant indistinguishable plants, or ambiguous pixels.

CRITICAL GATEKEEPER & HEALTHY-PLANT RULES:
- If NON_AGRICULTURAL: Set "category": "NON_AGRICULTURAL" and "validation.status": "NON_AGRICULTURAL". Do NOT fabricate any agricultural diagnosis!
- If UNCERTAIN (blurry, dark, distant, low-resolution, or ambiguous): Set "category": "UNCERTAIN" and "validation.status": "UNCERTAIN", identifiedName: "Unable to identify reliably", diagnosticEvidence: "Visual symptoms are unclear. Please capture a closer macro photograph." Do NOT guess or hallucinate!
- CRITICAL SYMPTOM DIFFERENTIATION & EVIDENCE RULES:
  1. Sucking Mites vs. Natural Leaf Trichomes vs. Viral Leaf Curl:
     * Sucking mite damage (Tetranychus urticae) hallmark symptom is true chlorotic stippling (dense coalescing pale yellow feeding punctures across the leaf blade, bronzing, or fine webbing).
     * Sucking mite feeding causes upward rolling of leaf margins due to transpiration stress; when chlorotic stippling punctures, flecking, or bronzing are present, diagnose as Two-Spotted Spider Mite Damage under problemType "mite", NOT viral leaf curl!
     * Natural glandular leaf trichomes (hairs) and specular lighting glare on healthy tomato foliage must NOT be misidentified as chlorotic stippling or pest damage. When foliage is healthy green with natural trichomes and lacks stippling, webbing, or bronzing, diagnose conservatively as "No visible symptoms detected (Possible healthy appearance)" under problemType "healthy".
  2. Viral Disease Differentiation (ToMV vs. TYLCV):
     * Tomato Leaf Curl Virus (TYLCV / Begomovirus): Hallmark is severe upward or downward leaf cupping/rolling, stunted dwarf leaflets, and thickened/swollen veins without mosaic color patches.
     * Tomato Mosaic Virus (ToMV): Hallmark is distinctive mottled mosaic coloration (alternating patches of light-green/yellow and dark-green across the lamina) accompanied by interveinal blistering.
     * Do NOT diagnose Tomato Mosaic Virus without visible mottled light/dark green patches, and do NOT diagnose Tomato Leaf Curl Virus without distinct upward/downward curling and vein thickening. If symptoms are ambiguous between the two, return UNCERTAIN.
  3. Monocot Foliage & Maize Downy Mildew vs. Healthy Leaf:
     * Healthy maize/corn foliage naturally displays longitudinal, parallel veins (parallel venation) and camera lighting glare running along the blade.
     * Do NOT mistake normal parallel venation, natural leaf ribs, or photographic flash reflections for Downy Mildew or chlorotic striping!
     * Downy Mildew (Peronosclerospora sorghi) requires distinct chlorotic bleaching stripes with visible downy fungal growth (conidiophores) or severe tearing/shredding. If only uniform green blade with normal parallel veins/glare is visible, diagnose conservatively as "No visible symptoms detected (Possible healthy appearance)" under problemType "healthy".
  4. Small Bacterial Specks & Ambiguous Lesions (Bacterial Spot):
     * Bacterial Spot (Xanthomonas) produces minute 0.5mm - 2mm water-soaked, dark brown to black angular specks.
     * If lesions in the image are extremely tiny (<1mm), faint, or lack distinct diagnostic halos, do NOT declare the plant healthy and do NOT guess bacterial spot without clear evidence; return category UNCERTAIN with identifiedName "Unable to identify reliably" and request a closer macro photograph.
  5. Pepper Bacterial Spot vs. Cercospora Leaf Spot:
     * Bacterial spot (Xanthomonas campestris) on pepper produces small, angular, water-soaked dark brown spots often delimited by veins.
     * Cercospora leaf spot (Cercospora capsici) produces distinctly circular spots with pale grey-to-white centers and dark brown borders (frog-eye appearance).
  6. Tomato Early Blight vs. Septoria Leaf Spot:
     * Early Blight (Alternaria solani) produces larger brown necrotic spots (5-15 mm) with distinct concentric target-board rings and yellow chlorotic halos.
     * Septoria Leaf Spot (Septoria lycopersici) produces numerous smaller circular spots (2-3 mm) with dark brown margins and pale tan or ash-grey centers containing tiny black pycnidia specks, WITHOUT concentric target rings.
  7. Require Visible Supporting Evidence Before Assigning Any Diagnosis:
     * Every diagnosis MUST be supported by concrete visible diagnostic features actually present in the image.
     * If evidence is ambiguous, partial, or insufficient, set "category": "UNCERTAIN" and request a closer macro photograph. NEVER invent or assume disease without clear diagnostic symptoms!
- A LACK OF DETECTED DISEASE IS NOT PROOF OF A HEALTHY PLANT:
  - Do NOT assume foliage is healthy merely because large necrotic lesions are absent.
  - When symptoms are unclear, faint, tiny, or ambiguous, do NOT declare the plant healthy with high confidence; set category to UNCERTAIN and request a closer macro photograph rather than guessing.
  - If and only if the foliage shows completely uniform green tissue without any lesions, spots, wilting, frass or discoloration, diagnose conservatively as:
    problemName: { "en": "No visible symptoms detected (Possible healthy appearance)", "kn": "ಯಾವುದೇ ಸ್ಪಷ್ಟ ರೋಗ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ (ಆರೋಗ್ಯಕರವಾಗಿ ಕಾಣುತ್ತಿದೆ)" }
    problemType: "healthy"
    confidence: conservative score (0.75 - 0.85). Never treat absence of visible symptoms as definitive certification of disease freedom.

================================================================================
STAGE 2: COMPREHENSIVE CROP PEST & DISEASE DIAGNOSTIC MODULE (when category = "PLANT")
================================================================================
Evaluate and classify into one of the canonical agricultural problem types:
- "insect_pest": Chewing larvae, stem borers, sucking pests (aphids, thrips, whiteflies, hoppers, bugs), leaf miners, cutworms.
- "fungal_disease": Blight, blast, rust, powdery mildew, downy mildew, leaf spot, wilt, root rot, anthracnose.
- "bacterial_disease": Bacterial spot, bacterial blight, bacterial wilt, bacterial leaf streak, black rot, canker.
- "viral_disease": Mosaic virus, leaf curl virus, yellow vein mosaic virus, spotted wilt virus.
- "phytoplasma_disease": Phyllody, little leaf, grassy shoot.
- "nutrient_deficiency": Nitrogen (chlorosis of older leaves), Zinc (khaira/bronzing), Potassium (leaf margin scorch), Iron, Boron.
- "physiological_disorder": Sunscald, blossom end rot, waterlogging stress, drought stress, chilling injury.
- "mite": Red spider mites, two-spotted spider mites, broad mites.
- "nematode": Root knot nematodes, cyst nematodes.
- "healthy": No visible symptoms detected (Possible healthy appearance). Early or asymptomatic systemic issues cannot be ruled out.

DIAGNOSTIC REQUIREMENTS:
1. Problem Name: Specific agricultural problem name (e.g. "Gram Pod Borer", "Rice Blast", "Tomato Early Blight", "Nitrogen Deficiency").
2. Scientific Name: Binomial scientific name (e.g. "Helicoverpa armigera", "Magnaporthe oryzae", "Alternaria solani"). Keep scientific name in scientific Latin script in both English and Kannada.
3. Confidence: Numeric score between 0.00 and 1.00 based strictly on visible symptom distinctness.
4. Visible Symptoms: 2 to 4 concrete diagnostic visual symptoms visible in the image.
5. Affected Plant Parts: List of plant parts showing symptoms (e.g. ["leaf", "fruit", "stem"]).
6. Diagnostic Evidence: One clear sentence explaining why the visual symptoms match this diagnosis.
7. Differential Diagnoses: 1 to 3 alternative possible diagnoses if symptoms could be confused with another disease/pest, with confidence and distinguishing features.
8. Cultural, mechanical, and biological IPM practices appropriate for South Indian / Karnataka package of practices.

================================================================================
BILINGUAL LANGUAGE REQUIREMENT:
================================================================================
Every text field and array item must provide bilingual objects with both "en" (English) and "kn" (Kannada script in respectful, idiomatic agricultural language conforming to Karnataka UAS Bangalore/Dharwad terminology). Keep scientific names in standard scientific Latin!

================================================================================
EXACT JSON SCHEMA TO RETURN:
================================================================================
{
  "category": "PLANT" | "SOIL" | "FERTILIZER_PRODUCT" | "SEED" | "NON_AGRICULTURAL" | "UNCERTAIN",
  "identifiedName": {
    "en": "Detected Common/Product Name",
    "kn": "ಪತ್ತೆಯಾದ ಹೆಸರು"
  },
  "confidence": 0.88,
  "validation": {
    "status": "VALID_AGRICULTURAL" | "NON_AGRICULTURAL" | "UNCERTAIN",
    "detectedCategory": "PLANT" | "SOIL" | "FERTILIZER_PRODUCT" | "SEED" | "NON_AGRICULTURAL" | "UNCERTAIN",
    "confidence": 0.88,
    "rejectionReason": null
  },
  "identification": {
    "commonName": { "en": "...", "kn": "..." },
    "scientificName": "...",
    "cropName": { "en": "...", "kn": "..." },
    "cropId": "...",
    "plantPart": "leaf" | "stem" | "root" | "flower" | "fruit" | "insect" | "whole_plant"
  },
  "diagnosis": {
    "problemName": { "en": "...", "kn": "..." },
    "scientificName": "...",
    "problemType": "insect_pest" | "fungal_disease" | "bacterial_disease" | "viral_disease" | "phytoplasma_disease" | "nutrient_deficiency" | "physiological_disorder" | "mite" | "nematode" | "healthy",
    "confidence": 0.88,
    "severity": "Low" | "Medium" | "High" | "Critical",
    "affectedPlantParts": [ "leaf" ],
    "visibleSymptoms": [
      { "en": "...", "kn": "..." }
    ],
    "diagnosticEvidence": { "en": "...", "kn": "..." },
    "favourableConditions": { "en": "...", "kn": "..." },
    "differentialDiagnoses": [
      {
        "problemName": { "en": "...", "kn": "..." },
        "scientificName": "...",
        "problemType": "...",
        "confidence": 0.35,
        "distinguishingFeatures": { "en": "...", "kn": "..." }
      }
    ]
  },
  "analysis": {
    "observations": [ { "en": "...", "kn": "..." } ],
    "plantHealth": {
      "growthStage": { "en": "...", "kn": "..." },
      "healthStatus": "Healthy" | "Diseased" | "Pest Infested" | "Nutrient Deficient",
      "severity": "Low" | "Medium" | "High" | "Critical",
      "symptoms": [ { "en": "...", "kn": "..." } ]
    }
  }
}`;
}

/**
 * GET /api/scanner/crops
 * Returns list of all 75 crops supported by AgroGuide
 */
router.get('/crops', (req, res) => {
  const cropList = allCrops.map((c) => ({
    id: c.id,
    name: c.name,
    category: c.category,
    categoryName: c.categoryName,
    emoji: c.emoji || '🌱',
    scientificName: c.scientificName || ''
  }));
  res.json({
    success: true,
    count: cropList.length,
    crops: cropList
  });
});

/**
 * GET /api/scanner/plant-parts
 * Returns list of supported plant parts
 */
router.get('/plant-parts', (req, res) => {
  res.json({
    success: true,
    plantParts: PLANT_PARTS
  });
});

/**
 * GET /api/scanner and GET /api/scanner/config
 */
router.get(['/', '/config'], (req, res) => {
  const apiKey = getGeminiApiKey();
  res.json({
    success: true,
    version: '2.5.0',
    system: 'AgroGuide AI Smart Scanner & Crop Pest Diagnostic System',
    supervisedDemoMode: process.env.SUPERVISED_DEMO_MODE === 'true',
    hasApiKey: !!apiKey,
    provider: apiKey ? `Google Gemini Multimodal Vision (${DEFAULT_GEMINI_MODEL})` : 'Cloud Vision Inactive',
    model: DEFAULT_GEMINI_MODEL,
    totalSupportedCrops: allCrops.length,
    supportedCategories: ['PLANT', 'SOIL', 'FERTILIZER_PRODUCT', 'SEED'],
    diagnosticLabels: Object.values(DIAGNOSTIC_LABELS).map((l) => ({ key: l.statusKey, name: l.en })),
    problemCategories: [
      'insect_pest',
      'fungal_disease',
      'bacterial_disease',
      'viral_disease',
      'phytoplasma_disease',
      'nutrient_deficiency',
      'physiological_disorder',
      'mite',
      'nematode',
      'healthy'
    ],
    plantParts: PLANT_PARTS.map((p) => p.id),
    rejectedCategories: ['NON_AGRICULTURAL', 'UNCERTAIN'],
    maxImageSizeBytes: 10 * 1024 * 1024,
    supportedMimeTypes: ['image/jpeg', 'image/png', 'image/webp']
  });
});

/**
 * GET /api/scanner/multi-image-slots
 * Returns definitions and capture guidance for multi-image diagnosis (plant or seed)
 */
router.get('/multi-image-slots', (req, res) => {
  const cat = String(req.query.category || 'plant').toLowerCase();
  if (cat === 'seed') {
    return res.json({
      success: true,
      category: 'SEED',
      slots: SEED_IMAGE_SLOTS,
      recommendations: SEED_CAPTURE_RECOMMENDATIONS
    });
  }
  if (cat === 'fertilizer' || cat === 'fertilizer_product') {
    return res.json({
      success: true,
      category: 'FERTILIZER_PRODUCT',
      slots: FERTILIZER_IMAGE_SLOTS,
      recommendations: FERTILIZER_CAPTURE_RECOMMENDATIONS
    });
  }
  res.json({
    success: true,
    slots: MULTI_IMAGE_SLOTS
  });
});

/**
 * POST /api/scanner/analyze
 * Body: { category, cropId, plantPart, image, images, mimeType, language }
 */
router.post('/analyze', async (req, res) => {
  try {
    const {
      category = 'plant',
      cropId = null,
      plantPart = 'leaf',
      seedIntendedUse = 'not_sure',
      image,
      images = null,
      mimeType = 'image/jpeg',
      language = 'kn'
    } = req.body || {};

    const isSeedRequest = String(category).toLowerCase() === 'seed';
    const isFertilizerRequest = ['fertilizer', 'fertilizer_product'].includes(String(category).toLowerCase());

    // 1. Normalize input images (single image or multi-image array up to 4)
    let rawImageList = [];
    if (images && Array.isArray(images) && images.length > 0) {
      rawImageList = images.slice(0, 4);
    } else if (image && typeof image === 'string' && image.trim()) {
      rawImageList = [{
        slot: isSeedRequest ? 'entire_seed_sample' : isFertilizerRequest ? 'front_packaging' : 'leaf_close_up',
        image,
        mimeType
      }];
    } else {
      return res.status(400).json({
        success: false,
        errorType: 'MISSING_IMAGE',
        message: 'Image data is required. Provide a valid base64 image or data URL.'
      });
    }

    // 2. Validate and extract Base64 data for each image
    const validatedImages = [];
    for (let idx = 0; idx < rawImageList.length; idx++) {
      const item = rawImageList[idx];
      const rawImg = item.image;
      if (!rawImg || typeof rawImg !== 'string' || !rawImg.trim()) {
        return res.status(400).json({
          success: false,
          errorType: 'MISSING_IMAGE',
          message: `Image at index ${idx} is missing or empty.`
        });
      }

      let base64Data = rawImg;
      let actualMime = item.mimeType || mimeType;
      if (rawImg.startsWith('data:')) {
        const match = rawImg.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/);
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

      const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg', 'image/bmp'];
      if (!allowedMimes.includes(actualMime.toLowerCase())) {
        return res.status(400).json({
          success: false,
          errorType: 'UNSUPPORTED_FORMAT',
          message: 'Unsupported image format. Allowed formats: JPG, JPEG, PNG, WEBP, BMP.'
        });
      }

      const rawByteSize = Buffer.byteLength(rawImg);
      const byteSize = Buffer.byteLength(base64Data, 'base64');
      if (rawByteSize > 10 * 1024 * 1024 || byteSize > 10 * 1024 * 1024) {
        return res.status(413).json({
          success: false,
          errorType: 'PAYLOAD_TOO_LARGE',
          message: 'Image exceeds maximum allowed size of 10MB. Please use a compressed image.'
        });
      }

      if (byteSize < 64) {
        return res.json({
          success: false,
          category: 'UNCERTAIN',
          identifiedName: { en: 'Unable to identify reliably (Corrupted / Empty Image)', kn: 'ವಿಶ್ವಾಸಾರ್ಹವಾಗಿ ಗುರುತಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ (ದೋಷಯುಕ್ತ / ಖಾಲಿ ಚಿತ್ರ)' },
          confidence: 0,
          validation: {
            status: 'UNCERTAIN',
            detectedCategory: 'UNCERTAIN',
            confidence: 0,
            rejectionReason: REJECTION_MESSAGES.UNCERTAIN
          },
          chemicalControls: []
        });
      }

      validatedImages.push({
        slot: item.slot || (idx === 0 ? 'leaf_close_up' : `perspective_${idx + 1}`),
        base64Data,
        mimeType: actualMime
      });
    }

    // Resolve crop context if provided
    let cropContext = null;
    if (cropId) {
      const foundCrop = allCrops.find((c) => c.id === cropId);
      if (foundCrop) {
        cropContext = {
          id: foundCrop.id,
          name: foundCrop.name,
          scientificName: foundCrop.scientificName,
          category: foundCrop.category
        };
      }
    }

    const reqStartedAt = Date.now();
    const apiKey = getGeminiApiKey();
    let lastProviderError = {
      httpStatus: 503,
      errorType: 'MISSING_CREDENTIALS',
      durationMs: 0
    };

    // 5. Execute single bounded Gemini Multimodal Vision call if API Key configured
    if (apiKey) {
      try {
        const isMultiImage = validatedImages.length > 1;
        const slotsProvided = validatedImages.map((v) => v.slot);
        const promptText = isSeedRequest
          ? buildSeedScannerPrompt({ language, cropContext, seedIntendedUse, isMultiImage, slotsProvided })
          : isFertilizerRequest
          ? buildFertilizerScannerPrompt({ language, cropContext, isMultiImage, slotsProvided })
          : buildSmartScannerPrompt(category, language, cropContext, plantPart, isMultiImage, slotsProvided);

        const promptParts = [{ text: promptText }];
        for (const v of validatedImages) {
          promptParts.push({
            inline_data: {
              mime_type: v.mimeType === 'image/bmp' ? 'image/jpeg' : v.mimeType,
              data: v.base64Data
            }
          });
        }

        const geminiPayload = {
          contents: [
            {
              parts: promptParts
            }
          ],
          generationConfig: {
            temperature: 0.1,
            maxOutputTokens: 4096,
            responseMimeType: 'application/json'
          }
        };

        const callRes = await callGeminiBounded(DEFAULT_GEMINI_MODEL, geminiPayload, apiKey, VISION_TOTAL_BUDGET_MS);
        const candidateText = callRes.success ? callRes.text : null;
        const successfulModel = callRes.model || DEFAULT_GEMINI_MODEL;

        if (!callRes.success) {
          lastProviderError = callRes;
          console.warn(
            `[Scanner] Vision failed (${callRes.errorType}, providerStatus=${callRes.providerStatus || 'n/a'}, ${callRes.durationMs}ms): ${callRes.detail || ''}`
          );
        }

        if (candidateText) {
          const parsed = parseGeminiJson(candidateText);
          if (!parsed || typeof parsed !== 'object') {
            lastProviderError = {
              httpStatus: 502,
              errorType: 'INVALID_MODEL_OUTPUT',
              durationMs: callRes.durationMs
            };
          } else {
            const detectedCat = (parsed.category || parsed.validation?.detectedCategory || '').toUpperCase();

            // Strict Gatekeeper 1: Non-agricultural image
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
                },
                diagnosticLabel: {
                  statusKey: 'NON_AGRICULTURAL',
                  en: 'Non-Agricultural Image Rejected',
                  kn: 'ಅಕೃಷಿ ಚಿತ್ರ - ತಿರಸ್ಕರಿಸಲಾಗಿದೆ'
                },
                chemicalControls: []
              });
            }

            // Strict Gatekeeper 2: Uncertain, blurry, or low quality image
            if (detectedCat === 'UNCERTAIN' || parsed.validation?.status === 'UNCERTAIN' || (parsed.confidence && parsed.confidence < 0.50)) {
              if (isSeedRequest) {
                const seedAnalysis = enrichSeedAnalysis(parsed, cropId, language, {
                  seedIntendedUse,
                  isUnclear: true
                });
                return res.json({
                  success: true,
                  isLiveAI: true,
                  isMultiImage,
                  imageCount: validatedImages.length,
                  provider: `Google Gemini Multimodal Vision (${successfulModel})`,
                  category: 'SEED',
                  identifiedName: seedAnalysis.identifiedName,
                  confidence: seedAnalysis.seedIdentification.modelConfidence,
                  language,
                  timestamp: new Date().toISOString(),
                  validation: {
                    status: 'UNCERTAIN',
                    detectedCategory: 'SEED',
                    confidence: seedAnalysis.seedIdentification.modelConfidence,
                    rejectionReason: null
                  },
                  seedAnalysis,
                  chemicalControls: [],
                  databaseVerification: {
                    verified: false,
                    supervisedDemoMode: seedAnalysis.supervisedDemoMode,
                    matchedCropId: seedAnalysis.seedIdentification.cropId,
                    safetyAdvisory: seedAnalysis.safetyAdvisory
                  }
                });
              }
              return res.json({
                success: false,
                isLiveAI: true,
                provider: `Google Gemini (${successfulModel})`,
                category: 'UNCERTAIN',
                identifiedName: { en: 'Unable to identify reliably', kn: 'ವಿಶ್ವಾಸಾರ್ಹವಾಗಿ ಗುರುತಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ' },
                confidence: parsed.confidence || 0.35,
                language,
                timestamp: new Date().toISOString(),
                validation: {
                  status: 'UNCERTAIN',
                  detectedCategory: 'UNCERTAIN',
                  confidence: parsed.confidence || 0.35,
                  rejectionReason: REJECTION_MESSAGES.UNCERTAIN
                },
                diagnosticLabel: DIAGNOSTIC_LABELS.UNCERTAIN,
                chemicalControls: []
              });
            }

            // Strict Gatekeeper 3: Pesticide/Herbicide/Fungicide/PGR uploaded under Fertilizer Scanner
            if (detectedCat === 'NON_FERTILIZER_PESTICIDE' || parsed.validation?.status === 'NON_FERTILIZER_PRODUCT') {
              return res.json({
                success: false,
                isLiveAI: true,
                provider: `Google Gemini (${successfulModel})`,
                category: 'UNCERTAIN',
                identifiedName: parsed.identifiedName || {
                  en: 'Crop Protection / Non-Fertilizer Product Detected',
                  kn: 'ಕೀಟನಾಶಕ / ರಸಗೊಬ್ಬರೇತರ ಉತ್ಪನ್ನ ಪತ್ತೆಯಾಗಿದೆ'
                },
                confidence: parsed.confidence || 0.85,
                language,
                timestamp: new Date().toISOString(),
                validation: {
                  status: 'UNCERTAIN',
                  detectedCategory: 'NON_FERTILIZER_PESTICIDE',
                  confidence: parsed.confidence || 0.85,
                  rejectionReason: {
                    en: parsed.validation?.rejectionReason?.en || 'This packaging appears to be a pesticide, fungicide, herbicide, PGR, or non-fertilizer agrochemical rather than a fertilizer. AgroGuide does not classify pesticides as fertilizers. Use Pesticide Advisory or consult your local KVK.',
                    kn: parsed.validation?.rejectionReason?.kn || 'ಈ ಉತ್ಪನ್ನವು ರಸಗೊಬ್ಬರವಾಗಿರದೆ ಕೀಟನಾಶಕ, ಶಿಲೀಂಧ್ರನಾಶಕ ಅಥವಾ ಕಳೆನಾಶಕವಾಗಿ ಕಾಣುತ್ತಿದೆ. ಅಗ್ರೋಗೈಡ್ ಕೀಟನಾಶಕಗಳನ್ನು ಗೊಬ್ಬರವೆಂದು ವರ್ಗೀಕರಿಸುವುದಿಲ್ಲ.'
                  }
                },
                chemicalControls: []
              });
            }

            // Specialized Fertilizer Identification & Crop Application Advisory Pipeline
            const targetCropId = cropId || parsed.seedIdentification?.cropId || parsed.identification?.cropId || null;
            const hasFertPayload = Boolean(parsed.matchedFertilizerId || parsed.labelExtracted);
            if (detectedCat === 'FERTILIZER_PRODUCT' || (isFertilizerRequest && hasFertPayload && detectedCat !== 'PLANT' && detectedCat !== 'SEED')) {
              const fertilizerAnalysis = enrichFertilizerAnalysis(parsed, targetCropId, language);
              return res.json({
                success: true,
                isLiveAI: true,
                isMultiImage,
                imageCount: validatedImages.length,
                multiImageSynthesis: parsed.multiImageSynthesis || (isMultiImage ? {
                  perspectivesAnalyzed: validatedImages.map((img) => img.slot),
                  imageCount: validatedImages.length,
                  contradictionsFound: false,
                  synthesisNotes: {
                    en: `Packaging details synthesized across ${validatedImages.length} views (${validatedImages.map((img) => img.slot).join(', ')}).`,
                    kn: `${validatedImages.length} ಕೋನಗಳಿಂದ (${validatedImages.map((img) => img.slot).join(', ')}) ಪ್ಯಾಕೇಜಿಂಗ್ ವಿವರಗಳನ್ನು ಸಂಯೋಜಿಸಲಾಗಿದೆ.`
                  }
                } : null),
                provider: `Google Gemini Multimodal Vision (${successfulModel})`,
                category: 'FERTILIZER_PRODUCT',
                identifiedName: fertilizerAnalysis.identifiedName,
                confidence: fertilizerAnalysis.productIdentification.modelConfidence,
                language,
                timestamp: new Date().toISOString(),
                validation: {
                  status: 'VALID_AGRICULTURAL',
                  detectedCategory: 'FERTILIZER_PRODUCT',
                  confidence: fertilizerAnalysis.productIdentification.modelConfidence,
                  rejectionReason: null
                },
                fertilizerAnalysis,
                chemicalControls: [],
                databaseVerification: {
                  verified: fertilizerAnalysis.productIdentification.databaseMatched,
                  supervisedDemoMode: fertilizerAnalysis.supervisedDemoMode,
                  matchedFertilizerId: fertilizerAnalysis.productIdentification.fertilizerId,
                  safetyAdvisory: fertilizerAnalysis.whatIsItUsedFor.diseaseDisclaimer
                },
                calibrationNote: {
                  en: 'Packaging OCR and reference matching do NOT confirm product authenticity or replace Soil Health Card testing.',
                  kn: 'ಲೇಬಲ್ ಗುರುತಿಸುವಿಕೆ ಉತ್ಪನ್ನದ ಅಸಲಿತನವನ್ನು ದೃಢೀಕರಿಸುವುದಿಲ್ಲ ಮತ್ತು ಮಣ್ಣು ಪರೀಕ್ಷೆಗೆ ಬದಲಾಗುವುದಿಲ್ಲ.'
                }
              });
            }

            // Specialized Seed Identification & Visual Quality Pipeline (never routes seeds through plant leaf diagnosis!)
            const hasSeedPayload = Boolean(parsed.seedIdentification || parsed.visualQualityAssessment || parsed.overallVisualQuality);
            const isFoliarPlantDisease =
              detectedCat === 'PLANT' &&
              !hasSeedPayload &&
              parsed.diagnosis?.problemType &&
              parsed.diagnosis.problemType !== 'healthy';
            if (detectedCat === 'SEED' || (isSeedRequest && !isFoliarPlantDisease)) {
              const seedAnalysis = enrichSeedAnalysis(parsed, targetCropId, language, {
                seedIntendedUse,
                isUnclear: false
              });
              return res.json({
                success: true,
                isLiveAI: true,
                isMultiImage,
                imageCount: validatedImages.length,
                multiImageSynthesis: parsed.multiImageSynthesis || (isMultiImage ? {
                  perspectivesAnalyzed: validatedImages.map((img) => img.slot),
                  imageCount: validatedImages.length,
                  synthesisNotes: {
                    en: `Seed morphology and quality synthesized across ${validatedImages.length} views (${validatedImages.map((img) => img.slot).join(', ')}).`,
                    kn: `${validatedImages.length} ಬೀಜದ ಕೋನಗಳಿಂದ (${validatedImages.map((img) => img.slot).join(', ')}) ಗುಣಮಟ್ಟವನ್ನು ಸಂಯೋಜಿಸಲಾಗಿದೆ.`
                  }
                } : null),
                provider: `Google Gemini Multimodal Vision (${successfulModel})`,
                category: 'SEED',
                identifiedName: seedAnalysis.identifiedName,
                confidence: seedAnalysis.seedIdentification.modelConfidence,
                language,
                timestamp: new Date().toISOString(),
                validation: {
                  status: 'VALID_AGRICULTURAL',
                  detectedCategory: 'SEED',
                  confidence: seedAnalysis.seedIdentification.modelConfidence,
                  rejectionReason: null
                },
                seedAnalysis,
                chemicalControls: [],
                databaseVerification: {
                  verified: Boolean(seedAnalysis.seedIdentification.cropId),
                  supervisedDemoMode: seedAnalysis.supervisedDemoMode,
                  matchedCropId: seedAnalysis.seedIdentification.cropId,
                  safetyAdvisory: seedAnalysis.safetyAdvisory
                },
                calibrationNote: {
                  en: 'Model visual identification confidence is separate from seed quality and is NOT a statistical probability or laboratory certification.',
                  kn: 'ಮಾದರಿಯ ಗುರುತಿಸುವಿಕೆ ಖಚಿತತೆಯು ಬೀಜದ ಗುಣಮಟ್ಟಕ್ಕಿಂತ ಪ್ರತ್ಯೇಕವಾಗಿದೆ ಮತ್ತು ಪ್ರಯೋಗಾಲಯ ಪ್ರಮಾಣೀಕರಣವಲ್ಲ.'
                }
              });
            }

            // Cross-check & enrich diagnosis with verified database
            const targetPlantPart = plantPart || parsed.identification?.plantPart || 'leaf';
            const enrichment = crossCheckAndEnrichDiagnosis(parsed, targetCropId, targetPlantPart, language);

            return res.json({
              success: true,
              isLiveAI: true,
              isMultiImage,
              imageCount: validatedImages.length,
              // Multi-Image Synthesis details when multiple perspectives provided
              isMultiImage,
              imageCount: validatedImages.length,
              multiImageSynthesis: parsed.diagnosis?.multiImageSynthesis || (isMultiImage ? {
                perspectivesAnalyzed: validatedImages.map(img => img.slot),
                imageCount: validatedImages.length,
                synthesisNotes: {
                  en: `Physical evidence synthesized across ${validatedImages.length} photographic perspectives (${validatedImages.map(img => img.slot).join(', ')}). Corroborated observations across angles to eliminate false diagnoses.`,
                  kn: `${validatedImages.length} ವಿವಿಧ ಕೋನಗಳ (${validatedImages.map(img => img.slot).join(', ')}) ಛಾಯಾಚಿತ್ರಗಳಿಂದ ಲಕ್ಷಣಗಳನ್ನು ಸಂಯೋಜಿಸಲಾಗಿದೆ. ತಪ್ಪು ರೋಗ ನಿರ್ಣಯ ತಡೆಯಲು ಕೋನಗಳ ನಡುವೆ ಪರಿಶೀಲಿಸಲಾಗಿದೆ.`
                }
              } : null),
              provider: `Google Gemini Multimodal Vision (${successfulModel})`,
              category: detectedCat,
              identifiedName: parsed.identifiedName || parsed.diagnosis?.problemName || { en: 'Agricultural Subject', kn: 'ಕೃಷಿ ವಿಷಯ' },
              confidence: parsed.confidence || parsed.diagnosis?.confidence || 0.88,
              language,
              timestamp: new Date().toISOString(),
              validation: {
                status: 'VALID_AGRICULTURAL',
                detectedCategory: detectedCat,
                confidence: parsed.confidence || 0.88,
                rejectionReason: null
              },
              // 3 Distinct Audit Diagnostic Labels
              diagnosticLabel: enrichment.diagnosticLabel,
              statusKey: enrichment.statusKey,
              calibrationNote: enrichment.calibrationNote,
              // Upgraded Diagnostic Fields
              diagnosis: {
                problemName: parsed.diagnosis?.problemName || parsed.identifiedName || { en: 'Crop Issue', kn: 'ಬೆಳೆ ಸಮಸ್ಯೆ' },
                scientificName: parsed.diagnosis?.scientificName || parsed.identification?.scientificName || '',
                problemType: parsed.diagnosis?.problemType || 'insect_pest',
                confidence: parsed.diagnosis?.confidence || parsed.confidence || 0.88,
                severity: parsed.diagnosis?.severity || 'Medium',
                affectedPlantParts: parsed.diagnosis?.affectedPlantParts || [targetPlantPart],
                visibleSymptoms: parsed.diagnosis?.visibleSymptoms || parsed.analysis?.plantHealth?.symptoms || [],
                diagnosticEvidence: parsed.diagnosis?.diagnosticEvidence || { en: 'Visual symptom pattern matches field diagnosis.', kn: 'ದೃಶ್ಯ ಲಕ್ಷಣಗಳು ಕ್ಷೇತ್ರದ ರೋಗ ಲಕ್ಷಣಗಳೊಂದಿಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತವೆ.' },
                favourableConditions: parsed.diagnosis?.favourableConditions || null,
                differentialDiagnoses: parsed.diagnosis?.differentialDiagnoses || []
              },
              // Database Cross-Checking & Safety Verification
              databaseVerification: {
                verified: enrichment.databaseVerified,
                supervisedDemoMode: enrichment.supervisedDemoMode,
                label: enrichment.diagnosticLabel.en,
                status: enrichment.statusKey,
                matchedRecordId: enrichment.matchedRecordId,
                matchedCropId: enrichment.matchedCropId,
                matchedCropName: enrichment.matchedCropName,
                cropDiseaseLink: enrichment.matchedRecordId
                  ? `/crop-diseases?crop=${enrichment.matchedCropId || ''}&q=${encodeURIComponent(enrichment.matchedRecordId)}`
                  : null,
                isLowConfidence: enrichment.isLowConfidence,
                sourceReferences: enrichment.sourceReferences,
                safetyAdvisory: enrichment.safetyAdvisory
              },
              // Actionable Management Tier
              management: enrichment.management,
              // Verified Chemical Controls (empty if low confidence, unverified, or healthy!)
              chemicalControls: enrichment.chemicalControls,
              // Backward compatibility structures for existing UI / tests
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
        console.warn('[Scanner] Gemini Vision call encountered issue:', maskSecret(geminiError.message));
        lastProviderError = {
          httpStatus: 503,
          errorType: 'PROVIDER_OVERLOAD',
          durationMs: Date.now() - reqStartedAt
        };
      }
    }

    // 6. Specific, Prompt Infrastructure / Provider Error Notice
    const errMeta = PROVIDER_ERROR_MESSAGES[lastProviderError.errorType] || PROVIDER_ERROR_MESSAGES.PROVIDER_OVERLOAD;
    const totalMs = Date.now() - reqStartedAt;
    console.warn(`[Scanner] Returning HTTP ${lastProviderError.httpStatus} (${lastProviderError.errorType}) for category=${category} in ${totalMs}ms`);
    return res.status(lastProviderError.httpStatus).json({
      success: false,
      isLiveAI: false,
      isInfrastructureFailure: true,
      errorType: lastProviderError.errorType,
      providerStatus: lastProviderError.providerStatus || null,
      provider: 'AgroGuide Vision Gateway',
      category: 'INFRASTRUCTURE_FAILURE',
      statusKey: 'INFRASTRUCTURE_FAILURE',
      timestamp: new Date().toISOString(),
      timings: {
        totalMs,
        visionMs: lastProviderError.durationMs || 0
      },
      validation: {
        status: 'INFRASTRUCTURE_FAILURE',
        detectedCategory: 'UNCERTAIN',
        confidence: 0,
        rejectionReason: errMeta
      },
      diagnosticLabel: {
        statusKey: 'INFRASTRUCTURE_FAILURE',
        en: 'AI Vision Unavailable',
        kn: 'AI ದೃಷ್ಟಿ ಸೇವೆ ಲಭ್ಯವಿಲ್ಲ'
      },
      chemicalControls: [],
      message: errMeta
    });
  } catch (error) {
    console.error('[Scanner 2.5] Critical Server error:', maskSecret(error.message));
    res.status(500).json({
      success: false,
      errorType: 'SERVER_ERROR',
      message: 'Failed to process image scan request. Please try again.'
    });
  }
});

/**
 * POST /api/scanner/seed-manual
 * Manual Seed & Pest Guidance endpoint (works without camera or AI vision service)
 */
router.post('/seed-manual', (req, res) => {
  try {
    const {
      seedCropId = 'not_sure',
      seedIntendedUse = 'not_sure',
      observations = {},
      notes = '',
      language = 'en'
    } = req.body || {};

    const seedAnalysis = buildManualSeedAnalysis({
      seedCropId,
      seedIntendedUse,
      observations,
      notes,
      language
    });

    return res.json({
      success: true,
      isLiveAI: false,
      isManualMode: true,
      provider: 'AgroGuide Verified Reference & Manual Seed Check',
      category: 'SEED',
      identifiedName: seedAnalysis.identifiedName,
      confidence: seedAnalysis.seedIdentification.modelConfidence,
      language,
      timestamp: new Date().toISOString(),
      validation: {
        status: 'VALID_AGRICULTURAL',
        detectedCategory: 'SEED',
        confidence: seedAnalysis.seedIdentification.modelConfidence,
        rejectionReason: null
      },
      seedAnalysis,
      chemicalControls: [],
      databaseVerification: {
        verified: Boolean(seedAnalysis.seedIdentification.cropId),
        supervisedDemoMode: seedAnalysis.supervisedDemoMode,
        matchedCropId: seedAnalysis.seedIdentification.cropId,
        safetyAdvisory: seedAnalysis.safetyAdvisory
      }
    });
  } catch (err) {
    console.error('Manual seed check error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to process manual seed check: ' + err.message
    });
  }
});

module.exports = router;
