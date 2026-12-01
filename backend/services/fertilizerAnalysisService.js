/**
 * AgroGuide Intelligent Fertilizer Identification & Crop Application Advisory Service
 *
 * Answers the farmer's core questions accurately and safely:
 *  1. What is this fertilizer used for? (ಈ ಗೊಬ್ಬರವನ್ನು ಯಾವುದಕ್ಕಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ?)
 *  2. For which plants/crops can it be applied, and how should it be used?
 *     (ಈ ಗೊಬ್ಬರವನ್ನು ಯಾವ ಬೆಳೆಗಳಿಗೆ ಬಳಸಬಹುದು?)
 *
 * Strictly separates label-extracted OCR data from reference database facts,
 * distinguishes fertilizers from pesticides/herbicides/fungicides/PGRs,
 * rejects unlabelled granules & unknown chemical bottles as UNCERTAIN,
 * and preserves SUPERVISED_DEMO_MODE=true (zero automatic pesticide prescriptions).
 */

const allCrops = require('../data/crops');
const { FERTILIZER_CATEGORIES, FERTILIZER_RECORDS } = require('../data/fertilizers');

const FERTILIZER_IMAGE_SLOTS = [
  {
    slot: 'front_packaging',
    required: true,
    icon: '🛍️',
    en: {
      name: 'Front Packaging',
      subtitle: 'Brand, product name & bag/bottle front',
      instruction: 'Capture the full front face of the fertilizer bag, bottle, or packet clearly in even daylight.'
    },
    kn: {
      name: 'ಮುಂಭಾಗದ ಪ್ಯಾಕೇಜಿಂಗ್',
      subtitle: 'ಬ್ರ್ಯಾಂಡ್, ಗೊಬ್ಬರದ ಹೆಸರು ಮತ್ತು ಮುಂಭಾಗ',
      instruction: 'ಗೊಬ್ಬರದ ಚೀಲ, ಬಾಟಲಿ ಅಥವಾ ಪ್ಯಾಕೆಟ್‌ನ ಮುಂಭಾಗವನ್ನು ಸ್ಪಷ್ಟ ಬೆಳಕಿನಲ್ಲಿ ಫೋಟೋ ತೆಗೆಯಿರಿ.'
    }
  },
  {
    slot: 'nutrient_composition_grade',
    required: false,
    icon: '📊',
    en: {
      name: 'Nutrient Composition & Grade',
      subtitle: 'N-P-K numbers & % table',
      instruction: 'Take a sharp close-up of the printed grade (e.g., 18-46-0, 19-19-19) and nutrient percentage table.'
    },
    kn: {
      name: 'ಪೋಷಕಾಂಶ ವಿವರ ಮತ್ತು ಗ್ರೇಡ್',
      subtitle: 'N-P-K ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಶೇಕಡಾವಾರು ಪಟ್ಟಿ',
      instruction: 'ಚೀಲದ ಮೇಲೆ ಮುದ್ರಿಸಿರುವ ಗ್ರೇಡ್ (ಉದಾ: 18-46-0) ಮತ್ತು ಪೋಷಕಾಂಶದ ಶೇಕಡಾವಾರು ಪಟ್ಟಿಯ ಹತ್ತಿರದ ಫೋಟೋ ತೆಗೆಯಿರಿ.'
    }
  },
  {
    slot: 'back_label_instructions',
    required: false,
    icon: '📋',
    en: {
      name: 'Back Label Instructions',
      subtitle: 'Recommended crops & directions',
      instruction: 'Photograph the back label showing recommended crops, application method, and precautions.'
    },
    kn: {
      name: 'ಹಿಂಭಾಗದ ಬಳಕೆ ಮಾರ್ಗದರ್ಶಿ',
      subtitle: 'ಶಿಫಾರಸು ಮಾಡಿದ ಬೆಳೆಗಳು ಮತ್ತು ಬಳಸುವ ವಿಧಾನ',
      instruction: 'ಹಿಂಭಾಗದಲ್ಲಿರುವ ಬೆಳೆಗಳ ಪಟ್ಟಿ, ಬಳಸುವ ವಿಧಾನ ಮತ್ತು ಎಚ್ಚರಿಕೆಗಳ ಸ್ಪಷ್ಟ ಫೋಟೋ ತೆಗೆಯಿರಿ.'
    }
  },
  {
    slot: 'additional_label_closeup',
    required: false,
    icon: '🔍',
    en: {
      name: 'Batch / Weight / Additional Label',
      subtitle: 'Net weight, FCO mark or warnings',
      instruction: 'Include a close-up of net weight/volume, manufacturer address, FCO/registration details, or warning text.'
    },
    kn: {
      name: 'ತೂಕ / ಬ್ಯಾಚ್ / ಹೆಚ್ಚುವರಿ ಲೇಬಲ್',
      subtitle: 'ನಿವ್ವಳ ತೂಕ, ತಯಾರಕರು ಮತ್ತು ಎಚ್ಚರಿಕೆಗಳು',
      instruction: 'ನಿವ್ವಳ ತೂಕ, ತಯಾರಕರ ವಿವರ ಅಥವಾ ಹೆಚ್ಚುವರಿ ಲೇಬಲ್ ಹತ್ತಿರದ ಫೋಟೋ ಸೇರಿಸಿ.'
    }
  }
];

const FERTILIZER_CAPTURE_RECOMMENDATIONS = [
  { en: 'Focus sharply on printed product name, N-P-K grade, and nutrient table.', kn: 'ಗೊಬ್ಬರದ ಹೆಸರು, N-P-K ಗ್ರೇಡ್ ಮತ್ತು ಪೋಷಕಾಂಶ ಪಟ್ಟಿ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುವಂತೆ ಫೋಟೋ ತೆಗೆಯಿರಿ.' },
  { en: 'Use flat natural lighting to avoid plastic-bag glare.', kn: 'ಪ್ಲಾಸ್ಟಿಕ್ ಚೀಲದ ಹೊಳಪು ತಪ್ಪಿಸಲು ಸಮತಟ್ಟಾದ ನೈಸರ್ಗಿಕ ಬೆಳಕು ಬಳಸಿ.' },
  { en: 'Upload both front packaging and back nutrient/instruction label when available.', kn: 'ಮುಂಭಾಗದ ಪ್ಯಾಕೇಜಿಂಗ್ ಮತ್ತು ಹಿಂಭಾಗದ ಪೋಷಕಾಂಶ ಲೇಬಲ್ ಎರಡನ್ನೂ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.' },
  { en: 'Always include packaging/label — loose unlabelled granules cannot be chemically identified by colour.', kn: 'ಯಾವಾಗಲೂ ಪ್ಯಾಕೆಟ್/ಲೇಬಲ್ ಫೋಟೋ ಬಳಸಿ — ಲೇಬಲ್ ಇಲ್ಲದ ಹರಳುಗಳ ಬಣ್ಣದಿಂದ ರಾಸಾಯನಿಕ ಸಂಯೋಜನೆ ತಿಳಿಯಲು ಸಾಧ್ಯವಿಲ್ಲ.' }
];

const APPLICATION_METHOD_META = {
  basal_application: { en: 'Basal Application (At Sowing / Planting)', kn: 'ಬುಡ ಗೊಬ್ಬರ (ಬಿತ್ತನೆ / ನಾಟಿ ಸಮಯದಲ್ಲಿ)' },
  soil_incorporation: { en: 'Soil Incorporation (Mixed into Root-Zone Soil)', kn: 'ಮಣ್ಣಿಗೆ ಬೆರೆಸುವುದು (ಬೇರಿನ ವಲಯ)' },
  top_dressing: { en: 'Top Dressing (Broadcast on Standing Crop)', kn: 'ಮೇಲುಗೊಬ್ಬರ (ಬೆಳೆದ ಬೆಳೆಯ ಮೇಲೆ)' },
  side_dressing: { en: 'Side Dressing / Band / Ring Placement', kn: 'ಪಕ್ಕದ ಸಾಲಿನಲ್ಲಿ / ಬುಡದ ಸುತ್ತ ಹಾಕುವುದು' },
  foliar_application: { en: 'Foliar Spray (Diluted Spray on Leaves)', kn: 'ಎಲೆ ಸಿಂಪಡಣೆ (ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ)' },
  fertigation: { en: 'Drip Fertigation (Through Irrigation Water)', kn: 'ಹನಿ ನೀರಾವರಿ ಮೂಲಕ (ಫರ್ಟಿಗೇಷನ್)' },
  seed_inoculation: { en: 'Seed Inoculation / Seedling Root Dip', kn: 'ಬೀಜೋಪಚಾರ / ಸಸಿ ಬೇರು ಅದ್ದುವುದು' }
};

const NUTRIENT_ROLE_EXPLANATIONS = {
  N: {
    en: 'Nitrogen (N): Drives green leaf development, chlorophyll, tillering, and vegetative biomass.',
    kn: 'ಸಾರಜನಕ (N): ಹಸಿರು ಎಲೆಗಳ ಬೆಳವಣಿಗೆ, ಪತ್ರಹರಿತ್ತು, ಕವಲೊಡೆಯುವಿಕೆ ಮತ್ತು ಸಸ್ಯದ ಬೆಳವಣಿಗೆಗೆ ಅಗತ್ಯ.'
  },
  P2O5: {
    en: 'Phosphate (as P2O5): Promotes early root establishment, energy transfer, flowering, and seed/pod set. (Elemental P = P2O5 × 0.436)',
    kn: 'ರಂಜಕ (P2O5 ರೂಪದಲ್ಲಿ): ಬೇರು ಬೆಳವಣಿಗೆ, ಹೂವು ಬಿಡುವಿಕೆ ಮತ್ತು ಕಾಳು ಕಟ್ಟಲು ನೆರವಾಗುತ್ತದೆ.'
  },
  K2O: {
    en: 'Potash (as K2O): Improves water balance, stem strength, grain/fruit weight, sugar quality, and stress tolerance. (Elemental K = K2O × 0.83)',
    kn: 'ಪೊಟ್ಯಾಶ್ (K2O ರೂಪದಲ್ಲಿ): ನೀರಿನ ಸಮತೋಲನ, ಕಾಂಡದ ಬಲ, ಕಾಳು/ಹಣ್ಣಿನ ತೂಕ ಮತ್ತು ಬರ ನಿರೋಧಕ ಶಕ್ತಿ ಹೆಚ್ಚಿಸುತ್ತದೆ.'
  },
  S: {
    en: 'Sulphur (S): Essential for oil synthesis in oilseeds, protein formation in pulses, and pungency in onion/garlic.',
    kn: 'ಗಂಧಕ (S): ಎಣ್ಣೆಕಾಳುಗಳಲ್ಲಿ ಎಣ್ಣೆ ಪ್ರಮಾಣ, ದ್ವಿದಳ ಧಾನ್ಯಗಳಲ್ಲಿ ಪ್ರೋಟೀನ್ ಮತ್ತು ಈರುಳ್ಳಿ-ಬೆಳ್ಳುಳ್ಳಿ ರುಚಿಗೆ ಅಗತ್ಯ.'
  },
  Ca: {
    en: 'Calcium (Ca): Strengthens plant cell walls and prevents blossom-end rot and fruit cracking.',
    kn: 'ಕ್ಯಾಲ್ಸಿಯಂ (Ca): ಕೋಶ ಭಿತ್ತಿಯನ್ನು ಬಲಪಡಿಸುತ್ತದೆ ಮತ್ತು ಹಣ್ಣು ಬಿರಿಯುವುದನ್ನು ತಡೆಯುತ್ತದೆ.'
  },
  Mg: {
    en: 'Magnesium (Mg): Core atom of chlorophyll; prevents interveinal yellowing on older leaves.',
    kn: 'ಮೆಗ್ನೀಸಿಯಂ (Mg): ಪತ್ರಹರಿತ್ತಿನ ಮುಖ್ಯ ಅಂಶ; ಹಳೆಯ ಎಲೆಗಳು ಹಳದಿಯಾಗುವುದನ್ನು ತಡೆಯುತ್ತದೆ.'
  },
  Zn: {
    en: 'Zinc (Zn): Regulates growth hormones and prevents Khaira disease in paddy and rosetting in maize/citrus.',
    kn: 'ಸತು (Zn): ಬೆಳವಣಿಗೆ ಹಾರ್ಮೋನ್ ನಿಯಂತ್ರಿಸುತ್ತದೆ ಮತ್ತು ಭತ್ತದ ಖೈರಾ ರೋಗ ತಡೆಯುತ್ತದೆ.'
  },
  Fe: {
    en: 'Iron (Fe): Required for chlorophyll formation; prevents young-leaf chlorosis in calcareous black soils.',
    kn: 'ಕಬ್ಬಿಣ (Fe): ಹೊಸ ಎಲೆಗಳು ಹಳದಿಯಾಗುವುದನ್ನು (ಕ್ಲೋರೋಸಿಸ್) ತಡೆಯುತ್ತದೆ.'
  },
  B: {
    en: 'Boron (B): Essential for pollen viability, flower fertilization, fruit set, and preventing hollow stem.',
    kn: 'ಬೋರಾನ್ (B): ಪರಾಗಸ್ಪರ್ಶ, ಹೂವು-ಕಾಯಿ ಕಟ್ಟುವಿಕೆಗೆ ಅಗತ್ಯ.'
  }
};

function parseDocumentedNpk(crop) {
  const txt = crop?.fertilizer?.en || '';
  const match = txt.match(/NPK\s+(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)\s*kg\/ha/i);
  if (!match) return null;
  return {
    nKgPerHa: Number(match[1]),
    p2o5KgPerHa: Number(match[2]),
    k2oKgPerHa: Number(match[3]),
    rawText: crop.fertilizer
  };
}

function buildFertilizerScannerPrompt({ language = 'kn', cropContext = null, isMultiImage = false, slotsProvided = ['front_packaging'] } = {}) {
  const knownFertSummary = FERTILIZER_RECORDS
    .map((f) => `${f.fertilizerId}: ${f.name.en} [${f.grade}]`)
    .join('; ');

  const cropDirective = cropContext
    ? `\nUSER-SELECTED TARGET CROP:\nThe farmer asked about applying this product to "${cropContext.name?.en || cropContext.id}" (${cropContext.scientificName || ''}). Identify the product objectively first without forcing compatibility.\n`
    : '';

  const multiImageDirective = isMultiImage
    ? `\nMULTI-IMAGE PRODUCT SUBMISSION (${slotsProvided.length} views: ${slotsProvided.join(', ')}):\nCross-check all images. If front and back packaging belong to DIFFERENT products, grades, or brands, set multiImageSynthesis.contradictionsFound = true and describe the mismatch clearly instead of merging conflicting instructions.\n`
    : '';

  return `You are "AgroGuide Fertilizer & Soil Nutrition Specialist", an Agronomist and Indian FCO (Fertiliser Control Order) / ICAR-IISS Packaging Analyst.

Your task is to inspect the submitted agricultural product image(s) and return ONLY valid JSON (no markdown fences).
NEVER apply plant disease labels ("Healthy Plant", leaf blight, etc.) to fertilizer packaging!
${cropDirective}${multiImageDirective}
REFERENCE FERTILIZER CATALOG IDs (match matchedFertilizerId when clearly identifiable, else null):
${knownFertSummary}

================================================================================
STRICT PRODUCT DIFFERENTIATION & SAFETY GATEKEEPING RULES:
================================================================================
1. FERTILIZER VS PESTICIDE / FUNGICIDE / HERBICIDE / PGR / BIOSTIMULANT:
   - Inspect active ingredients and label wording carefully.
   - If the bottle/packet is an insecticide, fungicide, herbicide, rodenticide, plant growth regulator (PGR), or pesticide (e.g., Chlorantraniliprole, Imidacloprid, Mancozeb, Glyphosate, Thiamethoxam, Carbendazim, "Insecticide", "Fungicide", "Herbicide", "Poison", red/yellow/blue/green pesticide triangle):
     Set "category": "NON_FERTILIZER_PESTICIDE", "productClass": "PESTICIDE_OR_CROP_PROTECTION", and "validation.status": "NON_FERTILIZER_PRODUCT". Do NOT classify it as a fertilizer!
   - If the product is a biostimulant or unknown agrochemical whose nutrient composition is NOT declared:
     Do NOT classify it as a verified fertilizer — set "category": "UNCERTAIN" and "validation.status": "UNCERTAIN".
2. UNLABELLED LOOSE GRANULES:
   - If the image shows loose fertilizer granules/prills/powder WITHOUT any packaging or printed label:
     NEVER guess or estimate chemical composition (N-P-K %) from granule colour (white, brown, pink, grey)!
     Set "category": "UNCERTAIN", "validation.status": "UNCERTAIN", "unlabelledGranules": true, and request a photo of the labelled bag/packet.
3. READABLE PACKAGING vs UNREADABLE / UNKNOWN:
   - If the bag, bottle, or packet clearly shows a readable fertilizer product name, brand, N-P-K grade (e.g. 18-46-0, 46-0-0, 19-19-19, 10-26-26, 20-20-0-13, 0-0-60), or nutrient declaration (Urea, DAP, MOP, SSP, NPK, Nano Urea, Nano DAP, Vermicompost, Organic Fertilizer, Biofertilizer, Liquid Fertilizer, Zinc Sulphate, Calcium Nitrate):
     Classify as "category": "FERTILIZER_PRODUCT" and "validation.status": "VALID_AGRICULTURAL", extract ALL visible label text into labelExtracted, and set matchedFertilizerId to the closest matching catalog ID (or null if it is a commercial/regional brand not in the catalog).
   - Non-agricultural items (cars, electronics, humans, furniture) -> "category": "NON_AGRICULTURAL", "validation.status": "NON_AGRICULTURAL".
   - ONLY return "UNCERTAIN" when packaging text is genuinely blurry/unreadable, cut off, or lacks any identifiable fertilizer name or nutrient declaration.
4. LABEL OCR INTEGRITY:
   - Extract ONLY text visibly printed on the packaging (productName, brand, grade, chemicalName, weight/volume, registration/FCO text, declared nutrients, instructions).
   - For any field not legible on the label, return null. NEVER fabricate lot numbers, FCO numbers, or nutrient percentages!
   - Distinguish P2O5 from elemental P, and K2O from elemental K. Preserve exact units (% w/w, % w/v, g/L, mg/L).
   - NEVER claim a product is genuine, certified, or government-approved based solely on packaging appearance.
5. BILINGUAL REQUIREMENT:
   - Provide both "en" (English) and "kn" (Kannada) for descriptive fields. Keep chemical symbols (N, P2O5, K2O, S, Ca, Mg, Zn, B, Fe, Cu, Mn) standard.

================================================================================
EXACT JSON SCHEMA TO RETURN:
================================================================================
{
  "category": "FERTILIZER_PRODUCT" | "NON_FERTILIZER_PESTICIDE" | "NON_AGRICULTURAL" | "UNCERTAIN",
  "productClass": "FERTILIZER" | "PESTICIDE_OR_CROP_PROTECTION" | "BIOSTIMULANT_OR_PGR" | "UNKNOWN_CHEMICAL" | "UNLABELLED_GRANULES" | "NON_AGRICULTURAL",
  "unlabelledGranules": false,
  "identifiedName": { "en": "DAP (18-46-0)", "kn": "ಡಿಎಪಿ (18-46-0)" },
  "confidence": 0.90,
  "validation": {
    "status": "VALID_AGRICULTURAL" | "NON_FERTILIZER_PRODUCT" | "NON_AGRICULTURAL" | "UNCERTAIN",
    "detectedCategory": "FERTILIZER_PRODUCT" | "NON_FERTILIZER_PESTICIDE" | "NON_AGRICULTURAL" | "UNCERTAIN",
    "confidence": 0.90,
    "rejectionReason": { "en": "...", "kn": "..." }
  },
  "matchedFertilizerId": "dap_18_46_0",
  "labelExtracted": {
    "productName": "IFFCO DAP 18-46-0",
    "genericName": "Di-Ammonium Phosphate",
    "brand": "IFFCO",
    "fertilizerCategory": "phosphorus",
    "chemicalName": "Diammonium Hydrogen Phosphate",
    "grade": "18-46-0",
    "formulation": "Granular",
    "packageWeightOrVolume": "50 kg",
    "intendedPurpose": "Basal NP fertilizer",
    "registrationOrComplianceText": null,
    "labelInstructions": null,
    "declaredNutrients": [
      { "symbol": "N", "name": "Total Nitrogen", "value": 18, "unit": "% w/w", "form": "Ammoniacal" },
      { "symbol": "P2O5", "name": "Phosphate (as P2O5)", "value": 46, "unit": "% w/w", "form": "Citrate & Water Soluble" }
    ],
    "identificationEvidence": { "en": "...", "kn": "..." },
    "alternativeIdentities": []
  },
  "multiImageSynthesis": {
    "contradictionsFound": false,
    "synthesisNotes": { "en": "...", "kn": "..." }
  }
}`;
}

function matchFertilizerRecord(parsed = {}) {
  const candId = (parsed.matchedFertilizerId || '').toLowerCase().trim();
  if (candId) {
    const exact = FERTILIZER_RECORDS.find((f) => f.fertilizerId === candId);
    if (exact) return exact;
  }

  const label = parsed.labelExtracted || {};
  const rawHaystack = [
    parsed.identifiedName?.en,
    label.productName,
    label.genericName,
    label.grade,
    label.chemicalName
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  // Normalize grade separators like 18:46:0 or 18 46 0 -> 18-46-0
  const haystack = rawHaystack.replace(/(\d+)\s*[:/]\s*(\d+)\s*[:/]\s*(\d+)(?:\s*[:/]\s*(\d+))?/g, (_, a, b, c, d) =>
    d ? `${a}-${b}-${c}-${d}` : `${a}-${b}-${c}`
  );

  if (haystack) {
    for (const f of FERTILIZER_RECORDS) {
      if (f.grade && haystack.includes(f.grade.toLowerCase())) return f;
      if (f.commonAliases.some((a) => haystack.includes(a.toLowerCase()))) return f;
    }
  }

  // Fallback: match by declared N-P-K numbers when grade string wasn't formatted cleanly
  const nutrients = Array.isArray(label.declaredNutrients) ? label.declaredNutrients : [];
  const getVal = (sym) => {
    const hit = nutrients.find((n) => String(n.symbol || '').toUpperCase() === sym);
    return typeof hit?.value === 'number' ? hit.value : null;
  };
  const n = getVal('N');
  const p = getVal('P2O5');
  const k = getVal('K2O');
  if (n === 18 && p === 46) return FERTILIZER_RECORDS.find((f) => f.fertilizerId === 'dap_18_46_0') || null;
  if (n === 46 && !p && !k) return FERTILIZER_RECORDS.find((f) => f.fertilizerId === 'urea_46_0_0') || null;
  if (k === 60 && !n && !p) return FERTILIZER_RECORDS.find((f) => f.fertilizerId === 'mop_0_0_60') || null;
  if (n === 19 && p === 19 && k === 19) return FERTILIZER_RECORDS.find((f) => f.fertilizerId === 'npk_19_19_19') || null;
  if (n === 10 && p === 26 && k === 26) return FERTILIZER_RECORDS.find((f) => f.fertilizerId === 'npk_10_26_26') || null;

  return null;
}

function evaluateCropSuitabilityForFertilizer(fertRecord) {
  if (!fertRecord) {
    return {
      supported: [],
      conditional: [],
      restricted: [],
      insufficient: allCrops.map((c) => ({
        cropId: c.id,
        cropName: c.name,
        emoji: c.emoji || '🌱',
        category: c.category,
        categoryName: c.categoryName,
        suitabilityGroup: 'insufficient',
        whyUseful: { en: 'Insufficient verified product match to determine crop suitability.', kn: 'ದೃಢೀಕೃತ ಗೊಬ್ಬರ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ.' },
        cropDetailLink: `/crops/${c.id}`
      })),
      counts: { supported: 0, conditional: 0, restricted: 0, insufficient: allCrops.length }
    };
  }

  const supported = [];
  const conditional = [];
  const restricted = [];
  const insufficient = [];

  const supCats = new Set(fertRecord.supportedCropCategories || []);
  const condCats = new Set(fertRecord.conditionalCropCategories || []);
  const primaryMethod = fertRecord.applicationMethods?.[0] || 'basal_application';
  const methodMeta = APPLICATION_METHOD_META[primaryMethod] || { en: primaryMethod, kn: primaryMethod };

  for (const crop of allCrops) {
    const npkDoc = parseDocumentedNpk(crop);
    let group = 'insufficient';
    let whyUseful = fertRecord.primaryUses;
    let restrictions = fertRecord.restrictions;

    // Specific scientific restriction rules (never blindly mark all 75 crops suitable!)
    if (fertRecord.fertilizerId === 'mop_0_0_60' && (crop.id === 'tobacco' || crop.id === 'grapes')) {
      group = 'restricted';
      restrictions = {
        en: `Chloride-containing MOP is restricted for ${crop.name.en}; use Sulphate of Potash (SOP 0-0-50) instead.`,
        kn: `${crop.name.kn} ಬೆಳೆಗೆ ಕ್ಲೋರೈಡ್ ಇರುವ MOP ಬದಲು SOP (0-0-50) ಬಳಸಿ.`
      };
    } else if (fertRecord.fertilizerId === 'rhizobium_biofertilizer' && !['pulses', 'oilseeds'].includes(crop.category)) {
      group = 'restricted';
      restrictions = {
        en: `Rhizobium forms nodules only in legumes; for ${crop.name.en}, use Azotobacter/Azospirillum instead.`,
        kn: `ರೈಜೋಬಿಯಂ ದ್ವಿದಳ ಧಾನ್ಯಗಳಿಗೆ ಮಾತ್ರ; ${crop.name.kn} ಬೆಳೆಗೆ ಅಜೋಟೋಬ್ಯಾಕ್ಟರ್/ಅಜೋಸ್ಪೈರಿಲಂ ಬಳಸಿ.`
      };
    } else if (fertRecord.fertilizerId === 'rhizobium_biofertilizer' && crop.category === 'oilseeds' && !['groundnut', 'soybean'].includes(crop.id)) {
      group = 'restricted';
      restrictions = {
        en: `${crop.name.en} is a non-legume oilseed; Rhizobium is only for legume oilseeds (groundnut, soybean).`,
        kn: `${crop.name.kn} ದ್ವಿದಳೇತರ ಎಣ್ಣೆಕಾಳು; ರೈಜೋಬಿಯಂ ಶೇಂಗಾ ಮತ್ತು ಸೋಯಾಬೀನ್‌ಗೆ ಮಾತ್ರ.`
      };
    } else if (fertRecord.fertilizerId === 'urea_46_0_0' && crop.category === 'pulses') {
      group = 'conditional';
      whyUseful = {
        en: `Small starter N only where soil N is very low; legumes fix atmospheric nitrogen symbiotically.`,
        kn: `ಮಣ್ಣಿನಲ್ಲಿ ಸಾರಜನಕ ಬಹಳ ಕಡಿಮೆ ಇದ್ದಾಗ ಮಾತ್ರ ಆರಂಭಿಕ ಅಲ್ಪ ಪ್ರಮಾಣ ಬಳಸಿ.`
      };
    } else if (supCats.has(crop.category)) {
      group = 'supported';
    } else if (condCats.has(crop.category)) {
      group = 'conditional';
    } else {
      group = 'insufficient';
      whyUseful = {
        en: 'Insufficient verified crop-specific recommendation in AgroGuide catalog for this product.',
        kn: 'ಈ ಬೆಳೆಗೆ ದೃಢೀಕೃತ ಗೊಬ್ಬರ ಶಿಫಾರಸು ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ (KVK ಸಲಹೆ ಪಡೆಯಿರಿ).'
      };
    }

    const item = {
      cropId: crop.id,
      cropName: crop.name,
      scientificName: crop.scientificName,
      emoji: crop.emoji || '🌱',
      category: crop.category,
      categoryName: crop.categoryName,
      suitabilityGroup: group,
      whyUseful,
      growthStage: fertRecord.growthStageRecommendations,
      applicationMethod: methodMeta,
      soilConsiderations: crop.soil || { en: 'Apply based on Soil Health Card.', kn: 'ಮಣ್ಣು ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಆಧರಿಸಿ ಬಳಸಿ.' },
      restrictions,
      sourceReference: fertRecord.sourceReferences?.[0] || 'ICAR / UAS Karnataka POP',
      documentedNpkKgPerHa: npkDoc,
      cropDetailLink: `/crops/${crop.id}`
    };

    if (group === 'supported') supported.push(item);
    else if (group === 'conditional') conditional.push(item);
    else if (group === 'restricted') restricted.push(item);
    else insufficient.push(item);
  }

  return {
    supported,
    conditional,
    restricted,
    insufficient,
    counts: {
      supported: supported.length,
      conditional: conditional.length,
      restricted: restricted.length,
      insufficient: insufficient.length
    }
  };
}

function buildNutrientCards(fertRecord, labelExtracted = {}) {
  const refNutrients = fertRecord?.nutrientComposition || [];
  const labelNutrients = Array.isArray(labelExtracted.declaredNutrients) ? labelExtracted.declaredNutrients : [];
  const sourceList = refNutrients.length > 0 ? refNutrients : labelNutrients;

  return sourceList.map((n) => {
    const sym = String(n.symbol || '').toUpperCase();
    const role = NUTRIENT_ROLE_EXPLANATIONS[sym] || {
      en: 'Declared plant nutrient supporting crop nutrition when deficiency exists.',
      kn: 'ಬೆಳೆಯ ಪೋಷಣೆಗೆ ಅಗತ್ಯವಾದ ಘೋಷಿತ ಪೋಷಕಾಂಶ.'
    };
    return {
      symbol: n.symbol,
      name: typeof n.name === 'object' ? n.name : { en: n.name || n.symbol, kn: n.name || n.symbol },
      value: n.value ?? null,
      unit: n.unit || '% w/w',
      form: n.form || null,
      elementalNote: n.elementalNote || null,
      role
    };
  });
}

function enrichFertilizerAnalysis(parsed = {}, userCropId = null, language = 'kn') {
  const fertRecord = matchFertilizerRecord(parsed);
  const label = parsed.labelExtracted || {};
  const catMeta = fertRecord
    ? FERTILIZER_CATEGORIES[fertRecord.fertilizerCategory]
    : FERTILIZER_CATEGORIES[label.fertilizerCategory] || { id: 'unknown', en: 'Agricultural Nutrient Product', kn: 'ಕೃಷಿ ಪೋಷಕಾಂಶ ಉತ್ಪನ್ನ' };

  const identifiedName = fertRecord
    ? fertRecord.name
    : {
        en: label.productName || parsed.identifiedName?.en || 'Unverified Fertilizer Label',
        kn: parsed.identifiedName?.kn || label.productName || 'ದೃಢೀಕರಿಸದ ಗೊಬ್ಬರದ ಲೇಬಲ್'
      };

  const nutrientComposition = buildNutrientCards(fertRecord, label);
  const suitability = evaluateCropSuitabilityForFertilizer(fertRecord);

  // Build calculator nutrient ratios (only when numeric % w/w N/P2O5/K2O is verified)
  const nPct = nutrientComposition.find((x) => x.symbol === 'N' && typeof x.value === 'number' && String(x.unit).includes('% w/w'))?.value || 0;
  const pPct = nutrientComposition.find((x) => x.symbol === 'P2O5' && typeof x.value === 'number' && String(x.unit).includes('% w/w'))?.value || 0;
  const kPct = nutrientComposition.find((x) => x.symbol === 'K2O' && typeof x.value === 'number' && String(x.unit).includes('% w/w'))?.value || 0;

  const canCalculateSolidQuantity = Boolean(fertRecord && (nPct > 0 || pPct > 0 || kPct > 0) && fertRecord.fertilizerCategory !== 'specialty');

  const supervisedDemoMode = process.env.SUPERVISED_DEMO_MODE === 'true';

  return {
    identifiedName,
    productIdentification: {
      fertilizerId: fertRecord?.fertilizerId || null,
      databaseMatched: Boolean(fertRecord),
      productName: label.productName || identifiedName.en,
      genericName: fertRecord?.name || { en: label.genericName || identifiedName.en, kn: identifiedName.kn },
      brand: label.brand || null,
      fertilizerCategory: catMeta,
      chemicalName: fertRecord?.chemicalName || label.chemicalName || null,
      grade: fertRecord?.grade || label.grade || null,
      formulation: fertRecord?.formulation || { en: label.formulation || 'Check packaging', kn: label.formulation || 'ಪ್ಯಾಕೆಟ್ ಪರಿಶೀಲಿಸಿ' },
      packageWeightOrVolume: label.packageWeightOrVolume || null,
      intendedPurpose: label.intendedPurpose || fertRecord?.primaryUses?.en || null,
      registrationOrComplianceText: label.registrationOrComplianceText || null,
      labelInstructions: label.labelInstructions || null,
      identificationEvidence: label.identificationEvidence || {
        en: 'Matched from visible packaging text and grade.',
        kn: 'ಪ್ಯಾಕೇಜಿಂಗ್ ಮೇಲಿನ ಹೆಸರು ಮತ್ತು ಗ್ರೇಡ್‌ನಿಂದ ಗುರುತಿಸಲಾಗಿದೆ.'
      },
      alternativeIdentities: Array.isArray(label.alternativeIdentities) ? label.alternativeIdentities : [],
      modelConfidence: Number(Math.max(0, Math.min(1, Number(parsed.confidence || 0.85))).toFixed(2)),
      authenticityDisclaimer: {
        en: 'Packaging appearance and label OCR do NOT verify authenticity, batch purity, or government certification.',
        kn: 'ಪ್ಯಾಕೇಜಿಂಗ್ ನೋಟದಿಂದ ಉತ್ಪನ್ನದ ಅಸಲಿತನ ಅಥವಾ ಸರ್ಕಾರಿ ಪ್ರಮಾಣೀಕರಣವನ್ನು ದೃಢೀಕರಿಸಲಾಗದು.'
      }
    },
    nutrientComposition,
    whatIsItUsedFor: {
      heading: { en: 'What is this fertilizer used for?', kn: 'ಈ ಗೊಬ್ಬರವನ್ನು ಯಾವುದಕ್ಕಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ?' },
      summary: fertRecord?.primaryUses || {
        en: label.intendedPurpose || 'Provides declared plant nutrients when soil or crop need is confirmed.',
        kn: 'ಮಣ್ಣು ಅಥವಾ ಬೆಳೆಯ ಅಗತ್ಯ ದೃಢಪಟ್ಟಾಗ ಘೋಷಿತ ಪೋಷಕಾಂಶಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ.'
      },
      diseaseDisclaimer: {
        en: 'Fertilizers nourish plants but do NOT cure infectious fungal, bacterial, or viral plant diseases.',
        kn: 'ಗೊಬ್ಬರಗಳು ಬೆಳೆಗೆ ಪೋಷಕಾಂಶ ನೀಡುತ್ತವೆ, ಆದರೆ ಶಿಲೀಂಧ್ರ, ಬ್ಯಾಕ್ಟೀರಿಯಾ ಅಥವಾ ವೈರಸ್ ರೋಗಗಳನ್ನು ಗುಣಪಡಿಸುವುದಿಲ್ಲ.'
      }
    },
    suitableCropsAndPlants: {
      heading: { en: 'Suitable Crops and Plants', kn: 'ಈ ಗೊಬ್ಬರವನ್ನು ಯಾವ ಬೆಳೆಗಳಿಗೆ ಬಳಸಬಹುದು?' },
      selectedCropId: userCropId || null,
      ...suitability
    },
    howToUse: {
      heading: { en: 'How & When to Use This Fertilizer', kn: 'ಈ ಗೊಬ್ಬರವನ್ನು ಹೇಗೆ ಮತ್ತು ಯಾವಾಗ ಬಳಸಬೇಕು?' },
      supportedMethods: (fertRecord?.applicationMethods || ['soil_incorporation']).map((m) => ({
        id: m,
        ...(APPLICATION_METHOD_META[m] || { en: m, kn: m })
      })),
      growthStageRecommendations: fertRecord?.growthStageRecommendations || {
        en: 'Follow soil test and crop-specific package of practices.',
        kn: 'ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮತ್ತು ಬೆಳೆ-ನಿರ್ದಿಷ್ಟ ಪದ್ಧತಿಯನ್ನು ಅನುಸರಿಸಿ.'
      },
      soilMoistureAndPlacement: {
        en: 'Apply when soil has adequate moisture. Keep granular fertilizers away from direct seed contact to prevent germination injury.',
        kn: 'ಮಣ್ಣಿನಲ್ಲಿ ತೇವಾಂಶವಿರುವಾಗ ಬಳಸಿ. ಹರಳು ಗೊಬ್ಬರವನ್ನು ಬೀಜಗಳಿಗೆ ನೇರವಾಗಿ ತಾಗಿಸಬೇಡಿ.'
      },
      restrictions: fertRecord?.restrictions || {
        en: 'Do not exceed soil-test-based recommendations.',
        kn: 'ಮಣ್ಣು ಪರೀಕ್ಷಾ ಶಿಫಾರಸು ಪ್ರಮಾಣವನ್ನು ಮೀರಬೇಡಿ.'
      }
    },
    calculatorContext: {
      canCalculateSolidQuantity,
      nutrientRatiosPct: { N: nPct, P2O5: pPct, K2O: kPct },
      missingInfoMessage: {
        en: 'Crop-specific application quantity requires soil test results and local agricultural guidance.',
        kn: 'ಬೆಳೆ-ನಿರ್ದಿಷ್ಟ ಗೊಬ್ಬರದ ಪ್ರಮಾಣಕ್ಕೆ ಮಣ್ಣು ಪರೀಕ್ಷಾ ವರದಿ ಮತ್ತು ಸ್ಥಳೀಯ ಕೃಷಿ ಮಾರ್ಗದರ್ಶನ ಅಗತ್ಯವಿದೆ.'
      },
      source: 'AgroGuide Crop Database (ICAR / UAS Bengaluru & Dharwad Package of Practices)'
    },
    precautionsAndStorage: {
      safetyPrecautions: fertRecord?.safetyPrecautions || {
        en: 'Wear gloves and mask during application; wash hands thoroughly.',
        kn: 'ಬಳಸುವಾಗ ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ; ನಂತರ ಕೈ ತೊಳೆಯಿರಿ.'
      },
      storageGuidance: fertRecord?.storageGuidance || {
        en: 'Store in sealed moisture-proof bags on dry pallets away from children and livestock.',
        kn: 'ತೇವಾಂಶ ರಹಿತ ಒಣ ಸ್ಥಳದಲ್ಲಿ ಮಕ್ಕಳು ಮತ್ತು ಜಾನುವಾರುಗಳಿಂದ ದೂರವಿಡಿ.'
      },
      mixingCompatibility: {
        en: 'Never mix incompatible fertilizers or unverified fertilizer-pesticide tank combinations.',
        kn: 'ಹೊಂದಾಣಿಕೆಯಾಗದ ಗೊಬ್ಬರಗಳು ಅಥವಾ ಕೀಟನಾಶಕಗಳೊಂದಿಗೆ ಅನಧಿಕೃತ ಮಿಶ್ರಣ ಮಾಡಬೇಡಿ.'
      }
    },
    referenceInfo: {
      sourceReferences: fertRecord?.sourceReferences || ['FCO 1985 (Dept. of Fertilizers, India)', 'ICAR-IISS'],
      supervisedDemoMode
    },
    supervisedDemoMode,
    chemicalControls: []
  };
}

function searchFertilizersForAssistant(query, limit = 3) {
  if (!query || !query.trim()) return [];
  const tokens = query
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);
  if (tokens.length === 0) return [];

  const scored = [];
  for (const f of FERTILIZER_RECORDS) {
    const hay = `${f.name.en} ${f.name.kn} ${f.grade} ${f.chemicalName} ${f.commonAliases.join(' ')} ${f.primaryUses.en}`.toLowerCase();
    let score = 0;
    for (const t of tokens) {
      if (hay.includes(t)) score += 2;
    }
    if (score > 0) scored.push({ score, record: f });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.record);
}

module.exports = {
  FERTILIZER_CATEGORIES,
  FERTILIZER_RECORDS,
  FERTILIZER_IMAGE_SLOTS,
  FERTILIZER_CAPTURE_RECOMMENDATIONS,
  APPLICATION_METHOD_META,
  NUTRIENT_ROLE_EXPLANATIONS,
  buildFertilizerScannerPrompt,
  enrichFertilizerAnalysis,
  evaluateCropSuitabilityForFertilizer,
  parseDocumentedNpk,
  searchFertilizersForAssistant
};
