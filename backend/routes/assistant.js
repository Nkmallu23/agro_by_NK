const express = require('express');
const router = express.Router();
const diseases = require('../data/diseases');
const crops = require('../data/crops');
const organicData = require('../data/organic');
const pesticides = require('../data/pesticides');
const { searchForAssistant } = require('../services/agriculturalKnowledgeService');
const { searchFertilizersForAssistant } = require('../services/fertilizerAnalysisService');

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
          // ignore error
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
 * Mask API key for logs
 */
function maskSecret(text) {
  if (!text) return '';
  return text.replace(/(AIza[0-9A-Za-z-_]{35}|AQ\.[0-9A-Za-z-_]{40,})/g, (m) => `${m.substring(0, 5)}...${m.substring(m.length - 4)}`);
}

/**
 * Clean & extract JSON from Gemini text response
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
        console.warn('[Assistant] Failed to parse extracted JSON block:', err2.message);
      }
    }
    return null;
  }
}

/**
 * Intelligent Local Agricultural Fallback Advisory Engine
 * Responds to farmer inquiries in Kannada and English using AgroGuide's verified agricultural database.
 */
function generateLocalAssistantReply(query, language = 'kn', cropContext = '') {
  const isKn = language === 'kn';
  const q = (query || '').toLowerCase();

  // 1. Rice / Paddy & Blast / Stem Borer
  if (q.includes('blast') || q.includes('ಬೆಂಕಿ') || q.includes('paddy') || q.includes('rice') || q.includes('ಭತ್ತ') || q.includes('stem borer') || q.includes('ಕಾಂಡ ಕೊರಕ')) {
    if (isKn) {
      return {
        reply: `### ಭತ್ತದ ಬೆಳೆ ರಕ್ಷಣೆ ಹಾಗೂ ನಿರ್ವಹಣಾ ಮಾರ್ಗದರ್ಶಿ

ಭತ್ತದ ಬೆಳೆಯ ಮುಖ್ಯ ರೋಗವಾದ **ಬೆಂಕಿ ರೋಗ (ಬ್ಲಾಸ್ಟ್)** ಮತ್ತು ಕೀಟವಾದ **ಕಾಂಡ ಕೊರಕ** ನಿಯಂತ್ರಣಕ್ಕೆ ಕೆಳಗಿನ ವೈಜ್ಞಾನಿಕ ಕ್ರಮಗಳನ್ನು ಅನುಸರಿಸಿ:

#### 1. ರೋಗ ಮತ್ತು ಕೀಟದ ಲಕ್ಷಣಗಳು:
- **ಎಲೆ ಬೆಂಕಿ ರೋಗ:** ಎಲೆಗಳ ಮೇಲೆ ಕಣ್ಣಿನಾಕಾರದ ಅಥವಾ ವಜ್ರಾಕಾರದ ಕಂದು ಅಂಚಿನ ಬೂದು ಚುಕ್ಕೆಗಳು ಕಾಣಿಸಿಕೊಳ್ಳುತ್ತವೆ.
- **ಕುತ್ತಿಗೆ ಬೆಂಕಿ ರೋಗ:** ತೆನೆಯ ಕುತ್ತಿಗೆ ಭಾಗ ಕಪ್ಪಾಗಿ ಕೊಳೆತು ಕಾಳುಗಳು ಜೊಳ್ಳಾಗುತ್ತವೆ.
- **ಕಾಂಡ ಕೊರಕ:** ಸುಳಿ ಒಣಗುವುದು (Dead heart) ಮತ್ತು ಹೂವಾಡುವಾಗ ಬಿಳಿ ತೆನೆ (White earhead) ಕಾಣಿಸಿಕೊಳ್ಳುವುದು.

#### 2. ತಕ್ಷಣದ ಹತೋಟಿ ಕ್ರಮಗಳು:
- **ಯೂರಿಯಾ ನಿಯಂತ್ರಣ:** ಸಾರಜನಕಯುಕ್ತ (ಯೂರಿಯಾ) ರಸಗೊಬ್ಬರದ ಅತಿಯಾದ ಬಳಕೆಯನ್ನು ತಕ್ಷಣ ನಿಲ್ಲಿಸಿ. ಇದು ರೋಗ ಹರಡುವಿಕೆಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.
- **ಜೈವಿಕ ಸಿಂಪಡಣೆ:** ಸೂಡೋಮೊನಾಸ್ ಫ್ಲೋರೆಸೆನ್ಸ್ (Pseudomonas fluorescens) 5 ಗ್ರಾಂ ಅಥವಾ 2 ಮಿ.ಲೀ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ ಬೆರೆಸಿ ಎಲೆಗಳ ಎರಡೂ ಬದಿಗೆ ಸಿಂಪಡಿಸಿ.
- **ರಾಸಾಯನಿಕ ತುರ್ತು ಚಿಕಿತ್ಸೆ (ತೀವ್ರ ಬಾಧೆಯಿದ್ದಲ್ಲಿ ಮಾತ್ರ):** ಟ್ರೈಸೈಕ್ಲೋಜೋಲ್ 75% ಡಬ್ಲ್ಯು.ಪಿ 0.6 ಗ್ರಾಂ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ. ಕಾಂಡ ಕೊರಕಕ್ಕೆ ಕ್ಲೋರಾಂಟ್ರಾನಿಲಿಪ್ರೋಲ್ 0.3 ಮಿ.ಲೀ/ಲೀ ನೀರಿಗೆ ಬೆರೆಸಿ.

#### 3. ಸಾವಯವ ಉಪಶಮನ:
- 5% ಬೇವಿನ ಬೀಜದ ಕಷಾಯ (NSKE) ಅಥವಾ ಬೇವಿನ ಎಣ್ಣೆ 3-5 ಮಿ.ಲೀ/ಲೀಟರ್ ನೀರಿಗೆ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.
- ಹೊಲದಲ್ಲಿ ಬಸಿಗಾಲುವೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ, ನಿಂತ ನೀರನ್ನು 2-3 ದಿನ ಹೊರಹಾಕಿ ಮತ್ತೆ ಹಾಯಿಸಿ.`,
        summary: 'ಭತ್ತದ ಬೆಂಕಿ ರೋಗಕ್ಕೆ ಯೂರಿಯಾ ಕಡಿಮೆ ಮಾಡಿ, ಸೂಡೋಮೊನಾಸ್ ಅಥವಾ ಟ್ರೈಸೈಕ್ಲೋಜೋಲ್ (0.6 ಗ್ರಾಂ/ಲೀ) ಸಿಂಪಡಿಸಿ. ಸಾವಯವವಾಗಿ ಬೇವಿನ ಕಷಾಯ ಬಳಸಿ.',
        verifiedFacts: [
          'ಭತ್ತದ ಬೆಂಕಿ ರೋಗಕ್ಕೆ ಮ್ಯಾಗ್ನಪೋರ್ತೆ ಒರೈಜೆ (Magnaporthe oryzae) ಶಿಲೀಂಧ್ರ ಕಾರಣ.',
          'ಅತಿಯಾದ ಸಾರಜನಕ (ಯೂರಿಯಾ) ಬಳಕೆಯು ರೋಗದ ತೀವ್ರತೆಯನ್ನು ಗಣನೀಯವಾಗಿ ಹೆಚ್ಚಿಸುತ್ತದೆ.',
          'ಶೇ.85 ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಸಾಪೇಕ್ಷ ಆರ್ದ್ರತೆ ಮತ್ತು ಮೋಡ ಕವಿದ ವಾತಾವರಣ ರೋಗ ಹರಡುವಿಕೆಗೆ ಅನುಕೂಲಕರ.'
        ],
        suggestions: [
          'ಹೊಲದಲ್ಲಿ ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿಕೊಳ್ಳಿ, ಮಳೆ ನಿಂತ ನಂತರ ಸಿಂಪಡಣೆ ಕೈಗೊಳ್ಳಿ.',
          'ಬೆಳಿಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ತಂಪಾದ ವೇಳೆಯಲ್ಲಿ ಸಿಂಪಡಿಸುವುದು ಉತ್ತಮ ಫಲಿತಾಂಶ ನೀಡುತ್ತದೆ.',
          'ರೋಗ ನಿರೋಧಕ ತಳಿಗಳಾದ ಐಆರ್-64, ಎಂಟಿಯು-1010 ಅಥವಾ ಕೆಆರ್‌ಹೆಚ್-2 ಬಳಸಿ.'
        ],
        suggestedFollowUps: [
          'ಬೇವಿನ ಬೀಜದ ಕಷಾಯ (NSKE) ತಯಾರಿಸುವುದು ಹೇಗೆ?',
          'ಭತ್ತಕ್ಕೆ ಶಿಫಾರಸು ಮಾಡಿದ ರಸಗೊಬ್ಬರದ ಪ್ರಮಾಣ ಎಷ್ಟು?',
          'ಕುತ್ತಿಗೆ ಬೆಂಕಿ ರೋಗ ಬಂದಾಗ ಯಾವ ಮುನ್ನೆಚ್ಚರಿಕೆ ವಹಿಸಬೇಕು?'
        ]
      };
    } else {
      return {
        reply: `### Rice (Paddy) Crop Protection & Management Guide

For managing major paddy issues such as **Rice Blast (Magnaporthe oryzae)** and **Stem Borer**, adopt the following integrated pest & disease management protocol:

#### 1. Symptoms & Identification:
- **Leaf Blast:** Spindle-shaped lesions with gray/whitish centers and brown margins on leaves.
- **Neck Blast:** Blackened, rotting panicle neck causing chaffy, empty grains.
- **Stem Borer:** Dead hearts at tillering stage and empty white earheads at grain filling stage.

#### 2. Immediate Actionable Steps:
- **Halt Excessive Urea:** Immediately suspend top-dressing of nitrogen/urea. High vegetative nitrogen drastically thins cell walls, accelerating fungal invasion.
- **Biological Spray:** Apply foliar spray of *Pseudomonas fluorescens* @ 5 g/L or 2 ml/L of water, ensuring thorough coverage on lower and upper foliage.
- **Chemical Control (Threshold > 5% lesions):** Spray Tricyclazole 75% WP @ 0.6 g/L or Azoxystrobin @ 1 ml/L. For stem borer, apply Chlorantraniliprole 18.5 SC @ 0.3 ml/L.

#### 3. Organic & Cultural Remedies:
- Spray 5% Neem Seed Kernel Extract (NSKE) or cold-pressed Neem Oil @ 3–5 ml/L with mild surfactant.
- Drain standing water from the field for 48 hours to aerate soil and break fungal spore humidity cycles.`,
        summary: 'Control rice blast by reducing excess nitrogen, spraying Tricyclazole @ 0.6 g/L or biological Pseudomonas, and draining excess field moisture.',
        verifiedFacts: [
          'Rice blast is caused by the fungus Magnaporthe oryzae.',
          'Excessive chemical nitrogen fertilizer accelerates susceptibility to blast by producing tender foliage.',
          'Silicon nutrition significantly strengthens plant epidermal cell walls against fungal hyphae penetration.'
        ],
        suggestions: [
          'Spray early in the morning after dew evaporates or in late afternoon.',
          'Ensure 24 hours of rain-free window before applying foliar fungicides.',
          'Maintain 20cm × 15cm hill spacing for proper aeration.'
        ],
        suggestedFollowUps: [
          'How do I prepare 5% Neem Seed Kernel Extract (NSKE)?',
          'What is the balanced NPK fertilizer schedule for paddy?',
          'How to identify neck blast before panicle emergence?'
        ]
      };
    }
  }

  // 2. Organic Farming / Jeevamrutha / Vermicompost / Neem
  if (q.includes('jeevamrutha') || q.includes('ಜೀವಾಮೃತ') || q.includes('vermicompost') || q.includes('ಎರೆಹುಳು') || q.includes('organic') || q.includes('ಸಾವಯವ') || q.includes('neem') || q.includes('ಬೇವು')) {
    if (isKn) {
      return {
        reply: `### ನೈಸರ್ಗಿಕ ಹಾಗೂ ಸಾವಯವ ಕೃಷಿ ಸೂತ್ರಗಳು (ಜೀವಾಮೃತ & ಬೇವಿನ ಕಷಾಯ)

ಸುಸ್ಥಿರ ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಮತ್ತು ಕೀಟ ನಿರ್ವಹಣೆಗೆ ಈ ಕೆಳಗಿನ ನೈಸರ್ಗಿಕ ವಿಧಾನಗಳನ್ನು ಅನುಸರಿಸಿ:

#### 1. ಜೀವಾಮೃತ ತಯಾರಿಸುವ ವಿಧಾನ (200 ಲೀಟರ್ ದ್ರಾವಣ - 1 ಎಕರೆಗೆ):
- **ಅಗತ್ಯ ಸಾಮಗ್ರಿಗಳು:** 10 ಕೆಜಿ ದೇಸಿ ಹಸುವಿನ ತಾಜಾ ಸಗಣಿ, 5-10 ಲೀಟರ್ ದೇಸಿ ಹಸುವಿನ ಗಂಜಲ, 2 ಕೆಜಿ ಬೆಲ್ಲ, 2 ಕೆಜಿ ದ್ವಿದಳ ಧಾನ್ಯದ ಹಿಟ್ಟು (ಕಡಲೆ/ಹುರುಳಿ), 1 ಹಿಡಿ ಬದುವಿನ ಫಲವತ್ತಾದ ಮಣ್ಣು, 200 ಲೀಟರ್ ನೀರು.
- **ತಯಾರಿಕೆ:** ಪ್ಲಾಸ್ಟಿಕ್ ಡ್ರಮ್ಮಿನಲ್ಲಿ 200 ಲೀಟರ್ ನೀರು ತುಂಬಿ ಎಲ್ಲಾ ಸಾಮಗ್ರಿಗಳನ್ನು ಹಾಕಿ ಮರದ ಕೋಲಿನಿಂದ ಗಡಿಯಾರದ ದಿಕ್ಕಿನಲ್ಲಿ ಕಲಸಿ. ನೆರಳಿನಲ್ಲಿ ಗೋಣಿಚೀಲದಿಂದ ಮುಚ್ಚಿಡಿ. ದಿನಕ್ಕೆ 2 ಬಾರಿ ಕಲಸಿ.
- **ಬಳಕೆ:** 48 ರಿಂದ 72 ಗಂಟೆಗಳಲ್ಲಿ ಜೀವಾಮೃತ ಸಿದ್ಧವಾಗುತ್ತದೆ. 7 ದಿನಗಳ ಒಳಗೆ ಹಾಯು ನೀರಿನೊಂದಿಗೆ ಅಥವಾ ಎಕರೆಗೆ ಶೇ. 10 ರ ದ್ರಾವಣ ಸಿಂಪಡಿಸಿ.

#### 2. ಬೇವಿನ ಬೀಜದ ಕಷಾಯ (NSKE 5%):
- 50 ಗ್ರಾಂ ಚೆನ್ನಾಗಿ ಒಣಗಿದ ಬೇವಿನ ಬೀಜವನ್ನು ಕುಟ್ಟಿ ಪುಡಿ ಮಾಡಿ, 1 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ರಾತ್ರಿ ನೆನೆಸಿ.
- ಬೆಳಿಗ್ಗೆ ಬಟ್ಟೆಯಲ್ಲಿ ಸೋಸಿ, 1 ಮಿ.ಲೀ ಸಾಬೂನಿನ ದ್ರಾವಣ ಬೆರೆಸಿ ಬೆಳೆಗಳ ಮೇಲೆ ಸಿಂಪಡಿಸಿ.
- ಇದು ಕಾಯಿಕೊರಕ, ರಸಹೀರುವ ಕೀಟಗಳು ಮತ್ತು ಎಲೆ ತಿನ್ನುವ ಹುಳುಗಳನ್ನು ಹತೋಟಿಯಲ್ಲಿಡುತ್ತದೆ.`,
        summary: 'ಜೀವಾಮೃತವನ್ನು 10 ಕೆಜಿ ಸಗಣಿ, 10 ಲೀ ಗಂಜಲ, 2 ಕೆಜಿ ಬೆಲ್ಲ, 2 ಕೆಜಿ ದ್ವಿದಳ ಧಾನ್ಯದ ಹಿಟ್ಟಿನಿಂದ 48-72 ಗಂಟೆಗಳಲ್ಲಿ ತಯಾರಿಸಿ ಮಣ್ಣಿಗೆ ಅಥವಾ ಸಿಂಪಡಣೆಗೆ ಬಳಸಿ.',
        verifiedFacts: [
          'ಜೀವಾಮೃತವು ರಸಗೊಬ್ಬರವಲ್ಲ, ಇದು ಮಣ್ಣಿನಲ್ಲಿ ಉಪಯುಕ್ತ ಸೂಕ್ಷ್ಮಜೀವಿಗಳನ್ನು ಕೋಟಿಗಟ್ಟಲೆ ವೃದ್ಧಿಸುವ ಜೈವಿಕ ಪ್ರವರ್ಧಕ (Microbial inoculant).',
          'ಬೇವಿನ ಬೀಜದಲ್ಲಿರುವ ಅಜಾಡಿರಾಕ್ಟಿನ್ (Azadirachtin) ಅಂಶವು ಕೀಟಗಳ ಆಹಾರ ಸೇವನೆ ಮತ್ತು ಸಂತಾನೋತ್ಪತ್ತಿಯನ್ನು ತಡೆಯುತ್ತದೆ.',
          'ಎರೆಹುಳು ಗೊಬ್ಬರವು ಸಾಂಪ್ರದಾಯಿಕ ಗೊಬ್ಬರಕ್ಕಿಂತ 5 ಪಟ್ಟು ಹೆಚ್ಚು ಸಾರಜನಕ ಮತ್ತು 8 ಪಟ್ಟು ಹೆಚ್ಚು ರಂಜಕವನ್ನು ಒದಗಿಸುತ್ತದೆ.'
        ],
        suggestions: [
          'ಜೀವಾಮೃತವನ್ನು 10 ರಿಂದ 12 ದಿನಗಳಿಗಿಂತ ಹೆಚ್ಚು ಸಂಗ್ರಹಿಸಿಡಬೇಡಿ, ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ಕ್ಷೀಣಿಸುತ್ತವೆ.',
          'ಬೇವಿನ ಕಷಾಯ ಸಿಂಪಡಿಸುವಾಗ ಮೃದು ಸಾಬೂನು ಅಥವಾ ಸರ್ಫ್ ಬೆರೆಸಿದರೆ ಎಲೆಗಳಿಗೆ ಅಂಟಿಕೊಳ್ಳುತ್ತದೆ.'
        ],
        suggestedFollowUps: [
          'ಬೀಜಾಮೃತ ತಯಾರಿಸಿ ಬೀಜೋಪಚಾರ ಮಾಡುವುದು ಹೇಗೆ?',
          'ದಶಪರ್ಣಿ ಕಷಾಯ ಮಾಡುವ ವಿಧಾನ ತಿಳಿಸಿ.',
          'ಎರೆಹುಳು ಗೊಬ್ಬರ ತಯಾರಿಸಲು ಎಷ್ಟು ಸಮಯ ಬೇಕು?'
        ]
      };
    } else {
      return {
        reply: `### Organic & Natural Farming Protocol (Jeevamrutha & Neem Extract)

For restoring soil microbial ecology and managing insect pests organically, follow this validated protocol:

#### 1. Jeevamrutha Preparation (200 Liters - for 1 Acre):
- **Ingredients:** 10 kg fresh desi cow dung, 5–10 liters desi cow urine, 2 kg jaggery (unrefined), 2 kg pulse flour (gram or pigeon pea flour), 1 handful of undisturbed virgin soil from farm bund, 200 liters of chlorine-free water.
- **Process:** Mix all ingredients in a 200-liter plastic drum. Stir clockwise with a wooden stick for 2–3 minutes twice a day. Keep in shade covered with a moist burlap sack.
- **Application:** Ferments within 48 to 72 hours. Apply through irrigation water (flooding/drip) or dilute 1:10 with water for foliar spraying within 7 days.

#### 2. Neem Seed Kernel Extract (NSKE 5%):
- Crush 50 g dry neem seed kernels per liter of water. Soak overnight.
- Filter through muslin cloth, add 1 ml mild liquid soap as sticking agent, and spray immediately on crop foliage.
- Effectively deters caterpillars, aphids, leafhoppers, and early borers.`,
        summary: 'Prepare Jeevamrutha using 10kg cow dung, 10L cow urine, 2kg jaggery, 2kg pulse flour fermented for 48-72 hours to boost soil microflora.',
        verifiedFacts: [
          'Jeevamrutha functions as a biological inoculant to multiply billions of native beneficial soil microbes.',
          'Azadirachtin in neem operates as an anti-feedant, repellent, and insect growth regulator (IGR).',
          'Organic mulching reduces irrigation requirements by up to 35% through reduced evaporative loss.'
        ],
        suggestions: [
          'Use Jeevamrutha within 7 days of fermentation for peak microbial vitality.',
          'Always keep compost pits and microbial fermenters under shaded cover.'
        ],
        suggestedFollowUps: [
          'How do I prepare Beejamrutha for seed treatment?',
          'What is Dashaparni Kashaya and how is it used?',
          'How much vermicompost is recommended per acre?'
        ]
      };
    }
  }

  // 3. Tomato / Chilli & Leaf Curl / Blight / Fruit Borer
  if (q.includes('tomato') || q.includes('ಟೊಮೇಟೊ') || q.includes('chilli') || q.includes('ಮೆಣಸಿನಕಾಯಿ') || q.includes('curl') || q.includes('ಮುದುರು') || q.includes('fruit borer') || q.includes('ಕಾಯಿ ಕೊರಕ')) {
    if (isKn) {
      return {
        reply: `### ಟೊಮೇಟೊ ಮತ್ತು ಮೆಣಸಿನಕಾಯಿ ಬೆಳೆ ರಕ್ಷಣಾ ಮಾರ್ಗದರ್ಶಿ

ಟೊಮೇಟೊ ಮತ್ತು ಮೆಣಸಿನಕಾಯಿಯಲ್ಲಿ ಪ್ರಮುಖವಾಗಿ ಕಂಡುಬರುವ **ಎಲೆ ಮುದುರು ರೋಗ (Leaf Curl)** ಮತ್ತು **ಕಾಯಿ ಕೊರಕ** ನಿರ್ವಹಣೆಗೆ ಸಮಗ್ರ ಕ್ರಮಗಳು:

#### 1. ಎಲೆ ಮುದುರು ವೈರಸ್ ರೋಗ (Leaf Curl Virus):
- **ಕಾರಣ:** ಇದು ವೈರಸ್‌ನಿಂದ ಬರುವ ರೋಗವಾಗಿದ್ದು, **ಬಿಳಿ ನೊಣ (Whitefly)** ಮತ್ತು **ಥ್ರಿಪ್ಸ್ (Thrips)** ಕೀಟಗಳ ಮೂಲಕ ಆರೋಗ್ಯವಂತ ಗಿಡಗಳಿಗೆ ಹರಡುತ್ತದೆ.
- **ಲಕ್ಷಣಗಳು:** ಎಲೆಗಳು ಮೇಲ್ಮುಖವಾಗಿ ಅಥವಾ ಕೆಳಮುಖವಾಗಿ ಮುದುರಿಕೊಳ್ಳುತ್ತವೆ, ಗಿಡದ ಬೆಳವಣಿಗೆ ಕುಂಠಿತವಾಗುತ್ತದೆ.
- **ನಿರ್ವಹಣೆ:** ರೋಗ ಬಾಧಿತ ಮೊದಲ ಗಿಡಗಳನ್ನು ತಕ್ಷಣ ಕಿತ್ತು ನಾಶಪಡಿಸಿ.
- **ವಾಹಕ ಕೀಟಗಳ ನಿಯಂತ್ರಣ:**
  - ಎಕರೆಗೆ 10-15 ಹಳದಿ ಮತ್ತು ನೀಲಿ ಅಂಟು ಬಲೆಗಳನ್ನು (Sticky traps) ಅಳವಡಿಸಿ.
  - ಬಿಳಿನೊಣ ನಿಯಂತ್ರಣಕ್ಕೆ ಅಸಿಟಾಮಿಪ್ರಿಡ್ 20% ಎಸ್.ಪಿ (0.3 ಗ್ರಾಂ/ಲೀ) ಅಥವಾ ಇಮಿಡಾಕ್ಲೋಪ್ರಿಡ್ 17.8% ಎಸ್.ಎಲ್ (0.5 ಮಿ.ಲೀ/ಲೀ) ಸಿಂಪಡಿಸಿ.
  - ಜೈವಿಕವಾಗಿ ವರ್ಟಿಸಿಲಿಯಂ ಲೆಕಾನಿ (Verticillium lecanii) 5 ಗ್ರಾಂ/ಲೀಟರ್ ಸಿಂಪಡಿಸಿ.

#### 2. ಕಾಯಿ ಕೊರಕ ಹುಳು (Fruit Borer):
- ಹೂವಾಡುವ ಹಂತದಲ್ಲಿ ಎಕರೆಗೆ 4-5 ಹೆಲಿಕೋವರ್ಪ ಲಿಂಗಾಕರ್ಷಕ ಬಲೆಗಳನ್ನು (Pheromone traps) ಇರಿಸಿ.
- ಎಕರೆಗೆ 50,000 ಟ್ರೈಕೋಡರ್ಮಾ ಅಥವಾ ಟ್ರೈಕೋಗ್ರಾಮ ಪರಾವಲಂಬಿ ಕೀಟಗಳನ್ನು ಬಿಡಿ.
- ಸಾವಯವ ನಿಯಂತ್ರಣಕ್ಕೆ ಬ್ಯಾಸಿಲಸ್ ತುರಿಂಜಿಯೆನ್ಸಿಸ್ (Bt) 2 ಗ್ರಾಂ/ಲೀಟರ್ ಸಿಂಪಡಿಸಿ.`,
        summary: 'ಎಲೆ ಮುದುರು ರೋಗವು ಬಿಳಿನೊಣ/ಥ್ರಿಪ್ಸ್‌ನಿಂದ ಹರಡುತ್ತದೆ. ಹಳದಿ ಅಂಟು ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ, ಬಿಳಿನೊಣಕ್ಕೆ ಅಸಿಟಾಮಿಪ್ರಿಡ್ ಅಥವಾ ವರ್ಟಿಸಿಲಿಯಂ ಸಿಂಪಡಿಸಿ.',
        verifiedFacts: [
          'ಎಲೆ ಮುದುರು ರೋಗಕ್ಕೆ ವೈರಸ್ ಕಾರಣ; ವೈರಸ್‌ಗೆ ನೇರ ಔಷಧವಿಲ್ಲ, ವಾಹಕ ಕೀಟಗಳಾದ ಬಿಳಿನೊಣ ಮತ್ತು ಥ್ರಿಪ್ಸ್ ಹತೋಟಿ ಕಡ್ಡಾಯ.',
          'ಹಳದಿ ಬಣ್ಣವು ಬಿಳಿ ನೊಣಗಳನ್ನು ಮತ್ತು ನೀಲಿ ಬಣ್ಣವು ಥ್ರಿಪ್ಸ್ ಕೀಟಗಳನ್ನು ಬಲವಾಗಿ ಆಕರ್ಷಿಸುತ್ತದೆ.',
          'ರೋಗಗ್ರಸ್ತ ಗಿಡಗಳನ್ನು ಆರಂಭದಲ್ಲೇ ಕಿತ್ತುಹಾಕುವುದರಿಂದ ಶೇ.60 ರಷ್ಟು ರೋಗ ಹರಡುವಿಕೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ.'
        ],
        suggestions: [
          'ಹೊಲದ ಸುತ್ತಲೂ 2-3 ಸಾಲು ಮುಸುಕಿನ ಜೋಳ ಅಥವಾ ಜೋಳವನ್ನು ಬೆಳೆಯಿರಿ (ರಕ್ಷಣಾ ಬೆಳೆ/Border crop).',
          'ಕೀಟನಾಶಕ ಸಿಂಪಡಿಸುವಾಗ ಎಲೆಗಳ ಅಡಿಭಾಗ ಸಂಪೂರ್ಣ ಒದ್ದೆಯಾಗುವಂತೆ ಸಿಂಪಡಿಸಿ.'
        ],
        suggestedFollowUps: [
          'ಟೊಮೇಟೊ ಕರಕಲು (Blight) ರೋಗಕ್ಕೆ ಯಾವ ಶಿಲೀಂಧ್ರನಾಶಕ ಬಳಸಬೇಕು?',
          'ಹಳದಿ ಅಂಟು ಬಲೆಗಳನ್ನು ಮನೆಯಲ್ಲೇ ತಯಾರಿಸುವುದು ಹೇಗೆ?',
          'ಮೆಣಸಿನಕಾಯಿಯಲ್ಲಿ ಮುಟುರು ರೋಗಕ್ಕೆ ಜೈವಿಕ ಪರಿಹಾರವೇನು?'
        ]
      };
    } else {
      return {
        reply: `### Tomato & Chilli Crop Protection Protocol

For controlling **Leaf Curl Virus** and **Fruit Borer (Helicoverpa armigera)** in Solanaceous crops, follow these recommendations:

#### 1. Leaf Curl Disease Management:
- **Vector Relationship:** Leaf curl is caused by Geminiviruses transmitted primarily by **Whiteflies (*Bemisia tabaci*)** and **Thrips**. There is no direct viricide; vector control is essential.
- **Physical Control:** Install 12–15 yellow sticky traps (for whiteflies) and blue sticky traps (for thrips) per acre at crop canopy height.
- **Vector Management:** Spray Acetamiprid 20% SP @ 0.3 g/L or Imidacloprid 17.8% SL @ 0.5 ml/L. For biological vector suppression, spray *Verticillium lecanii* @ 5 g/L with high humidity.
- **Sanitation:** Immediately rogue out and burn initial infected stunted plants.

#### 2. Fruit Borer Control:
- Install 5 pheromone traps per acre for early pest monitoring.
- Release egg parasitoid *Trichogramma pretiosum* @ 50,000 wasps/acre at flowering onset.
- Apply biological *Bacillus thuringiensis* (Bt) @ 2 g/L or Spinosad 45 SC @ 0.3 ml/L during evening hours.`,
        summary: 'Leaf curl is viral and transmitted by whiteflies/thrips. Install yellow sticky traps and manage vectors with Acetamiprid @ 0.3g/L or Verticillium bio-pesticide.',
        verifiedFacts: [
          'Tomato leaf curl virus has no chemical cure; control requires suppressing vector insects (whiteflies and thrips).',
          'Yellow sticky traps attract whiteflies, aphids, and fungus gnats, serving both as monitoring and physical capture tools.',
          'Growing border crops like maize or sorghum reduces whitefly immigration into tomato fields by 40–50%.'
        ],
        suggestions: [
          'Surround fields with 3 rows of maize or sorghum as a physical barrier against wind-blown whiteflies.',
          'Always spray underside of leaves where whitefly nymphs reside.'
        ],
        suggestedFollowUps: [
          'How to treat early and late blight in tomatoes?',
          'What is the recommended fertigation schedule for drip-irrigated tomatoes?',
          'How to identify thrips vs mites damage on chilli leaves?'
        ]
      };
    }
  }

  // 4. Fertilizer / Soil Health / General Crop Care
  if (isKn) {
    return {
      reply: `### ಸಮಗ್ರ ಬೆಳೆ ಪೋಷಣೆ ಹಾಗೂ ಕೃಷಿ ಸಲಹೆ

ನಿಮ್ಮ ಕೃಷಿ ಪ್ರಶ್ನೆಗೆ ಸಂಬಂಧಿಸಿದಂತೆ ವೈಜ್ಞಾನಿಕ ಕೃಷಿ ಸಂಶೋಧನೆ ಮತ್ತು ಕೃಷಿ ಇಲಾಖೆಯ ಶಿಫಾರಸುಗಳು ಹೀಗಿವೆ:

#### 1. ಸಮತೋಲಿತ ಪೋಷಕಾಂಶ ನಿರ್ವಹಣೆ:
- **ಮಣ್ಣು ಪರೀಕ್ಷೆ:** ಯಾವುದೇ ರಸಗೊಬ್ಬರ ಹಾಕುವ ಮೊದಲು ನಿಮ್ಮ ಹೊಲದ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮಾಡಿಸಿ, ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾರ್ಡ್ (Soil Health Card) ಆಧಾರದಲ್ಲಿ ರಸಗೊಬ್ಬರ ಪ್ರಮಾಣ ನಿರ್ಧರಿಸಿ.
- **ಸಾವಯವ ತಳಪಾಯ:** ಬಿತ್ತನೆಗೆ ಮುನ್ನ ಎಕರೆಗೆ ಕನಿಷ್ಠ 8-10 ಟನ್ ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ ಅಥವಾ 2 ಟನ್ ಎರೆಹುಳು ಗೊಬ್ಬರವನ್ನು ಮಣ್ಣಿನಲ್ಲಿ ಸೇರಿಸಿ.
- **ರಸಗೊಬ್ಬರ ನೀಡುವ ವಿಧಾನ:** ಸಾರಜನಕ (ಯೂರಿಯಾ) ಗೊಬ್ಬರವನ್ನು ಒಂದೇ ಬಾರಿ ಹಾಕದೆ 2 ರಿಂದ 3 ಕಂತುಗಳಲ್ಲಿ ನೀಡಿ. ರಂಜಕವನ್ನು ಪೂರ್ಣ ಪ್ರಮಾಣದಲ್ಲಿ ತಳ ಗೊಬ್ಬರವಾಗಿ ಮಾತ್ರ ನೀಡಿ.

#### 2. ನೀರಾವರಿ ಹಾಗೂ ಬೆಳೆ ಸಂರಕ್ಷಣೆ:
- ಹನಿ ನೀರಾವರಿ ಅಥವಾ ತುಂತುರು ನೀರಾವರಿ ಪದ್ಧತಿ ಅಳವಡಿಸುವುದರಿಂದ ಶೇ.40 ರಷ್ಟು ನೀರಿನ ಉಳಿತಾಯವಾಗುತ್ತದೆ ಮತ್ತು ಕಳೆ ಬಾಧೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ.
- ಬೆಳೆಗಳಿಗೆ ಸೂರ್ಯೋದಯದ ಮೊದಲು ಅಥವಾ ಸಂಜೆ 4 ಗಂಟೆಯ ನಂತರ ನೀರು ಹಾಯಿಸುವುದು ಬೇರುಗಳ ಆರೋಗ್ಯಕ್ಕೆ ಸೂಕ್ತ.

#### 3. ತಜ್ಞರ ಸಂಪರ್ಕ:
ಹೆಚ್ಚಿನ ಮಾಹಿತಿಗಾಗಿ ನಿಮ್ಮ ಹತ್ತಿರದ ತಾಲೂಕು ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರ (RSK) ಅಥವಾ ಕಿಸಾನ್ ಕಾಲ್ ಸೆಂಟರ್ **1800-180-1551** (ಉಚಿತ ಕರೆ) ಸಂಪರ್ಕಿಸಬಹುದು.`,
      summary: 'ಮಣ್ಣು ಪರೀಕ್ಷೆ ಆಧಾರದ ಮೇಲೆ ಸಮತೋಲಿತ ಗೊಬ್ಬರ ನೀಡಿ. ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ ಮಣ್ಣಿಗೆ ಸೇರಿಸಿ, ಯೂರಿಯಾವನ್ನು ಕಂತುಗಳಲ್ಲಿ ನೀಡಿ ಮತ್ತು ಹನಿ ನೀರಾವರಿ ಬಳಸಿ.',
      verifiedFacts: [
        'ಮಣ್ಣು ಪರೀಕ್ಷೆಯಿಲ್ಲದೆ ರಸಗೊಬ್ಬರ ಹಾಕುವುದರಿಂದ ಶೇ.30 ಕ್ಕೂ ಹೆಚ್ಚು ರಸಗೊಬ್ಬರ ವ್ಯರ್ಥವಾಗುತ್ತದೆ.',
        'ರಂಜಕ (Phosphorus) ಗೊಬ್ಬರವನ್ನು ಸಸ್ಯದ ಬೇರು ವಲಯಕ್ಕೆ ತಳ ಗೊಬ್ಬರವಾಗಿ ಮಾತ್ರ ನೀಡಬೇಕು; ಮೇಲುಗೊಬ್ಬರವಾಗಿ ನೀಡಿದರೆ ಪರಿಣಾಮಕಾರಿಯಾಗುವುದಿಲ್ಲ.',
        'ದ್ವಿದಳ ಧಾನ್ಯಗಳನ್ನು ಸರದಿ ಬೆಳೆಯಾಗಿ ಬೆಳೆಯುವುದರಿಂದ ಮಣ್ಣಿನಲ್ಲಿ ನೈಸರ್ಗಿಕ ಸಾರಜನಕ ಶೇಖರಣೆಯಾಗುತ್ತದೆ.'
      ],
      suggestions: [
        'ಹೊಲದಲ್ಲಿ ನೀರು ನಿಲ್ಲದಂತೆ ಸೂಕ್ತ ಬಸಿಗಾಲುವೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ.',
        'ಕೀಟನಾಶಕ ಸಿಂಪಡಿಸುವಾಗ ಕೈಗವಸು ಮತ್ತು ಮುಖಗವಸು ಧರಿಸುವುದು ಕಡ್ಡಾಯ.'
      ],
      suggestedFollowUps: [
        'ಮಣ್ಣು ಪರೀಕ್ಷೆಗೆ ಮಾದರಿ ಸಂಗ್ರಹಿಸುವುದು ಹೇಗೆ?',
        'ಹನಿ ನೀರಾವರಿಯಲ್ಲಿ ಗೊಬ್ಬರ (Fertigation) ಕೊಡುವ ವಿಧಾನವೇನು?',
        'ಕಡಿಮೆ ಖರ್ಚಿನಲ್ಲಿ ಕಾಂಪೋಸ್ಟ್ ಗೊಬ್ಬರ ತಯಾರಿಸುವುದು ಹೇಗೆ?'
      ]
    };
  } else {
    return {
      reply: `### Integrated Crop Nutrition & Agronomic Advisory

Based on validated agronomic practices from agricultural universities and the Department of Agriculture:

#### 1. Balanced Crop Nutrition:
- **Soil Testing First:** Never apply fertilizers based on guesswork. Base chemical applications on your plot's Soil Health Card to avoid nutrient toxicity or lock-out.
- **Organic Baseline:** Apply 8–10 tonnes of well-rotted Farm Yard Manure (FYM) or 2 tonnes of vermicompost per acre during secondary land preparation.
- **Split Applications:** Split nitrogen (Urea) into 2–3 equal doses corresponding to basal, active tillering/vegetative, and flowering stages. Apply all Phosphorus as basal placement in the root zone.

#### 2. Water & Plant Health:
- Drip and micro-sprinkler irrigation save 35–45% irrigation water and drastically reduce foliar disease incidence caused by overhead wetting.
- Irrigate during early morning or evening hours to avoid thermal shock to roots.

#### 3. Agronomic Help:
For immediate village-level assistance, visit your nearest Raitha Samparka Kendra (RSK) or call Kisan Call Center at **1800-180-1551** (Toll-Free).`,
      summary: 'Practice balanced fertilization based on soil testing. Apply basal organic manure, split nitrogen applications, and utilize drip irrigation for optimal yields.',
      verifiedFacts: [
        'Phosphorus fertilizers have low soil mobility and must be placed 5cm below and beside seeds during sowing.',
        'Over-application of nitrogen promotes excessive vegetative growth, making crops highly vulnerable to sucking pests and lodging.',
        'Incorporating legume green manures like Sesbania or Sunn hemp adds up to 60–80 kg biological nitrogen per hectare.'
      ],
      suggestions: [
        'Maintain proper drainage channels to prevent waterlogging and root rot.',
        'Always wear protective gloves and a face mask when handling agricultural inputs.'
      ],
      suggestedFollowUps: [
        'How do I collect soil samples for lab testing?',
        'What are the advantages of fertigation through drip irrigation?',
        'How can I control weeds organically without chemical herbicides?'
      ]
    };
  }
}

/**
 * System Instruction for Gemini AI
 */
function buildGeminiSystemPrompt(language = 'kn', cropContext = '') {
  return `You are "AgroGuide AI" (ಅಗ್ರೋಗೈಡ್ ಕೃಷಿ ಮಿತ್ರ), a senior Agricultural Scientist, Extension Officer, and Crop Diagnostics Specialist for Indian Agriculture (specifically Karnataka and South India).
Your mission is to provide accurate, farmer-friendly, scientifically sound, and practical agricultural guidance.

FARMER PREFERENCES:
- Target Language: ${language === 'kn' ? 'KANNADA (ಕನ್ನಡ - write clear, natural, respectful rural Kannada in Kannada script)' : 'ENGLISH (clear, straightforward farmer-friendly English)'}.
${cropContext ? `- Specific Crop Context: Focus on ${cropContext}.` : ''}

CRITICAL RULES:
1. Always distinguish scientifically verified agricultural facts from situational advice/suggestions.
2. Emphasize sustainable agriculture, Integrated Pest Management (IPM), and organic remedies alongside safe chemical guidelines when critical.
3. For pesticides/fertilizers: always mention recommended dosage per liter/acre, dilution instructions, and safety precautions (gloves, mask, waiting period/PHI).
4. Never recommend banned, unapproved, or lethal combinations of chemicals.
5. Remind farmers that for severe outbreaks, physical consultation with local Raitha Samparka Kendra (RSK) or KVK scientists is best.
6. YOU MUST OUTPUT ONLY A VALID JSON OBJECT MATCHING THIS EXACT SCHEMA. No markdown wrapping outside the JSON, no raw chat text.

SCHEMA:
{
  "reply": "Complete conversational response in markdown with headings, bold text, bullet points. Written in ${language === 'kn' ? 'Kannada' : 'English'}.",
  "summary": "Short 1-2 sentence quick summary in ${language === 'kn' ? 'Kannada' : 'English'}.",
  "verifiedFacts": [
    "Fact 1: Scientifically established fact...",
    "Fact 2..."
  ],
  "suggestions": [
    "Suggestion 1: Recommended farmer action...",
    "Suggestion 2..."
  ],
  "suggestedFollowUps": [
    "Follow-up question 1 in ${language === 'kn' ? 'Kannada' : 'English'}",
    "Follow-up question 2",
    "Follow-up question 3"
  ]
}`;
}

/**
 * POST /api/assistant/chat
 * Body: { messages: [{ role: 'user'|'assistant', content: string }], language: 'kn'|'en', cropContext: string }
 */
router.post('/chat', async (req, res) => {
  try {
    const { messages, language = 'kn', cropContext = '' } = req.body || {};

    // 1. Validate messages
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'A valid array of conversation messages is required.'
      });
    }

    if (messages.length > 20) {
      return res.status(400).json({
        success: false,
        message: 'Conversation exceeds maximum limit of 20 messages. Please start a new session.'
      });
    }

    // Validate message contents & sanitize
    for (const msg of messages) {
      if (!msg || typeof msg.content !== 'string' || !msg.content.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Each message must contain non-empty text content.'
        });
      }
      if (msg.content.length > 2000) {
        return res.status(400).json({
          success: false,
          message: 'Message content exceeds maximum character limit of 2000 characters.'
        });
      }
    }

    // Get the latest user query & retrieve verified AgroGuide knowledge records
    const latestUserMsg = [...messages].reverse().find(m => m.role === 'user');
    const userQuery = latestUserMsg ? latestUserMsg.content.trim() : '';
    const matchedKnowledge = searchForAssistant(userQuery, 3);
    const matchedFertilizers = searchFertilizersForAssistant(userQuery, 2);
    const verifiedRecordsMeta = matchedKnowledge.map((r) => ({
      id: r.id,
      cropId: r.cropId,
      cropName: r.cropName,
      name: r.name,
      scientificName: r.scientificName,
      problemType: r.problemType,
      cropDiseaseLink: `/crop-diseases?crop=${r.cropId}&q=${encodeURIComponent(r.id)}`
    }));

    const apiKey = getGeminiApiKey();

    // 2. If API Key is present, try Google Gemini
    if (apiKey) {
      try {
        let systemPrompt = buildGeminiSystemPrompt(language, cropContext);
        if (matchedKnowledge.length > 0 || matchedFertilizers.length > 0) {
          const kbContext = matchedKnowledge.map((r) =>
            `- [${r.cropName?.en} / ${r.cropName?.kn}] ${r.name?.en} (${r.scientificName}): Symptoms: ${r.symptoms?.en}. IPM Cultural: ${r.ipm?.cultural?.en || 'N/A'}. Biological: ${r.ipm?.biological?.en || 'N/A'}.`
          ).join('\n');
          const fertContext = matchedFertilizers.map((f) =>
            `- [FERTILIZER] ${f.name.en} (${f.grade}): Uses: ${f.primaryUses.en}. Methods: ${f.applicationMethods.join(', ')}. Restrictions: ${f.restrictions.en}`
          ).join('\n');
          systemPrompt += `\n\nVERIFIED AGROGUIDE DATABASE RECORDS FOR THIS QUERY:\n${[kbContext, fertContext].filter(Boolean).join('\n')}\nDistinguish verified AgroGuide database facts from general AI guidance, and never invent chemical approvals.`;
        }

        // Format conversation history for Gemini API
        // Gemini expects roles: 'user' and 'model'
        const contents = [];
        // Lead with system instruction context
        contents.push({
          role: 'user',
          parts: [{ text: `System Context & Instructions:\n${systemPrompt}` }]
        });
        contents.push({
          role: 'model',
          parts: [{ text: `{"reply":"Understood. I am AgroGuide AI and will assist the farmer with verified agricultural advice formatted strictly in JSON."}` }]
        });

        // Add history (up to last 6 messages for context)
        const recentMessages = messages.slice(-6);
        for (const msg of recentMessages) {
          const role = msg.role === 'assistant' ? 'model' : 'user';
          contents.push({
            role,
            parts: [{ text: msg.content }]
          });
        }

        const geminiPayload = {
          contents,
          generationConfig: {
            temperature: 0.3,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 4096,
            responseMimeType: 'application/json'
          }
        };

        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${DEFAULT_GEMINI_MODEL}:generateContent`;

        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey
          },
          body: JSON.stringify(geminiPayload),
          signal: AbortSignal.timeout(18000) // 18s timeout
        });

        if (response.ok) {
          const geminiData = await response.json();
          const candidateText = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;
          const parsed = parseGeminiJson(candidateText);

          if (parsed && parsed.reply) {
            return res.json({
              success: true,
              isLiveAI: true,
              provider: `Google Gemini (${DEFAULT_GEMINI_MODEL})`,
              data: {
                reply: parsed.reply,
                summary: parsed.summary || '',
                verifiedFacts: Array.isArray(parsed.verifiedFacts) ? parsed.verifiedFacts : [],
                suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : [],
                suggestedFollowUps: Array.isArray(parsed.suggestedFollowUps) ? parsed.suggestedFollowUps : [],
                verifiedRecords: verifiedRecordsMeta
              }
            });
          }
        } else {
          const errStatus = response.status;
          const errText = await response.text();
          console.warn(`[Assistant] Gemini API returned status ${errStatus}:`, errText);
        }
      } catch (geminiErr) {
        console.warn(`[Assistant] Gemini fetch encountered issue:`, geminiErr);
      }
    }

    // 3. Fallback to AgroGuide Local Agricultural Advisory Engine
    const fallbackResponse = generateLocalAssistantReply(userQuery, language, cropContext);
    fallbackResponse.verifiedRecords = verifiedRecordsMeta;
    fallbackResponse.verifiedFertilizers = matchedFertilizers.map((f) => ({
      fertilizerId: f.fertilizerId,
      name: f.name,
      grade: f.grade,
      primaryUses: f.primaryUses
    }));
    return res.json({
      success: true,
      isLiveAI: false,
      provider: 'AgroGuide Agricultural Knowledge Engine (Verified Local Advisory)',
      data: fallbackResponse
    });

  } catch (error) {
    console.error('[Assistant] Server error:', maskSecret(error.message));
    res.status(500).json({
      success: false,
      message: 'Failed to process assistant request. Please try again shortly.'
    });
  }
});

module.exports = router;

