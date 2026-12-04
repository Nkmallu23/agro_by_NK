/**
 * AgroGuide Intelligent Seed Identification & Visual Quality Assessment Service
 *
 * Specialized SEED analysis pipeline:
 *  - Integrates all 75 crops from backend/data/crops.js
 *  - Distinguishes true seeds from tubers, bulbs, rhizomes, suckers, and cuttings
 *  - Separates model identification confidence from visual quality screening
 *  - Evaluates 14 standardized visual quality parameters
 *  - Classifies overall visual appearance into 5 screening categories (never official certification grades)
 *  - Enforces strict scientific limitations (11 unmeasurable lab traits -> "Requires testing")
 *  - Supports multimodal packet/label OCR extraction without fabricating missing fields
 *  - Retrieves documented sowing & storage guidance from crops.js + seed/seedling issues from agriculturalKnowledgeService.js
 *  - Preserves SUPERVISED_DEMO_MODE (zero automatic chemical seed-treatment prescriptions)
 */

const allCrops = require('../data/crops');
const { UNIFIED_RECORDS } = require('./agriculturalKnowledgeService');
const {
  REVIEW_DATE,
  ICAR_GUIDANCE_REFERENCES,
  findVerifiedLabels
} = require('../data/verifiedLabels');

const SEED_IMAGE_SLOTS = [
  {
    slot: 'entire_seed_sample',
    required: true,
    icon: '🌾',
    en: {
      name: 'Entire Seed Sample',
      subtitle: 'Single layer on plain background',
      instruction: 'Spread a representative handful of seeds in a single non-overlapping layer on a clean plain background under good natural light.'
    },
    kn: {
      name: 'ಸಂಪೂರ್ಣ ಬೀಜದ ಮಾದರಿ',
      subtitle: 'ಸಮತಟ್ಟಾದ ಹಿನ್ನೆಲೆಯಲ್ಲಿ ಒಂದೇ ಪದರ',
      instruction: 'ಶುದ್ಧವಾದ ಸರಳ ಹಿನ್ನೆಲೆಯಲ್ಲಿ ನೈಸರ್ಗಿಕ ಬೆಳಕಿನಲ್ಲಿ ಬೀಜಗಳು ಒಂದರ ಮೇಲೊಂದು ಬೀಳದಂತೆ ಒಂದೇ ಪದರದಲ್ಲಿ ಹರಡಿ ಫೋಟೋ ತೆಗೆಯಿರಿ.'
    }
  },
  {
    slot: 'individual_seed_closeup',
    required: false,
    icon: '🔍',
    en: {
      name: 'Individual Seed Close-up',
      subtitle: 'Macro focus + optional ruler',
      instruction: 'Capture a sharp close-up of 5–10 individual seeds showing seed coat, hilum/embryo, colour, and shape (include a ruler if size reference is needed).'
    },
    kn: {
      name: 'ಪ್ರತ್ಯೇಕ ಬೀಜದ ಹತ್ತಿರದ ನೋಟ',
      subtitle: 'ಸ್ಪಷ್ಟ ಮ್ಯಾಕ್ರೋ ನೋಟ + ಅಳತೆಪಟ್ಟಿ',
      instruction: '5–10 ಬೀಜಗಳ ಸಿಪ್ಪೆ, ಬಣ್ಣ, ಆಕಾರ ಮತ್ತು ಮೊಳಕೆ ಭಾಗ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುವಂತೆ ಹತ್ತಿರದಿಂದ ಫೋಟೋ ತೆಗೆಯಿರಿ (ಅಗತ್ಯವಿದ್ದರೆ ಅಳತೆಪಟ್ಟಿ ಇಡಿ).'
    }
  },
  {
    slot: 'opposite_or_damaged_closeup',
    required: false,
    icon: '🔬',
    en: {
      name: 'Opposite Side / Damaged Seeds',
      subtitle: 'Cracks, insect holes or mould',
      instruction: 'Flip seeds or focus on any cracked coats, insect boring holes, shrivelled grains, discoloration, or suspected mould.'
    },
    kn: {
      name: 'ಹಿಂಭಾಗ / ಹಾನಿಗೊಳಗಾದ ಬೀಜಗಳು',
      subtitle: 'ಬಿರುಕು, ಕೀಟ ರಂಧ್ರ ಅಥವಾ ಶಿಲೀಂಧ್ರ',
      instruction: 'ಬೀಜಗಳನ್ನು ತಿರುಗಿಸಿ ಅಥವಾ ಬಿರುಕು, ಕೀಟ ಕೊರೆದ ರಂಧ್ರ, ಸುಕ್ಕುಗಟ್ಟುವಿಕೆ ಅಥವಾ ಬೂಷ್ಟು ಕಂಡುಬಂದ ಬೀಜಗಳ ಹತ್ತಿರದ ಫೋಟೋ ತೆಗೆಯಿರಿ.'
    }
  },
  {
    slot: 'seed_packet_or_label',
    required: false,
    icon: '🏷️',
    en: {
      name: 'Seed Packet / Certification Tag',
      subtitle: 'Lot number, dates & declared purity',
      instruction: 'Photograph the seed packet front/back or blue/white certification tag clearly so lot number, dates, variety, and declared germination are readable.'
    },
    kn: {
      name: 'ಬೀಜದ ಪ್ಯಾಕೆಟ್ / ಪ್ರಮಾಣಪತ್ರ ಟ್ಯಾಗ್',
      subtitle: 'ಲಾಟ್ ಸಂಖ್ಯೆ, ದಿನಾಂಕ ಮತ್ತು ಘೋಷಿತ ಶುದ್ಧತೆ',
      instruction: 'ಲಾಟ್ ಸಂಖ್ಯೆ, ಪ್ಯಾಕಿಂಗ್/ಮಾನ್ಯತೆ ದಿನಾಂಕ, ತಳಿ ಮತ್ತು ಘೋಷಿತ ಮೊಳಕೆ ಪ್ರಮಾಣ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುವಂತೆ ಪ್ಯಾಕೆಟ್ ಅಥವಾ ಟ್ಯಾಗ್ ಫೋಟೋ ತೆಗೆಯಿರಿ.'
    }
  }
];

const SEED_CAPTURE_RECOMMENDATIONS = [
  { en: 'Use a clean, plain contrasting background (white paper or dark cloth).', kn: 'ಶುದ್ಧವಾದ ಸರಳ ಹಿನ್ನೆಲೆ (ಬಿಳಿ ಕಾಗದ ಅಥವಾ ಕಪ್ಪು ಬಟ್ಟೆ) ಬಳಸಿ.' },
  { en: 'Shoot in bright, diffused natural daylight without harsh flash glare.', kn: 'ನೇರ ಫ್ಲ್ಯಾಶ್ ಇಲ್ಲದ ಸ್ಪಷ್ಟ ನೈಸರ್ಗಿಕ ಬೆಳಕಿನಲ್ಲಿ ಫೋಟೋ ತೆಗೆಯಿರಿ.' },
  { en: 'Spread seeds in a single layer and avoid overlapping.', kn: 'ಬೀಜಗಳನ್ನು ಒಂದರ ಮೇಲೊಂದು ಬೀಳದಂತೆ ಒಂದೇ ಪದರದಲ್ಲಿ ಹರಡಿ.' },
  { en: 'Capture a focused macro close-up for seed coat texture and defects.', kn: 'ಬೀಜದ ಸಿಪ್ಪೆ ಮತ್ತು ದೋಷಗಳನ್ನು ನೋಡಲು ಹತ್ತಿರದ ಸ್ಪಷ್ಟ ಫೋಟೋ ತೆಗೆಯಿರಿ.' },
  { en: 'Include a centimetre ruler beside the seeds when size verification is needed.', kn: 'ಗಾತ್ರದ ಅಂದಾಜಿಗೆ ಬೀಜಗಳ ಪಕ್ಕದಲ್ಲಿ ಸೆಂಟಿಮೀಟರ್ ಅಳತೆಪಟ್ಟಿ ಇಡಿ.' }
];

const ALLOWED_DEFECT_STATUSES = [
  'NO_VISIBLE_DEFECT',
  'VISIBLE_DEFECT',
  'SUSPECTED_DEFECT',
  'NOT_ASSESSABLE'
];

const OVERALL_QUALITY_CLASSES = {
  GOOD_VISUAL_APPEARANCE: {
    id: 'GOOD_VISUAL_APPEARANCE',
    en: 'Good Visual Appearance',
    kn: 'ಉತ್ತಮ ದೃಶ್ಯ ಗುಣಮಟ್ಟ',
    description: {
      en: 'Seeds appear generally intact with no obvious visible defects in the examined photograph.',
      kn: 'ಪರಿಶೀಲಿಸಿದ ಫೋಟೋದಲ್ಲಿ ಬೀಜಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಸದೃಢವಾಗಿದ್ದು ಸ್ಪಷ್ಟ ದೃಶ್ಯ ದೋಷಗಳು ಕಂಡುಬಂದಿಲ್ಲ.'
    }
  },
  MODERATE_VISUAL_QUALITY: {
    id: 'MODERATE_VISUAL_QUALITY',
    en: 'Moderate Visual Quality',
    kn: 'ಮಧ್ಯಮ ದೃಶ್ಯ ಗುಣಮಟ್ಟ',
    description: {
      en: 'Some visible defects or irregularities are present and further inspection or sorting is recommended.',
      kn: 'ಕೆಲವು ದೃಶ್ಯ ದೋಷಗಳು ಅಥವಾ ಅಸಮಾನತೆಗಳು ಕಂಡುಬಂದಿದ್ದು, ಹೆಚ್ಚಿನ ಪರಿಶೀಲನೆ ಮತ್ತು ಬೇರ್ಪಡಿಸುವಿಕೆ ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ.'
    }
  },
  POOR_VISUAL_QUALITY: {
    id: 'POOR_VISUAL_QUALITY',
    en: 'Poor Visual Quality',
    kn: 'ಕಳಪೆ ದೃಶ್ಯ ಗುಣಮಟ್ಟ',
    description: {
      en: 'Significant visible damage, insect holes, suspected mould, or other serious defects are observed.',
      kn: 'ಗಮನಾರ್ಹ ಹಾನಿ, ಕೀಟ ರಂಧ್ರಗಳು, ಸಂಭಾವ್ಯ ಬೂಷ್ಟು ಅಥವಾ ಇತರ ಗಂಭೀರ ದೋಷಗಳು ಕಂಡುಬಂದಿವೆ.'
    }
  },
  MIXED_OR_CONTAMINATED: {
    id: 'MIXED_OR_CONTAMINATED',
    en: 'Mixed or Contaminated',
    kn: 'ಮಿಶ್ರಿತ ಅಥವಾ ಕಲುಷಿತ ಮಾದರಿ',
    description: {
      en: 'Multiple seed types or foreign materials (stones, dust, chaff) are visibly present.',
      kn: 'ಬಹು ವಿಧದ ಬೀಜಗಳು ಅಥವಾ ಕಲ್ಲು, ಧೂಳು, ಹೊಟ್ಟು ಮುಂತಾದ ಬಾಹ್ಯ ಪದಾರ್ಥಗಳು ಸ್ಪಷ್ಟವಾಗಿ ಕಂಡುಬಂದಿವೆ.'
    }
  },
  INSUFFICIENT_IMAGE_EVIDENCE: {
    id: 'INSUFFICIENT_IMAGE_EVIDENCE',
    en: 'Insufficient Image Evidence',
    kn: 'ಸಾಕಷ್ಟು ಚಿತ್ರದ ಪುರಾವೆ ಇಲ್ಲ',
    description: {
      en: 'The photograph is inadequate (blurry, distant, dark, or heavily overlapping) for reliable seed quality assessment.',
      kn: 'ವಿಶ್ವಾಸಾರ್ಹ ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆಗೆ ಫೋಟೋ ಅಸ್ಪಷ್ಟವಾಗಿದೆ, ದೂರದಿಂದ ತೆಗೆದಿದೆ ಅಥವಾ ಬೀಜಗಳು ಒಂದರ ಮೇಲೊಂದು ಮುಚ್ಚಿವೆ.'
    }
  }
};

const QUALITY_PARAMETERS = [
  { key: 'brokenSeeds', en: 'Broken Seeds', kn: 'ಒಡೆದ ಬೀಜಗಳು' },
  { key: 'crackedSeedCoats', en: 'Cracked Seed Coats', kn: 'ಬಿರುಕು ಬಿಟ್ಟ ಬೀಜದ ಸಿಪ್ಪೆ' },
  { key: 'shrivelledSeeds', en: 'Shrivelled Seeds', kn: 'ಸುಕ್ಕುಗಟ್ಟಿದ ಬೀಜಗಳು' },
  { key: 'abnormalDiscoloration', en: 'Abnormal Discoloration', kn: 'ಅಸಹಜ ಬಣ್ಣ ಬದಲಾವಣೆ' },
  { key: 'suspectedMould', en: 'Suspected Mould', kn: 'ಸಂಭಾವ್ಯ ಬೂಷ್ಟು / ಶಿಲೀಂಧ್ರ' },
  { key: 'insectFeedingHoles', en: 'Insect Feeding Holes', kn: 'ಕೀಟ ಕೊರೆದ ರಂಧ್ರಗಳು' },
  { key: 'visibleInsectInfestation', en: 'Visible Insect Infestation', kn: 'ಕಣ್ಣಿಗೆ ಕಾಣುವ ಕೀಟ ಬಾಧೆ' },
  { key: 'mechanicalDamage', en: 'Mechanical Damage', kn: 'ಯಾಂತ್ರಿಕ ಹಾನಿ' },
  { key: 'damagedOrMalformedSeeds', en: 'Damaged / Malformed Seeds', kn: 'ಹಾನಿಗೊಳಗಾದ / ವಿಕೃತ ಬೀಜಗಳು' },
  { key: 'mixedSeedTypes', en: 'Mixed Seed Types', kn: 'ಮಿಶ್ರಿತ ಬೀಜ ವಿಧಗಳು' },
  { key: 'foreignMatter', en: 'Stones, Dust & Foreign Matter', kn: 'ಕಲ್ಲು, ಧೂಳು ಮತ್ತು ಕಸ' },
  { key: 'prematureSprouting', en: 'Premature Sprouting', kn: 'ಅಕಾಲಿಕ ಮೊಳಕೆಯೊಡೆಯುವಿಕೆ' },
  { key: 'abnormalSurfaceTexture', en: 'Abnormal Surface Texture', kn: 'ಅಸಹಜ ಮೇಲ್ಮೈ ವಿನ್ಯಾಸ' },
  { key: 'sizeShapeUniformity', en: 'Size & Shape Uniformity', kn: 'ಗಾತ್ರ ಮತ್ತು ಆಕಾರದ ಏಕರೂಪತೆ' }
];

const UNMEASURABLE_FROM_PHOTO = [
  { key: 'exactGerminationPercentage', en: 'Exact Germination Percentage', kn: 'ನಿಖರ ಮೊಳಕೆ ಪ್ರಮಾಣ (%)', status: 'Requires testing', statusKn: 'ಪರೀಕ್ಷೆ ಅಗತ್ಯವಿದೆ' },
  { key: 'seedViability', en: 'Seed Viability', kn: 'ಬೀಜದ ಜೀವಂತಿಕೆ', status: 'Requires testing', statusKn: 'ಪರೀಕ್ಷೆ ಅಗತ್ಯವಿದೆ' },
  { key: 'seedVigour', en: 'Seed Vigour', kn: 'ಬೀಜದ ಚೈತನ್ಯ (ವಿಗರ್)', status: 'Requires testing', statusKn: 'ಪರೀಕ್ಷೆ ಅಗತ್ಯವಿದೆ' },
  { key: 'exactMoisturePercentage', en: 'Exact Moisture Percentage', kn: 'ನಿಖರ ತೇವಾಂಶ ಪ್ರಮಾಣ (%)', status: 'Requires testing', statusKn: 'ಪರೀಕ್ಷೆ ಅಗತ್ಯವಿದೆ' },
  { key: 'certifiedPhysicalPurityPercentage', en: 'Certified Physical Purity (%)', kn: 'ಪ್ರಮಾಣೀಕೃತ ಭೌತಿಕ ಶುದ್ಧತೆ (%)', status: 'Requires testing', statusKn: 'ಪರೀಕ್ಷೆ ಅಗತ್ಯವಿದೆ' },
  { key: 'geneticPurity', en: 'Genetic Purity', kn: 'ಆನುವಂಶಿಕ ಶುದ್ಧತೆ', status: 'Requires testing', statusKn: 'ಪರೀಕ್ಷೆ ಅಗತ್ಯವಿದೆ' },
  { key: 'certifiedHybridOrVarietyIdentity', en: 'Certified Hybrid / Variety Identity', kn: 'ಪ್ರಮಾಣೀಕೃತ ಹೈಬ್ರಿಡ್ / ತಳಿ ಗುರುತು', status: 'Requires testing', statusKn: 'ಪರೀಕ್ಷೆ ಅಗತ್ಯವಿದೆ' },
  { key: 'internalSeedDamage', en: 'Internal Seed Damage', kn: 'ಬೀಜದ ಒಳಗಿನ ಹಾನಿ', status: 'Requires testing', statusKn: 'ಪರೀಕ್ಷೆ ಅಗತ್ಯವಿದೆ' },
  { key: 'invisibleSeedBorneInfections', en: 'Invisible Seed-Borne Infections', kn: 'ಕಣ್ಣಿಗೆ ಕಾಣದ ಬೀಜ-ಜನ್ಯ ರೋಗಗಳು', status: 'Requires testing', statusKn: 'ಪರೀಕ್ಷೆ ಅಗತ್ಯವಿದೆ' },
  { key: 'guaranteedCropYield', en: 'Guaranteed Crop Yield', kn: 'ಖಚಿತ ಬೆಳೆ ಇಳುವರಿ', status: 'Requires testing', statusKn: 'ಪರೀಕ್ಷೆ ಅಗತ್ಯವಿದೆ' },
  { key: 'guaranteedSowingSuitability', en: 'Guaranteed Sowing Suitability', kn: 'ಬಿತ್ತನೆಗೆ ಖಚಿತ ಯೋಗ್ಯತೆ', status: 'Requires testing', statusKn: 'ಪರೀಕ್ಷೆ ಅಗತ್ಯವಿದೆ' }
];

const PLANTING_MATERIAL_BY_CROP = {
  potato: { type: 'tuber', en: 'Seed Tuber (Vegetative)', kn: 'ಬಿತ್ತನೆ ಆಲೂಗಡ್ಡೆ ಗಡ್ಡೆ' },
  ginger: { type: 'rhizome', en: 'Seed Rhizome (Vegetative)', kn: 'ಬಿತ್ತನೆ ಶುಂಠಿ ಗಡ್ಡೆ (ರೈಜೋಮ್)' },
  turmeric: { type: 'rhizome', en: 'Mother / Finger Rhizome (Vegetative)', kn: 'ಬಿತ್ತನೆ ಅರಿಶಿನ ಗಡ್ಡೆ (ರೈಜೋಮ್)' },
  garlic: { type: 'bulb', en: 'Clove / Bulb (Vegetative)', kn: 'ಬೆಳ್ಳುಳ್ಳಿ ಎಸಳು / ಗಡ್ಡೆ' },
  onion: { type: 'seed', en: 'True Seed / Bulb Set', kn: 'ಈರುಳ್ಳಿ ಬೀಜ / ಸಣ್ಣ ಗಡ್ಡೆ' },
  sugarcane: { type: 'cutting', en: 'Stem Sett / Cutting (Vegetative)', kn: 'ಕಬ್ಬಿನ ತುಂಡು (ಸೆಟ್)' },
  banana: { type: 'sucker', en: 'Sword Sucker / Tissue Plantlet', kn: 'ಬಾಳೆ ಕಂದು / ಅಂಗಾಂಶ ಸಸಿ' },
  pineapple: { type: 'sucker', en: 'Slip / Sucker / Crown (Vegetative)', kn: 'ಅನಾನಸ್ ಕಂದು / ಮುಕುಟ' },
  black_pepper: { type: 'cutting', en: 'Runner / Rooted Cutting', kn: 'ಕಾಳುಮೆಣಸು ಬಳ್ಳಿ ತುಂಡು' },
  tea: { type: 'cutting', en: 'Vegetative Cutting / Seed', kn: 'ಚಹಾ ಸಸಿ ತುಂಡು / ಬೀಜ' },
  coconut: { type: 'seed_nut', en: 'Seednut / Seedling', kn: 'ಬಿತ್ತನೆ ತೆಂಗಿನಕಾಯಿ' },
  arecanut: { type: 'seed_nut', en: 'Seednut / Seedling', kn: 'ಬಿತ್ತನೆ ಅಡಿಕೆ ಕಾಯಿ' },
  grapes: { type: 'cutting', en: 'Hardwood Cutting / Graft', kn: 'ದ್ರಾಕ್ಷಿ ಕಸಿ / ಕಾಂಡ ತುಂಡು' },
  pomegranate: { type: 'cutting', en: 'Air-Layered / Stem Cutting', kn: 'ದಾಳಿಂಬೆ ಗೂಟಿ / ಕಾಂಡ ತುಂಡು' },
  dragon_fruit: { type: 'cutting', en: 'Cladode Stem Cutting', kn: 'ಡ್ರ್ಯಾಗನ್ ಫ್ರೂಟ್ ಕಾಂಡ ತುಂಡು' }
};

function resolveCropRecord(userCropId, parsedSeedId = {}) {
  const candidates = [
    userCropId,
    parsedSeedId.cropId,
    parsedSeedId.scientificName,
    parsedSeedId.commonName?.en,
    parsedSeedId.commonName
  ]
    .filter(Boolean)
    .map((v) => String(v).trim().toLowerCase());

  for (const cand of candidates) {
    const exactId = allCrops.find((c) => c.id.toLowerCase() === cand);
    if (exactId) return exactId;
  }

  for (const cand of candidates) {
    if (cand.length < 3) continue;
    const match = allCrops.find((c) => {
      const en = (c.name?.en || '').toLowerCase();
      const sci = (c.scientificName || '').toLowerCase();
      const syns = (c.synonyms?.en || []).map((s) => s.toLowerCase());
      return (
        en === cand ||
        en.includes(cand) ||
        cand.includes(en.split('(')[0].trim()) ||
        (sci && (sci === cand || sci.includes(cand) || cand.includes(sci))) ||
        syns.some((s) => s === cand || (s.length >= 4 && cand.includes(s)))
      );
    });
    if (match) return match;
  }

  return null;
}

function buildSeedScannerPrompt({
  language = 'kn',
  cropContext = null,
  seedIntendedUse = 'not_sure',
  isMultiImage = false,
  slotsProvided = ['entire_seed_sample']
} = {}) {
  const cropListSummary = allCrops
    .map((c) => `${c.id} (${c.name.en} / ${c.scientificName})`)
    .join('; ');

  const cropDirective = cropContext
    ? `\nUSER-SELECTED CROP CONTEXT:\nThe user indicated this sample may be "${cropContext.name?.en || cropContext.id}" (${cropContext.scientificName || ''}). Verify objectively from the image — if the visual seed morphology clearly contradicts the selected crop (e.g. maize kernels uploaded under tomato), report the true visible seed or return UNCERTAIN.\n`
    : '';

  const intendedUseDirective = `\nUSER-CONFIRMED INTENDED USE: "${seedIntendedUse}" (pre_sowing_seed | stored_grain | not_sure). Do NOT recommend any chemical products, doses, or treatments in your JSON — report ONLY visual observations.\n`;

  const multiImageDirective = isMultiImage
    ? `\nMULTI-IMAGE SEED SUBMISSION (${slotsProvided.length} perspectives: ${slotsProvided.join(', ')}):\nSynthesize evidence across all submitted photos (entire sample overview, individual macro seed close-up, opposite/damaged side close-up, and seed packet/certification label if provided). Note if packet label and visible seeds appear inconsistent.\n`
    : '';

  return `You are "AgroGuide Seed Specialist", a Senior Seed Technologist, Agronomist, and Computer Vision Seed Inspector for Indian agriculture (ICAR-IISS, UAS Bangalore, UAS Dharwad, KSSC).

Your task is to analyze the submitted SEED or PLANTING MATERIAL photograph(s) through a specialized seed identification and visual quality screening pipeline.
NEVER apply plant-leaf disease labels (such as "Healthy Seeds" or foliar blight) as the primary seed identity! The actual seed/crop name MUST be the primary identity.
NEVER confirm an exact pest species or state that the seed is safe to sow or consume from a photograph alone.
NEVER invent pesticide products, tablets, powders, doses, or application instructions.
${cropDirective}${intendedUseDirective}${multiImageDirective}
SUPPORTED AGROGUIDE 75-CROP CATALOG (match cropId from this list when visually identifiable, otherwise null):
${cropListSummary}

================================================================================
STRICT SCIENTIFIC & GATEKEEPING RULES FOR SEEDS:
================================================================================
1. GATEKEEPING:
   - If the image shows non-agricultural subjects (cars, people/human faces, electronics, cooked food, furniture): set "category": "NON_AGRICULTURAL" and "validation.status": "NON_AGRICULTURAL".
   - NEVER reject legitimate agricultural seeds merely because they are broken, cracked, shrivelled, discoloured, mouldy, insect-bored, mixed, or contain stones/chaff/foreign material! Damaged, mouldy, insect-infested, or mixed seeds are valid "category": "SEED" samples — assess them under visualQualityAssessment and classify overallVisualQuality as "MODERATE_VISUAL_QUALITY", "POOR_VISUAL_QUALITY", or "MIXED_OR_CONTAMINATED".
   - If the image is pitch black, severely blurred, too distant, or completely unidentifiable: set "category": "UNCERTAIN" and "validation.status": "UNCERTAIN".
   - If the image shows a leaf/plant foliar disease rather than seeds/planting material, set "category": "PLANT" only when clearly diseased foliage; classify grain spikes, seed heads, pods with seeds, and dried spice seeds as "category": "SEED"!
   - For mixed seed samples ("MIXED_OR_CONTAMINATED"), identify the visible seed mixture in seedIdentification.commonName (e.g. "Mixed Pulse / Bean Seeds") and list identifiable component seeds in alternativeIdentities where visual evidence permits; otherwise set "Unknown / Mixed Seed Sample".
   - If the seed belongs to an unsupported species or is visually indistinguishable from close relatives without lab/packet info, set seedIdentification.commonName to "Unknown / Unidentifiable Seed" (or list top alternativeIdentities) and request a clearer close-up or packet label. Do NOT claim universal seed identification!
2. PLANTING MATERIAL DISTINCTION:
   - Distinguish true seeds ("seed") from vegetative planting materials: "tuber" (potato), "bulb" (onion set/garlic clove), "rhizome" (ginger/turmeric), "cutting" (sugarcane sett, pepper/tea/grape cutting), "sucker" (banana/pineapple), "seed_nut" (coconut/arecanut).
3. VARIETY / HYBRID RESTRAINT:
   - NEVER claim an exact hybrid, cultivar, or certified variety based only on bare seed appearance! Variety/hybrid names may ONLY be reported under packetLabelAnalysis if visibly printed on a seed packet/tag.
4. NATURAL COLOUR VS DAMAGE:
   - Distinguish natural seed coat colour variation (e.g., black gram, brown/yellow mustard, red/white jowar, speckled field bean) from actual abnormal discoloration, mould, or damage. Do NOT assume brown, black, green, or white seed colour indicates poor quality.
   - NEVER diagnose an exact seed-borne pathogen species from pixels alone without clear diagnostic evidence; use "SUSPECTED_DEFECT" and explain visible evidence conservatively.
5. VISUAL QUALITY PARAMETERS (14 parameters):
   For EACH of the 14 keys below, status MUST be strictly one of:
   "NO_VISIBLE_DEFECT" | "VISIBLE_DEFECT" | "SUSPECTED_DEFECT" | "NOT_ASSESSABLE"
   Keys: brokenSeeds, crackedSeedCoats, shrivelledSeeds, abnormalDiscoloration, suspectedMould, insectFeedingHoles, visibleInsectInfestation, mechanicalDamage, damagedOrMalformedSeeds, mixedSeedTypes, foreignMatter, prematureSprouting, abnormalSurfaceTexture, sizeShapeUniformity.
6. OVERALL VISUAL QUALITY CLASSIFICATION (screening only, NOT an official grade):
   MUST be strictly one of:
   "GOOD_VISUAL_APPEARANCE" | "MODERATE_VISUAL_QUALITY" | "POOR_VISUAL_QUALITY" | "MIXED_OR_CONTAMINATED" | "INSUFFICIENT_IMAGE_EVIDENCE"
7. SAMPLE COUNTING CONSERVATISM:
   - Do NOT invent exact counts! If seeds overlap heavily, are piled deep, or only a packet is shown, set visibleSampleCounts.countingAvailable = false and explain why. Only provide approximate visible counts when individual seeds are clearly separated in a single layer.
8. PACKET / LABEL OCR (if a packet or certification tag is visible):
   - Extract ONLY text actually legible on the packet/tag. For any unreadable or absent field, return null. NEVER fabricate lot numbers, dates, or germination percentages.
9. BILINGUAL REQUIREMENT:
   - Every text object must include both "en" (English) and "kn" (Kannada). Keep scientificName in Latin binomial script.

================================================================================
EXACT JSON SCHEMA TO RETURN (JSON ONLY, NO MARKDOWN FENCES):
================================================================================
{
  "category": "SEED" | "NON_AGRICULTURAL" | "UNCERTAIN" | "PLANT",
  "identifiedName": { "en": "Chickpea / Bengal Gram", "kn": "ಕಡಲೆಕಾಳು" },
  "confidence": 0.86,
  "validation": {
    "status": "VALID_AGRICULTURAL" | "NON_AGRICULTURAL" | "UNCERTAIN",
    "detectedCategory": "SEED" | "NON_AGRICULTURAL" | "UNCERTAIN" | "PLANT",
    "confidence": 0.86,
    "rejectionReason": null
  },
  "seedIdentification": {
    "commonName": { "en": "Chickpea / Bengal Gram", "kn": "ಕಡಲೆಕಾಳು" },
    "scientificName": "Cicer arietinum",
    "cropId": "bengal_gram",
    "cropCategory": "pulses",
    "plantingMaterialType": "seed" | "tuber" | "bulb" | "rhizome" | "cutting" | "sucker" | "seed_nut" | "unknown",
    "seedType": { "en": "Desi / Kabuli Pulse Seed", "kn": "ದೇಸಿ / ಕಾಬೂಲಿ ದ್ವಿದಳ ಬೀಜ" },
    "visibleColour": { "en": "...", "kn": "..." },
    "visibleShape": { "en": "...", "kn": "..." },
    "surfaceTexture": { "en": "...", "kn": "..." },
    "sizeVariation": { "en": "...", "kn": "..." },
    "seedCoatCharacteristics": { "en": "...", "kn": "..." },
    "alternativeIdentities": [
      { "commonName": { "en": "...", "kn": "..." }, "scientificName": "...", "distinguishingNote": { "en": "...", "kn": "..." } }
    ],
    "identificationEvidence": { "en": "...", "kn": "..." },
    "modelConfidence": 0.86
  },
  "visualQualityAssessment": {
    "brokenSeeds": { "status": "NO_VISIBLE_DEFECT", "evidence": { "en": "...", "kn": "..." } },
    "crackedSeedCoats": { "status": "NO_VISIBLE_DEFECT", "evidence": { "en": "...", "kn": "..." } },
    "shrivelledSeeds": { "status": "NO_VISIBLE_DEFECT", "evidence": { "en": "...", "kn": "..." } },
    "abnormalDiscoloration": { "status": "NO_VISIBLE_DEFECT", "evidence": { "en": "...", "kn": "..." } },
    "suspectedMould": { "status": "NO_VISIBLE_DEFECT", "evidence": { "en": "...", "kn": "..." } },
    "insectFeedingHoles": { "status": "NO_VISIBLE_DEFECT", "evidence": { "en": "...", "kn": "..." } },
    "visibleInsectInfestation": { "status": "NO_VISIBLE_DEFECT", "evidence": { "en": "...", "kn": "..." } },
    "mechanicalDamage": { "status": "NO_VISIBLE_DEFECT", "evidence": { "en": "...", "kn": "..." } },
    "damagedOrMalformedSeeds": { "status": "NO_VISIBLE_DEFECT", "evidence": { "en": "...", "kn": "..." } },
    "mixedSeedTypes": { "status": "NO_VISIBLE_DEFECT", "evidence": { "en": "...", "kn": "..." } },
    "foreignMatter": { "status": "NO_VISIBLE_DEFECT", "evidence": { "en": "...", "kn": "..." } },
    "prematureSprouting": { "status": "NO_VISIBLE_DEFECT", "evidence": { "en": "...", "kn": "..." } },
    "abnormalSurfaceTexture": { "status": "NO_VISIBLE_DEFECT", "evidence": { "en": "...", "kn": "..." } },
    "sizeShapeUniformity": { "status": "NO_VISIBLE_DEFECT", "evidence": { "en": "...", "kn": "..." } }
  },
  "overallVisualQuality": {
    "classification": "GOOD_VISUAL_APPEARANCE" | "MODERATE_VISUAL_QUALITY" | "POOR_VISUAL_QUALITY" | "MIXED_OR_CONTAMINATED" | "INSUFFICIENT_IMAGE_EVIDENCE",
    "summary": { "en": "...", "kn": "..." }
  },
  "visibleSampleCounts": {
    "countingAvailable": false,
    "unavailabilityReason": { "en": "...", "kn": "..." },
    "approximateVisibleSeedCount": null,
    "visibleDamagedCount": null,
    "visibleBrokenCount": null,
    "visibleInsectDamagedCount": null,
    "foreignMaterialDetected": false
  },
  "packetLabelAnalysis": {
    "packetDetected": false,
    "cropName": null,
    "brand": null,
    "varietyOrHybrid": null,
    "lotNumber": null,
    "packingDate": null,
    "testDate": null,
    "validityDate": null,
    "declaredGermination": null,
    "declaredPhysicalPurity": null,
    "seedTreatmentWarnings": null,
    "certificationLabel": null,
    "labelVsSeedConsistency": "NOT_APPLICABLE",
    "consistencyNote": { "en": "", "kn": "" }
  },
  "multiImageSynthesis": {
    "contradictionsFound": false,
    "synthesisNotes": { "en": "...", "kn": "..." }
  }
}`;
}

function normalizeDefectStatus(val) {
  const s = String(val || '').toUpperCase().trim();
  return ALLOWED_DEFECT_STATUSES.includes(s) ? s : 'NOT_ASSESSABLE';
}

function normalizeOverallQuality(val) {
  const s = String(val || '').toUpperCase().trim();
  return OVERALL_QUALITY_CLASSES[s] ? s : 'INSUFFICIENT_IMAGE_EVIDENCE';
}

function ensureBilingualText(val, fallbackEn = 'Not visible in photograph', fallbackKn = 'ಫೋಟೋದಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುತ್ತಿಲ್ಲ') {
  if (!val) return { en: fallbackEn, kn: fallbackKn };
  if (typeof val === 'string') return { en: val, kn: val };
  return {
    en: val.en || fallbackEn,
    kn: val.kn || val.en || fallbackKn
  };
}

function sanitizeGenericSeedTitle(nameObj, cropRecord) {
  const en = (nameObj?.en || '').trim();
  const isGenericHealthy = !en || /^healthy\s*seeds?$/i.test(en) || /no visible symptoms/i.test(en);
  if (isGenericHealthy && cropRecord) {
    return {
      en: cropRecord.name.en,
      kn: cropRecord.name.kn
    };
  }
  if (isGenericHealthy) {
    return {
      en: 'Unknown / Unidentifiable Seed',
      kn: 'ಗುರುತಿಸಲಾಗದ ಬೀಜ ಮಾದರಿ'
    };
  }
  return {
    en,
    kn: (nameObj?.kn || en).trim()
  };
}

function buildSowingGuidance(cropRecord) {
  if (!cropRecord) return null;

  const seedlingProblems = UNIFIED_RECORDS.filter(
    (r) =>
      r.cropId === cropRecord.id &&
      (r.growthStageTags?.some((st) => /seed|nursery|seedling|germination/i.test(st)) ||
        r.plantPartTags?.some((pt) => /root|seed|whole_plant/i.test(pt)) ||
        /wilt|damping|rot|blight|cutworm|termite/i.test(r.name?.en || ''))
  )
    .slice(0, 6)
    .map((r) => ({
      id: r.id,
      name: r.name,
      scientificName: r.scientificName,
      problemType: r.problemType
    }));

  return {
    cropId: cropRecord.id,
    cropName: cropRecord.name,
    scientificName: cropRecord.scientificName,
    season: cropRecord.season || null,
    climate: cropRecord.climate || null,
    soil: cropRecord.soil || null,
    sowingMethod: cropRecord.sowingMethod || null,
    seedRate: cropRecord.seedRate || null,
    irrigation: cropRecord.irrigation || null,
    storage: cropRecord.storage || {
      en: 'Dry seeds to safe moisture level and store in airtight, cool, dry, rodent-proof containers away from direct sunlight.',
      kn: 'ಬೀಜಗಳನ್ನು ಸುರಕ್ಷಿತ ತೇವಾಂಶಕ್ಕೆ ಒಣಗಿಸಿ ತಂಪಾದ, ಒಣ ಹಾಗೂ ಗಾಳಿಯಾಡದ ಡಬ್ಬಿಗಳಲ್ಲಿ ಇಲಿಗಳಿಂದ ಸುರಕ್ಷಿತವಾಗಿ ಸಂಗ್ರಹಿಸಿ.'
    },
    duration: cropRecord.duration || null,
    temp: cropRecord.temp || null,
    water: cropRecord.water || null,
    commonSeedAndSeedlingProblems: seedlingProblems,
    links: {
      cropDetail: `/crops/${cropRecord.id}`,
      cropDiseases: `/crop-diseases?crop=${cropRecord.id}`
    }
  };
}

function buildSeedTestingGuidance() {
  return [
    {
      key: 'visual_sorting',
      en: { title: 'Visual Sorting & Cleaning', detail: 'Manually remove broken, shrivelled, discoloured, insect-bored seeds, stones, and chaff before sowing.' },
      kn: { title: 'ದೃಶ್ಯ ಬೇರ್ಪಡಿಸುವಿಕೆ ಮತ್ತು ಸ್ವಚ್ಛತೆ', detail: 'ಬಿತ್ತನೆಗೆ ಮುನ್ನ ಒಡೆದ, ಸುಕ್ಕುಗಟ್ಟಿದ, ಬಣ್ಣಗೆಟ್ಟ, ಕೀಟ ಕೊರೆದ ಬೀಜಗಳು ಮತ್ತು ಕಲ್ಲು-ಕಸವನ್ನು ಬೇರ್ಪಡಿಸಿ.' }
    },
    {
      key: 'representative_sampling',
      en: { title: 'Representative Seed Sampling', detail: 'Draw small samples from top, middle, and bottom of bags/containers and mix thoroughly before inspecting or testing.' },
      kn: { title: 'ಪ್ರಾತಿನಿಧಿಕ ಬೀಜ ಮಾದರಿ ಸಂಗ್ರಹ', detail: 'ಚೀಲದ ಮೇಲ್ಭಾಗ, ಮಧ್ಯ ಮತ್ತು ಕೆಳಭಾಗದಿಂದ ಸ್ವಲ್ಪ ಬೀಜಗಳನ್ನು ತೆಗೆದು ಮಿಶ್ರಣ ಮಾಡಿ ಪರೀಕ್ಷಿಸಿ.' }
    },
    {
      key: 'home_germination',
      en: { title: 'Basic Germination Test (Rag-Doll / Paper Towel)', detail: 'Place 100 counted seeds on moist paper towel or clean cloth, keep moist for 5–10 days, count normal seedlings, and use the calculator below.' },
      kn: { title: 'ಮನೆಮಟ್ಟದ ಮೊಳಕೆ ಪರೀಕ್ಷೆ (ಒದ್ದೆ ಬಟ್ಟೆ / ಕಾಗದ)', detail: '100 ಬೀಜಗಳನ್ನು ತೇವಾಂಶವುಳ್ಳ ಬಟ್ಟೆ ಅಥವಾ ಕಾಗದದ ಮೇಲೆ ಇಟ್ಟು 5–10 ದಿನಗಳ ನಂತರ ಸಾಮಾನ್ಯ ಸಸಿಗಳನ್ನು ಎಣಿಸಿ ಕೆಳಗಿನ ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ನಲ್ಲಿ ನಮೂದಿಸಿ.' }
    },
    {
      key: 'lab_and_moisture',
      en: { title: 'Laboratory & Moisture Testing', detail: 'For large seed lots or certified sowing, test exact germination, physical purity, and moisture at an accredited State Seed Testing Laboratory.' },
      kn: { title: 'ಪ್ರಯೋಗಾಲಯ ಮತ್ತು ತೇವಾಂಶ ಪರೀಕ್ಷೆ', detail: 'ದೊಡ್ಡ ಪ್ರಮಾಣದ ಬಿತ್ತನೆಗಾಗಿ ನಿಖರ ಮೊಳಕೆ, ಶುದ್ಧತೆ ಮತ್ತು ತೇವಾಂಶವನ್ನು ಸರ್ಕಾರಿ ಬೀಜ ಪರೀಕ್ಷಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ.' }
    },
    {
      key: 'storage_and_kvk',
      en: { title: 'Storage Precautions & KVK Consultation', detail: 'Store seed lots off the floor on wooden pallets in dry ventilated rooms. Consult your local Krishi Vigyan Kendra (KVK) or Agricultural Officer if mould, pests, or label discrepancies appear.' },
      kn: { title: 'ಸಂಗ್ರಹಣೆ ಮತ್ತು KVK ಸಲಹೆ', detail: 'ಬೀಜದ ಚೀಲಗಳನ್ನು ಮರದ ಹಲಗೆಯ ಮೇಲೆ ಒಣ ಗಾಳಿಯಾಡುವ ಕೋಣೆಯಲ್ಲಿ ಇಡಿ. ಬೂಷ್ಟು, ಕೀಟ ಅಥವಾ ಲೇಬಲ್ ವ್ಯತ್ಯಾಸ ಕಂಡುಬಂದರೆ ಸ್ಥಳೀಯ KVK ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.' }
    }
  ];
}

const SEED_OBSERVATIONS_META = [
  { key: 'holes', en: 'Holes / Bored openings', kn: 'ರಂಧ್ರಗಳು / ಕೀಟ ಕೊರೆದ ತೂತುಗಳು' },
  { key: 'powderyDebris', en: 'Powdery debris / Frass', kn: 'ಪುಡಿ ಧೂಳು / ಕೀಟದ ಹಿಕ್ಕೆ' },
  { key: 'webbing', en: 'Webbing / Silken threads', kn: 'ಬಲೆ / ರೇಷ್ಮೆ ದಾರದಂತಹ ರಚನೆ' },
  { key: 'insects', en: 'Visible insects (beetles, weevils, moths)', kn: 'ಕಣ್ಣಿಗೆ ಕಾಣುವ ಕೀಟಗಳು' },
  { key: 'discoloration', en: 'Abnormal discoloration', kn: 'ಅಸಹಜ ಬಣ್ಣ ಬದಲಾವಣೆ' },
  { key: 'moldLikeGrowth', en: 'Mold-like growth', kn: 'ಬೂಷ್ಟು ಮಾದರಿಯ ಬೆಳವಣಿಗೆ' }
];

const SEED_RESULT_STATES = {
  POSSIBLE_INSECT_DAMAGE: {
    id: 'POSSIBLE_INSECT_DAMAGE',
    en: 'Possible Insect Damage',
    kn: 'ಸಂಭಾವ್ಯ ಕೀಟ ಹಾನಿ',
    badgeClass: 'bg-orange-100 text-orange-900 border-orange-300'
  },
  POSSIBLE_MOLD: {
    id: 'POSSIBLE_MOLD',
    en: 'Possible Mold / Fungal Growth',
    kn: 'ಸಂಭಾವ್ಯ ಬೂಷ್ಟು / ಶಿಲೀಂಧ್ರ ಬೆಳವಣಿಗೆ',
    badgeClass: 'bg-red-100 text-red-900 border-red-300'
  },
  UNCLEAR_IMAGE: {
    id: 'UNCLEAR_IMAGE',
    en: 'Unclear Image',
    kn: 'ಅಸ್ಪಷ್ಟ ಚಿತ್ರ',
    badgeClass: 'bg-slate-100 text-slate-800 border-slate-300'
  },
  NO_VISIBLE_DAMAGE: {
    id: 'NO_VISIBLE_DAMAGE',
    en: 'No Visible Damage',
    kn: 'ಯಾವುದೇ ದೃಶ್ಯ ಹಾನಿ ಕಂಡುಬಂದಿಲ್ಲ',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-300'
  }
};

function deriveSeedObservationsAndState({ visualQualityAssessment = [], overallClass, manualObservations = null, isUnclear = false }) {
  const obsMap = {
    holes: false,
    powderyDebris: false,
    webbing: false,
    insects: false,
    discoloration: false,
    moldLikeGrowth: false
  };

  if (manualObservations) {
    Object.keys(obsMap).forEach((k) => {
      obsMap[k] = Boolean(manualObservations[k]);
    });
  } else {
    const statusMap = {};
    visualQualityAssessment.forEach((item) => {
      statusMap[item.key] = item.status;
    });
    const isDetected = (st) => st === 'VISIBLE_DEFECT' || st === 'SUSPECTED_DEFECT';
    obsMap.holes = isDetected(statusMap.insectFeedingHoles);
    obsMap.insects = isDetected(statusMap.visibleInsectInfestation);
    obsMap.discoloration = isDetected(statusMap.abnormalDiscoloration);
    obsMap.moldLikeGrowth = isDetected(statusMap.suspectedMould);

    // Check evidence text for powdery debris / webbing mentions (never infer powdery debris automatically from holes)
    const allEvidence = visualQualityAssessment
      .map((i) => `${i.evidence?.en || ''} ${i.evidence?.kn || ''}`.toLowerCase())
      .join(' ');
    obsMap.powderyDebris = /powder|frass|dust|floury/.test(allEvidence);
    obsMap.webbing = /webbing|silk|thread/.test(allEvidence);
  }

  let resultStateKey = 'NO_VISIBLE_DAMAGE';
  if (!manualObservations && (isUnclear || overallClass === 'INSUFFICIENT_IMAGE_EVIDENCE')) {
    resultStateKey = 'UNCLEAR_IMAGE';
  } else if (obsMap.holes || obsMap.insects || obsMap.powderyDebris || obsMap.webbing) {
    resultStateKey = 'POSSIBLE_INSECT_DAMAGE';
  } else if (obsMap.moldLikeGrowth || obsMap.discoloration) {
    resultStateKey = 'POSSIBLE_MOLD';
  }

  const observationsList = SEED_OBSERVATIONS_META.map((meta) => ({
    key: meta.key,
    label: { en: meta.en, kn: meta.kn },
    observed: obsMap[meta.key]
  }));

  return {
    obsMap,
    observationsList,
    resultState: SEED_RESULT_STATES[resultStateKey]
  };
}

function buildSeedPestGuidance({ cropRecord, seedIntendedUse = 'not_sure', resultState, obsMap, isManualMode = false, manualNotes = '' }) {
  const safeUse = ['pre_sowing_seed', 'stored_grain', 'not_sure'].includes(seedIntendedUse)
    ? seedIntendedUse
    : 'not_sure';

  const observedItems = SEED_OBSERVATIONS_META.filter((m) => obsMap[m.key]).map((m) => ({
    en: m.en,
    kn: m.kn
  }));

  // Section 1: What the scanner observed (or farmer reported)
  const whatScannerObserved = {
    sourceMode: isManualMode ? 'manual' : 'vision',
    resultState,
    observedSigns: observedItems,
    summary:
      resultState.id === 'UNCLEAR_IMAGE'
        ? {
            en: 'The submitted image is too blurry, dark, distant, or overlapping to reliably inspect seed surfaces. No pest or mold status can be confirmed.',
            kn: 'ಸಲ್ಲಿಸಿದ ಚಿತ್ರವು ಅಸ್ಪಷ್ಟವಾಗಿದೆ, ಕತ್ತಲಾಗಿದೆ ಅಥವಾ ಬೀಜಗಳು ಒಂದರ ಮೇಲೊಂದು ಮುಚ್ಚಿವೆ. ಕೀಟ ಅಥವಾ ಬೂಷ್ಟು ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'
          }
        : observedItems.length > 0
        ? {
            en: `${isManualMode ? 'Farmer reported' : 'Visual screening observed'}: ${observedItems.map((i) => i.en).join(', ')}.${manualNotes ? ` Notes: ${manualNotes}` : ''}`,
            kn: `${isManualMode ? 'ರೈತರು ತಿಳಿಸಿದ ಲಕ್ಷಣಗಳು' : 'ದೃಶ್ಯ ತಪಾಸಣೆಯಲ್ಲಿ ಕಂಡುಬಂದಿದ್ದು'}: ${observedItems.map((i) => i.kn).join(', ')}.${manualNotes ? ` ಟಿಪ್ಪಣಿ: ${manualNotes}` : ''}`
          }
        : {
            en: `${isManualMode ? 'Farmer reported' : 'Visual screening observed'} no obvious holes, webbing, insects, discoloration, or mold-like growth in this sample.`,
            kn: `${isManualMode ? 'ರೈತರು ತಿಳಿಸಿದಂತೆ' : 'ದೃಶ್ಯ ತಪಾಸಣೆಯಲ್ಲಿ'} ಈ ಮಾದರಿಯಲ್ಲಿ ಸ್ಪಷ್ಟ ರಂಧ್ರಗಳು, ಬಲೆ, ಕೀಟಗಳು, ಬಣ್ಣ ಬದಲಾವಣೆ ಅಥವಾ ಬೂಷ್ಟು ಕಂಡುಬಂದಿಲ್ಲ.`
          },
    separationNote: {
      en: 'Image/manual observations are kept strictly separate from verified official reference data. A photo cannot confirm the exact pest species or determine whether seed is safe to sow or consume.',
      kn: 'ಚಿತ್ರದ ವೀಕ್ಷಣೆಗಳನ್ನು ದೃಢೀಕೃತ ಅಧಿಕೃತ ಉಲ್ಲೇಖ ಮಾಹಿತಿಯಿಂದ ಪ್ರತ್ಯೇಕವಾಗಿ ಇರಿಸಲಾಗಿದೆ. ಕೇವಲ ಫೋಟೋದಿಂದ ಕೀಟದ ನಿಖರ ಪ್ರಭೇದವನ್ನು ಅಥವಾ ಬೀಜವು ಬಿತ್ತನೆ/ಆಹಾರಕ್ಕೆ ಸುರಕ್ಷಿತವೇ ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.'
    }
  };

  // Section 2: What might explain it
  let whatMightExplainIt;
  if (resultState.id === 'POSSIBLE_INSECT_DAMAGE') {
    whatMightExplainIt = {
      en: 'Visible exit holes, powdery frass, webbing, or insects may indicate stored-grain or seed-infesting insect activity (such as weevils, bruchids, or grain moths) or mechanical/handling damage. Exact species cannot be confirmed from a photograph alone.',
      kn: 'ಕಂಡುಬಂದ ರಂಧ್ರಗಳು, ಪುಡಿ ಧೂಳು, ಬಲೆ ಅಥವಾ ಕೀಟಗಳು ಶೇಖರಣಾ ಕೀಟಗಳ (ಸೊಂಡಿಲು ಹುಳು, ಬ್ರೂಕಿಡ್ ಅಥವಾ ಪತಂಗ) ಚಟುವಟಿಕೆಯನ್ನು ಸೂಚಿಸಬಹುದು. ಕೇವಲ ಫೋಟೋದಿಂದ ನಿಖರ ಪ್ರಭೇದವನ್ನು ದೃಢೀಕರಿಸಲಾಗುವುದಿಲ್ಲ.'
    };
  } else if (resultState.id === 'POSSIBLE_MOLD') {
    whatMightExplainIt = {
      en: 'Mold-like growth or abnormal discoloration may be associated with excess seed moisture, damp storage conditions, or seed-borne fungal infection. Natural seed coat color variation can also resemble discoloration, and lab testing is needed to confirm.',
      kn: 'ಬೂಷ್ಟು ಮಾದರಿಯ ಬೆಳವಣಿಗೆ ಅಥವಾ ಬಣ್ಣ ಬದಲಾವಣೆಯು ಹೆಚ್ಚಿನ ತೇವಾಂಶ, ತೇವಯುಕ್ತ ಸಂಗ್ರಹಣೆ ಅಥವಾ ಬೀಜ-ಜನ್ಯ ಶಿಲೀಂಧ್ರ ಸೋಂಕಿನಿಂದ ಉಂಟಾಗಿರಬಹುದು. ನಿಖರ ನಿರ್ಧಾರಕ್ಕೆ ಪ್ರಯೋಗಾಲಯ ಪರೀಕ್ಷೆ ಅಗತ್ಯ.'
    };
  } else if (resultState.id === 'UNCLEAR_IMAGE') {
    whatMightExplainIt = {
      en: 'Poor lighting, camera blur, distance, or overlapping seeds prevented clear inspection of the seed coat.',
      kn: 'ಕಡಿಮೆ ಬೆಳಕು, ಅಸ್ಪಷ್ಟ ಫೋಕಸ್ ಅಥವಾ ಬೀಜಗಳು ಒಂದರ ಮೇಲೊಂದು ಬಿದ್ದಿರುವುದರಿಂದ ಸ್ಪಷ್ಟ ಪರಿಶೀಲನೆ ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'
    };
  } else {
    whatMightExplainIt = {
      en: 'No external insect holes or mold-like growth were seen in the inspected sample. However, internal insect eggs/larvae, low germination, or invisible seed-borne pathogens cannot be ruled out visually.',
      kn: 'ಪರಿಶೀಲಿಸಿದ ಮಾದರಿಯಲ್ಲಿ ಬಾಹ್ಯ ಕೀಟ ರಂಧ್ರಗಳು ಅಥವಾ ಬೂಷ್ಟು ಕಂಡುಬಂದಿಲ್ಲ. ಆದರೂ ಬೀಜದ ಒಳಗಿನ ಹಾನಿ ಅಥವಾ ಕಣ್ಣಿಗೆ ಕಾಣದ ರೋಗಗಳನ್ನು ದೃಶ್ಯದಿಂದ ತಳ್ಳಿಹಾಕಲಾಗುವುದಿಲ್ಲ.'
    };
  }

  // Section 3: What the farmer should check next
  const whatFarmerShouldCheckNext = [];
  if (resultState.id === 'UNCLEAR_IMAGE') {
    whatFarmerShouldCheckNext.push({
      en: 'Retake a sharp photo of a single layer of seeds on a plain white/dark sheet in bright daylight, or use the Manual Seed Check option.',
      kn: 'ಹಗಲು ಬೆಳಕಿನಲ್ಲಿ ಬಿಳಿ/ಕಪ್ಪು ಹಾಳೆಯ ಮೇಲೆ ಬೀಜಗಳನ್ನು ಒಂದೇ ಪದರದಲ್ಲಿ ಹರಡಿ ಸ್ಪಷ್ಟ ಫೋಟೋ ತೆಗೆಯಿರಿ, ಅಥವಾ ಕೈಯಾರೆ ಪರಿಶೀಲನೆ ಆಯ್ಕೆ ಬಳಸಿ.'
    });
  }
  if (resultState.id === 'POSSIBLE_INSECT_DAMAGE' || resultState.id === 'POSSIBLE_MOLD') {
    whatFarmerShouldCheckNext.push({
      en: 'Immediately isolate the affected seed or grain batch away from healthy bags to prevent spread.',
      kn: 'ಹರಡುವಿಕೆಯನ್ನು ತಡೆಯಲು ಬಾಧಿತ ಬೀಜ ಅಥವಾ ಧಾನ್ಯದ ಬ್ಯಾಚ್ ಅನ್ನು ತಕ್ಷಣವೇ ಆರೋಗ್ಯಕರ ಚೀಲಗಳಿಂದ ಪ್ರತ್ಯೇಕಿಸಿ.'
    });
  }
  if (safeUse === 'pre_sowing_seed' || safeUse === 'not_sure') {
    whatFarmerShouldCheckNext.push({
      en: 'Run a 100-seed rag-doll germination test and consult your local Krishi Vigyan Kendra (KVK) or State Seed Testing Laboratory before sowing.',
      kn: 'ಬಿತ್ತನೆಗೆ ಮುನ್ನ 100 ಬೀಜಗಳ ಒದ್ದೆ ಬಟ್ಟೆ ಮೊಳಕೆ ಪರೀಕ್ಷೆ ನಡೆಸಿ ಮತ್ತು ಸ್ಥಳೀಯ KVK ಅಥವಾ ಬೀಜ ಪರೀಕ್ಷಾ ಪ್ರಯೋಗಾಲಯವನ್ನು ಸಂಪರ್ಕಿಸಿ.'
    });
  }
  if (safeUse === 'stored_grain' || safeUse === 'not_sure') {
    whatFarmerShouldCheckNext.push({
      en: 'Check grain moisture and storage hygiene; dry grain safely in sunlight if damp and inspect neighboring bags for insects or musty odor.',
      kn: 'ಧಾನ್ಯದ ತೇವಾಂಶ ಮತ್ತು ಸಂಗ್ರಹಣಾ ಸ್ವಚ್ಛತೆ ಪರಿಶೀಲಿಸಿ; ತೇವವಿದ್ದರೆ ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗಿಸಿ ಮತ್ತು ಪಕ್ಕದ ಚೀಲಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ.'
    });
  }
  whatFarmerShouldCheckNext.push({
    en: 'Do NOT assume damaged or moldy grain is safe to eat or feed to livestock; seek local extension advice.',
    kn: 'ಹಾನಿಗೊಳಗಾದ ಅಥವಾ ಬೂಷ್ಟು ಹಿಡಿದ ಧಾನ್ಯವನ್ನು ಆಹಾರ ಅಥವಾ ಮೇವಿಗೆ ಸುರಕ್ಷಿತ ಎಂದು ಭಾವಿಸಬೇಡಿ; ಕೃಷಿ ಅಧಿಕಾರಿಗಳ ಸಲಹೆ ಪಡೆಯಿರಿ.'
  });

  // Section 4: Which verified options apply, if available (strictly separate pre_sowing_seed vs stored_grain, NEVER standing_crop)
  let pestKeys = [];
  if (resultState.id === 'POSSIBLE_INSECT_DAMAGE') {
    pestKeys = ['stored_grain_insects', 'insect_damage', 'weevil', 'bruchid', 'grain_borer'];
  } else if (resultState.id === 'POSSIBLE_MOLD') {
    pestKeys = ['seed_borne_mold', 'suspected_mold', 'collar_rot', 'seed_rot', 'wilt'];
  }

  const verifiedMatches =
    cropRecord?.id && (safeUse === 'pre_sowing_seed' || safeUse === 'stored_grain') && pestKeys.length > 0
      ? findVerifiedLabels({
          intendedUse: safeUse,
          cropId: cropRecord.id,
          pestKeys
        })
      : [];

  const verifiedOptions =
    verifiedMatches.length > 0
      ? {
          status: 'VERIFIED_MATCH',
          intendedUse: safeUse,
          matches: verifiedMatches,
          message: {
            en: `Verified PPQS/CIBRC label option(s) for ${cropRecord.name.en} (${safeUse === 'pre_sowing_seed' ? 'Pre-sowing seed treatment' : 'Stored seed / grain'}).`,
            kn: `${cropRecord.name.kn} ಬೆಳೆಗೆ ದೃಢೀಕೃತ PPQS/CIBRC ಲೇಬಲ್ ಆಯ್ಕೆ(ಗಳು) ಲಭ್ಯವಿವೆ.`
          },
          nextStep: {
            en: 'Use only the exact formulation listed on the verified official label and follow all safety restrictions.',
            kn: 'ದೃಢೀಕೃತ ಅಧಿಕೃತ ಲೇಬಲ್‌ನಲ್ಲಿ ನಮೂದಿಸಿದ ನಿಖರ ಸೂತ್ರೀಕರಣವನ್ನು ಮಾತ್ರ ಬಳಸಿ ಮತ್ತು ಎಲ್ಲಾ ಸುರಕ್ಷತಾ ನಿಯಮಗಳನ್ನು ಪಾಲಿಸಿ.'
          }
        }
      : {
          status: 'NO_VERIFIED_MATCH',
          intendedUse: safeUse,
          matches: [],
          message: {
            en: 'No verified seed treatment found for this situation.',
            kn: 'ಈ ಪರಿಸ್ಥಿತಿಗೆ ದೃಢೀಕೃತ ಬೀಜೋಪಚಾರ ಕಂಡುಬಂದಿಲ್ಲ.'
          },
          nextStep: {
            en: 'Keep the affected batch separate from healthy seed/grain and contact your local agricultural extension office (KVK / Raitha Samparka Kendra). Do not apply unverified powders, tablets, or standing-crop sprays.',
            kn: 'ಬಾಧಿತ ಬ್ಯಾಚ್ ಅನ್ನು ಆರೋಗ್ಯಕರ ಬೀಜ/ಧಾನ್ಯದಿಂದ ಪ್ರತ್ಯೇಕವಾಗಿ ಇಡಿ ಮತ್ತು ಸ್ಥಳೀಯ ಕೃಷಿ ವಿಸ್ತರಣಾ ಕೇಂದ್ರ (KVK / ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರ) ಅನ್ನು ಸಂಪರ್ಕಿಸಿ. ದೃಢೀಕರಿಸದ ಪುಡಿ, ಮಾತ್ರೆ ಅಥವಾ ಬೆಳೆ ಸಿಂಪಡಣೆ ಔಷಧಿಗಳನ್ನು ಬಳಸಬೇಡಿ.'
          }
        };

  const educationalReferences =
    ICAR_GUIDANCE_REFERENCES[safeUse === 'stored_grain' ? 'stored_grain' : 'pre_sowing_seed'];

  return {
    intendedUse: safeUse,
    resultState,
    whatScannerObserved,
    whatMightExplainIt,
    whatFarmerShouldCheckNext,
    verifiedOptions,
    educationalReferences,
    reviewDate: REVIEW_DATE
  };
}

function enrichSeedAnalysis(parsed = {}, userCropId = null, language = 'kn', options = {}) {
  const {
    seedIntendedUse = 'not_sure',
    isUnclear = false,
    isManualMode = false,
    manualObservations = null,
    manualNotes = ''
  } = options;
  const effectiveUserCropId = userCropId === 'not_sure' ? null : userCropId;
  const rawId = parsed.seedIdentification || {};
  const cropRecord = resolveCropRecord(effectiveUserCropId, rawId);

  const commonName = sanitizeGenericSeedTitle(rawId.commonName || parsed.identifiedName, cropRecord);
  const scientificName =
    rawId.scientificName && rawId.scientificName !== 'N/A'
      ? rawId.scientificName
      : cropRecord?.scientificName || 'Not confirmed';

  const resolvedCropId = cropRecord?.id || rawId.cropId || null;
  const materialOverride = resolvedCropId ? PLANTING_MATERIAL_BY_CROP[resolvedCropId] : null;
  const plantingMaterialType =
    rawId.plantingMaterialType && rawId.plantingMaterialType !== 'unknown'
      ? rawId.plantingMaterialType
      : materialOverride?.type || (resolvedCropId ? 'seed' : 'unknown');

  const modelConfidence = Number(
    rawId.modelConfidence ?? parsed.confidence ?? 0
  );
  const isUncertainIdentity =
    modelConfidence < 0.55 ||
    /unknown|unidentifiable|unable to identify/i.test(commonName.en);

  const farmerConfirmedCrop =
    effectiveUserCropId && cropRecord
      ? { id: cropRecord.id, name: cropRecord.name }
      : null;

  const seedIdentification = {
    commonName,
    scientificName,
    cropId: resolvedCropId,
    farmerConfirmedCrop,
    aiSuggestedCrop: rawId.commonName || null,
    cropCategory: cropRecord?.category || rawId.cropCategory || null,
    cropCategoryName: cropRecord?.categoryName || null,
    plantingMaterialType,
    plantingMaterialLabel: materialOverride
      ? { en: materialOverride.en, kn: materialOverride.kn }
      : plantingMaterialType === 'seed'
      ? { en: 'Agricultural Seed', kn: 'ಕೃಷಿ ಬಿತ್ತನೆ ಬೀಜ' }
      : { en: plantingMaterialType, kn: plantingMaterialType },
    seedType: ensureBilingualText(rawId.seedType, cropRecord ? `${cropRecord.categoryName?.en || ''} Seed`.trim() : 'Seed sample', 'ಕೃಷಿ ಬೀಜ'),
    visibleColour: ensureBilingualText(rawId.visibleColour),
    visibleShape: ensureBilingualText(rawId.visibleShape),
    surfaceTexture: ensureBilingualText(rawId.surfaceTexture),
    sizeVariation: ensureBilingualText(rawId.sizeVariation),
    seedCoatCharacteristics: ensureBilingualText(rawId.seedCoatCharacteristics),
    alternativeIdentities: Array.isArray(rawId.alternativeIdentities) ? rawId.alternativeIdentities.slice(0, 3) : [],
    identificationEvidence: ensureBilingualText(
      rawId.identificationEvidence,
      isUncertainIdentity
        ? 'Visual seed features are ambiguous. Capture a sharp close-up on a plain background or upload the seed packet label.'
        : 'Identified from visible seed morphology and coat characteristics.'
    ),
    modelConfidence: Number(Math.max(0, Math.min(1, modelConfidence)).toFixed(2)),
    confidenceDisclaimer: {
      en: 'Model visual identification confidence is separate from seed quality and is NOT a statistical probability or variety certification.',
      kn: 'ಮಾದರಿಯ ಗುರುತಿಸುವಿಕೆ ಖಚಿತತೆಯು ಬೀಜದ ಗುಣಮಟ್ಟಕ್ಕಿಂತ ಪ್ರತ್ಯೇಕವಾಗಿದೆ ಮತ್ತು ತಳಿ ಪ್ರಮಾಣೀಕರಣವಲ್ಲ.'
    },
    varietyDisclaimer: {
      en: 'Exact hybrid, cultivar, or certified variety cannot be confirmed from seed appearance alone.',
      kn: 'ಕೇವಲ ಬೀಜದ ನೋಟದಿಂದ ನಿಖರ ಹೈಬ್ರಿಡ್ ಅಥವಾ ಪ್ರಮಾಣೀಕೃತ ತಳಿಯನ್ನು ದೃಢೀಕರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.'
    }
  };

  // Normalize all 14 visual quality parameters
  const rawQuality = parsed.visualQualityAssessment || {};
  const visualQualityAssessment = QUALITY_PARAMETERS.map((param) => {
    const entry = rawQuality[param.key] || {};
    return {
      key: param.key,
      label: { en: param.en, kn: param.kn },
      status: normalizeDefectStatus(entry.status),
      evidence: ensureBilingualText(
        entry.evidence,
        'Not clearly assessable from the submitted photograph.',
        'ಸಲ್ಲಿಸಿದ ಫೋಟೋದಿಂದ ಸ್ಪಷ್ಟವಾಗಿ ಮೌಲ್ಯಮಾಪನ ಮಾಡಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ.'
      )
    };
  });

  const overallClass = normalizeOverallQuality(parsed.overallVisualQuality?.classification);
  const overallMeta = OVERALL_QUALITY_CLASSES[overallClass];
  const overallVisualQuality = {
    classification: overallClass,
    label: { en: overallMeta.en, kn: overallMeta.kn },
    summary: ensureBilingualText(
      parsed.overallVisualQuality?.summary,
      overallMeta.description.en,
      overallMeta.description.kn
    ),
    screeningDisclaimer: {
      en: 'Visual screening category only — NOT an official seed certification grade or laboratory test result.',
      kn: 'ಇದು ದೃಶ್ಯ ತಪಾಸಣೆ ವರ್ಗ ಮಾತ್ರ — ಅಧಿಕೃತ ಬೀಜ ಪ್ರಮಾಣೀಕರಣ ಶ್ರೇಣಿ ಅಥವಾ ಪ್ರಯೋಗಾಲಯ ವರದಿಯಲ್ಲ.'
    }
  };

  // Sample counts (strictly conservative, never fabricated)
  const rawCounts = parsed.visibleSampleCounts || {};
  const countingAvailable = Boolean(
    rawCounts.countingAvailable &&
    typeof rawCounts.approximateVisibleSeedCount === 'number' &&
    rawCounts.approximateVisibleSeedCount > 0
  );
  const visibleSampleCounts = {
    countingAvailable,
    unavailabilityReason: countingAvailable
      ? null
      : ensureBilingualText(
          rawCounts.unavailabilityReason,
          'Seeds overlap or image framing does not permit reliable individual seed counting. Spread seeds in a single non-overlapping layer for approximate sample counts.',
          'ಬೀಜಗಳು ಒಂದರ ಮೇಲೊಂದು ಬಿದ್ದಿರುವುದರಿಂದ ನಿಖರ ಎಣಿಕೆ ಸಾಧ್ಯವಿಲ್ಲ. ಅಂದಾಜು ಎಣಿಕೆಗಾಗಿ ಬೀಜಗಳನ್ನು ಒಂದೇ ಪದರದಲ್ಲಿ ಹರಡಿ.'
        ),
    approximateVisibleSeedCount: countingAvailable ? rawCounts.approximateVisibleSeedCount : null,
    visibleDamagedCount: countingAvailable && typeof rawCounts.visibleDamagedCount === 'number' ? rawCounts.visibleDamagedCount : null,
    visibleBrokenCount: countingAvailable && typeof rawCounts.visibleBrokenCount === 'number' ? rawCounts.visibleBrokenCount : null,
    visibleInsectDamagedCount: countingAvailable && typeof rawCounts.visibleInsectDamagedCount === 'number' ? rawCounts.visibleInsectDamagedCount : null,
    foreignMaterialDetected: Boolean(rawCounts.foreignMaterialDetected),
    sampleScopeNote: {
      en: 'Any visible counts apply strictly to the examined photograph sample only, not the entire seed lot.',
      kn: 'ಯಾವುದೇ ದೃಶ್ಯ ಎಣಿಕೆಯು ಪರಿಶೀಲಿಸಿದ ಫೋಟೋ ಮಾದರಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ, ಸಂಪೂರ್ಣ ಬೀಜದ ಲಾಟ್‌ಗೆ ಅಲ್ಲ.'
    }
  };

  // Packet & Label Analysis
  const rawPacket = parsed.packetLabelAnalysis || {};
  const packetDetected = Boolean(rawPacket.packetDetected);
  const packetLabelAnalysis = {
    packetDetected,
    cropName: rawPacket.cropName || null,
    brand: rawPacket.brand || null,
    varietyOrHybrid: rawPacket.varietyOrHybrid || null,
    lotNumber: rawPacket.lotNumber || null,
    packingDate: rawPacket.packingDate || null,
    testDate: rawPacket.testDate || null,
    validityDate: rawPacket.validityDate || null,
    declaredGermination: rawPacket.declaredGermination || null,
    declaredPhysicalPurity: rawPacket.declaredPhysicalPurity || null,
    seedTreatmentWarnings: rawPacket.seedTreatmentWarnings || null,
    certificationLabel: rawPacket.certificationLabel || null,
    labelVsSeedConsistency: rawPacket.labelVsSeedConsistency || (packetDetected ? 'CONSISTENT' : 'NOT_APPLICABLE'),
    consistencyNote: ensureBilingualText(
      rawPacket.consistencyNote,
      packetDetected
        ? 'Values above are label-declared by the manufacturer/certifier, not independently measured. Packet appearance alone does not guarantee authenticity.'
        : 'No seed packet or certification tag was included in the submitted image(s).',
      packetDetected
        ? 'ಮೇಲಿನ ವಿವರಗಳು ಪ್ಯಾಕೆಟ್ ಲೇಬಲ್‌ನಲ್ಲಿ ಘೋಷಿಸಿದ ಮಾಹಿತಿಯಾಗಿದ್ದು, ಸ್ವತಂತ್ರವಾಗಿ ಪರೀಕ್ಷಿಸಿದವುಗಳಲ್ಲ. ಪ್ಯಾಕೆಟ್ ನೋಟದಿಂದಲೇ ಅಸಲಿತನವನ್ನು ಖಚಿತಪಡಿಸಲಾಗದು.'
        : 'ಸಲ್ಲಿಸಿದ ಫೋಟೋದಲ್ಲಿ ಬೀಜದ ಪ್ಯಾಕೆಟ್ ಅಥವಾ ಪ್ರಮಾಣಪತ್ರ ಟ್ಯಾಗ್ ಕಂಡುಬಂದಿಲ್ಲ.'
    )
  };

  const supervisedDemoMode = process.env.SUPERVISED_DEMO_MODE === 'true';

  const { obsMap, observationsList, resultState } = deriveSeedObservationsAndState({
    visualQualityAssessment,
    overallClass,
    manualObservations,
    isUnclear
  });

  const pestGuidance = buildSeedPestGuidance({
    cropRecord,
    seedIntendedUse,
    resultState,
    obsMap,
    isManualMode,
    manualNotes
  });

  return {
    identifiedName: commonName,
    seedIdentification,
    visualQualityAssessment,
    overallVisualQuality,
    visibleSampleCounts,
    packetLabelAnalysis,
    scientificLimitations: UNMEASURABLE_FROM_PHOTO,
    testingGuidance: buildSeedTestingGuidance(),
    sowingGuidance: buildSowingGuidance(cropRecord),
    supervisedDemoMode,
    chemicalControls: [],
    visibleObservations: observationsList,
    resultState,
    pestGuidance,
    safetyAdvisory: {
      en: supervisedDemoMode
        ? 'Supervised Demonstration Mode active: Automatic chemical seed-treatment prescriptions are disabled. Follow documented agronomic sowing practices and consult your local KVK or Seed Testing Laboratory before sowing or treating seed.'
        : 'Visual screening only. A photo cannot confirm the exact pest species or determine whether the seed is safe to sow or consume. Confirm germination, moisture, and any seed treatment decisions with your local Krishi Vigyan Kendra (KVK) or accredited Seed Testing Laboratory.',
      kn: supervisedDemoMode
        ? 'ಮೇಲ್ವಿಚಾರಣಾ ಪ್ರದರ್ಶನ ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ: ಸ್ವಯಂಚಾಲಿತ ರಾಸಾಯನಿಕ ಬೀಜೋಪಚಾರ ಶಿಫಾರಸುಗಳನ್ನು ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ. ಬಿತ್ತನೆ ಅಥವಾ ಬೀಜೋಪಚಾರದ ಮೊದಲು ಸ್ಥಳೀಯ KVK ಅಥವಾ ಬೀಜ ಪರೀಕ್ಷಾ ಪ್ರಯೋಗಾಲಯವನ್ನು ಸಂಪರ್ಕಿಸಿ.'
        : 'ಇದು ದೃಶ್ಯ ತಪಾಸಣೆ ಮಾತ್ರ. ಕೇವಲ ಫೋಟೋದಿಂದ ಕೀಟದ ನಿಖರ ಪ್ರಭೇದವನ್ನು ಅಥವಾ ಬೀಜವು ಬಿತ್ತನೆ/ಆಹಾರಕ್ಕೆ ಸುರಕ್ಷಿತವೇ ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ಮೊಳಕೆ, ತೇವಾಂಶ ಮತ್ತು ಬೀಜೋಪಚಾರ ನಿರ್ಧಾರಗಳಿಗೆ ಸ್ಥಳೀಯ KVK ಅಥವಾ ಬೀಜ ಪರೀಕ್ಷಾ ಪ್ರಯೋಗಾಲಯವನ್ನು ಸಂಪರ್ಕಿಸಿ.'
    }
  };
}

function buildManualSeedAnalysis({
  seedCropId = 'not_sure',
  seedIntendedUse = 'not_sure',
  observations = {},
  notes = '',
  language = 'en'
} = {}) {
  const cropRecord = seedCropId && seedCropId !== 'not_sure' ? resolveCropRecord(seedCropId, {}) : null;
  const anyDefect = Object.values(observations || {}).some(Boolean);
  const parsed = {
    identifiedName: cropRecord ? cropRecord.name : { en: 'Not Sure / Unspecified Seed', kn: 'ಖಚಿತವಿಲ್ಲ / ಅನಿರ್ದಿಷ್ಟ ಬೀಜ' },
    confidence: cropRecord ? 0.9 : 0.4,
    seedIdentification: {
      commonName: cropRecord ? cropRecord.name : { en: 'Not Sure / Unspecified Seed', kn: 'ಖಚಿತವಿಲ್ಲ / ಅನಿರ್ದಿಷ್ಟ ಬೀಜ' },
      scientificName: cropRecord?.scientificName || 'Not specified',
      cropId: cropRecord?.id || null,
      modelConfidence: cropRecord ? 0.9 : 0.4,
      identificationEvidence: {
        en: 'Manual seed & pest check entered by farmer (no image uploaded).',
        kn: 'ರೈತರು ಕೈಯಾರೆ ನಮೂದಿಸಿದ ಬೀಜ ಮತ್ತು ಕೀಟ ಪರಿಶೀಲನೆ (ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿಲ್ಲ).'
      }
    },
    overallVisualQuality: {
      classification: anyDefect ? 'MODERATE_VISUAL_QUALITY' : 'GOOD_VISUAL_APPEARANCE'
    },
    visibleSampleCounts: { countingAvailable: false },
    packetLabelAnalysis: { packetDetected: false }
  };

  return enrichSeedAnalysis(parsed, seedCropId, language, {
    seedIntendedUse,
    isUnclear: false,
    isManualMode: true,
    manualObservations: observations,
    manualNotes: notes
  });
}

module.exports = {
  SEED_IMAGE_SLOTS,
  SEED_CAPTURE_RECOMMENDATIONS,
  ALLOWED_DEFECT_STATUSES,
  OVERALL_QUALITY_CLASSES,
  QUALITY_PARAMETERS,
  UNMEASURABLE_FROM_PHOTO,
  SEED_OBSERVATIONS_META,
  SEED_RESULT_STATES,
  buildSeedScannerPrompt,
  enrichSeedAnalysis,
  buildManualSeedAnalysis,
  resolveCropRecord,
  buildSowingGuidance
};
