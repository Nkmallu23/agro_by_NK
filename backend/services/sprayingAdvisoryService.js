/**
 * AgroGuide Spraying Advisory Service
 *
 * Implements the 4-step farmer advisory flow:
 *   1. Crop selection (or confirmed prefill from Smart Scanner)
 *   2. Pest / symptom selection or description (supports "Not sure / Uncertain")
 *   3. Intended use confirmation:
 *        - standing_crop
 *        - pre_sowing_seed
 *        - stored_grain
 *        - uncertain
 *   4. Next steps:
 *        - What to inspect first
 *        - Non-chemical / IPM options from reference catalog
 *        - Verified official Indian label lookup (PPQS/CIBRC) ONLY on exact match
 *        - Never guesses dose, spray interval, tank mix, or substitute
 */

const cropsData = require('../data/crops');
const { getPestProfileForCrop } = require('../data/cropProtectionCatalog');
const {
  REVIEW_DATE,
  ICAR_GUIDANCE_REFERENCES,
  findVerifiedLabels
} = require('../data/verifiedLabels');

const VALID_INTENDED_USES = ['standing_crop', 'pre_sowing_seed', 'stored_grain', 'uncertain'];

function normalizeText(v) {
  return String(v || '').trim().toLowerCase();
}

function resolveCrop(cropId) {
  if (!cropId || cropId === 'not_sure') return null;
  const q = normalizeText(cropId);
  return (
    cropsData.find((c) => c.id.toLowerCase() === q) ||
    cropsData.find((c) => (c.name?.en || '').toLowerCase() === q) ||
    null
  );
}

function resolvePestForCrop(crop, { pestId, pestQuery, symptomsText }) {
  if (!crop) return { pest: null, pestCertainty: 'uncertain', pestKeys: [] };
  if (pestId === 'uncertain' || pestId === 'not_sure') {
    return { pest: null, pestCertainty: 'uncertain', pestKeys: [] };
  }

  const catalog = getPestProfileForCrop(crop) || [];
  let matched = null;

  if (pestId) {
    const pid = normalizeText(pestId);
    matched =
      catalog.find((p) => normalizeText(p.id) === pid) ||
      catalog.find((p) => normalizeText(p.id).endsWith(`_${pid}`));
  }

  const searchTerms = [pestQuery, symptomsText].filter(Boolean).map(normalizeText);
  if (!matched && searchTerms.length > 0) {
    matched = catalog.find((p) => {
      const nameEn = normalizeText(p.name?.en);
      const nameKn = normalizeText(p.name?.kn);
      const pid = normalizeText(p.id).replace(/_/g, ' ');
      return searchTerms.some(
        (term) =>
          (nameEn && (nameEn.includes(term) || term.includes(nameEn))) ||
          (nameKn && (nameKn.includes(term) || term.includes(nameKn))) ||
          (pid && term.includes(pid))
      );
    });
  }

  if (matched) {
    const keys = [
      matched.id,
      matched.name?.en,
      ...(matched.matchKeywords || [])
    ].filter(Boolean);
    return { pest: matched, pestCertainty: 'confirmed', pestKeys: keys };
  }

  // Also allow explicit stored-grain / seed-borne pest keys when selected directly
  const combined = searchTerms.join(' ');
  const seedStorageKeywords = [
    { key: 'stored_grain_insects', terms: ['weevil', 'bruchid', 'borer', 'hole', 'holes', 'stored', 'beetle', 'insect', 'ರಂಧ್ರ', 'ಕೀಟ'] },
    { key: 'seed_borne_mold', terms: ['mold', 'mould', 'fungal', 'collar rot', 'seed rot', 'blast', 'wilt', 'ಬೂಷ್ಟು', 'ಶಿಲೀಂಧ್ರ'] }
  ];
  for (const sk of seedStorageKeywords) {
    if (sk.terms.some((t) => combined.includes(t))) {
      return {
        pest: { id: sk.key, name: { en: pestQuery || symptomsText, kn: pestQuery || symptomsText } },
        pestCertainty: 'confirmed',
        pestKeys: [sk.key]
      };
    }
  }

  return { pest: null, pestCertainty: 'uncertain', pestKeys: [] };
}

function buildInspectionChecklist(intendedUse, crop, pest) {
  const cropNameEn = crop?.name?.en || 'the crop';
  const cropNameKn = crop?.name?.kn || 'ಬೆಳೆ';

  if (intendedUse === 'pre_sowing_seed') {
    return [
      {
        en: `Inspect ${cropNameEn} seeds on a clean white sheet for cracks, holes, discoloration, or moldy smell.`,
        kn: `ಬಿಳಿ ಹಾಳೆಯ ಮೇಲೆ ${cropNameKn} ಬೀಜಗಳನ್ನು ಹರಡಿ ಬಿರುಕು, ರಂಧ್ರ, ಬಣ್ಣ ಬದಲಾವಣೆ ಅಥವಾ ಬೂಷ್ಟು ವಾಸನೆ ಇದೆಯೇ ಪರಿಶೀಲಿಸಿ.`
      },
      {
        en: 'Check seed packet tag for lot number, packing date, validity date, and whether the seed is already pre-treated.',
        kn: 'ಬೀಜದ ಪ್ಯಾಕೆಟ್‌ನಲ್ಲಿ ಲಾಟ್ ಸಂಖ್ಯೆ, ಮಾನ್ಯತೆ ದಿನಾಂಕ ಮತ್ತು ಈಗಾಗಲೇ ಬೀಜೋಪಚಾರ ಮಾಡಲಾಗಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.'
      },
      {
        en: 'Perform a simple 100-seed wet paper/rag-doll germination test before sowing the full batch.',
        kn: 'ಸಂಪೂರ್ಣ ಬಿತ್ತನೆಗೆ ಮುನ್ನ 100 ಬೀಜಗಳ ಒದ್ದೆ ಬಟ್ಟೆ/ಕಾಗದ ಮೊಳಕೆ ಪರೀಕ್ಷೆ ಮಾಡಿ.'
      }
    ];
  }

  if (intendedUse === 'stored_grain') {
    return [
      {
        en: `Check ${cropNameEn} bags/bins for live insects, exit holes, powdery frass, webbing, or musty odor.`,
        kn: `${cropNameKn} ಚೀಲಗಳು/ಡಬ್ಬಿಗಳಲ್ಲಿ ಜೀವಂತ ಕೀಟಗಳು, ರಂಧ್ರಗಳು, ಪುಡಿ ಧೂಳು, ಬಲೆ ಅಥವಾ ವಾಸನೆ ಇದೆಯೇ ಪರಿಶೀಲಿಸಿ.`
      },
      {
        en: 'Check grain moisture (bite/hand-feel or moisture meter) and look for dampness near walls or floor.',
        kn: 'ಧಾನ್ಯದ ತೇವಾಂಶ ಮತ್ತು ಗೋಡೆ ಅಥವಾ ನೆಲದ ಹತ್ತಿರ ತೇವಾಂಶ ಸೋರಿಕೆ ಇದೆಯೇ ಪರಿಶೀಲಿಸಿ.'
      },
      {
        en: 'Separate infested bags immediately from clean stock to prevent cross-infestation.',
        kn: 'ಕೀಟ ಬಾಧಿತ ಚೀಲಗಳನ್ನು ತಕ್ಷಣವೇ ಆರೋಗ್ಯಕರ ದಾಸ್ತಾನಿನಿಂದ ಪ್ರತ್ಯೇಕಿಸಿ.'
      }
    ];
  }

  if (intendedUse === 'uncertain') {
    return [
      {
        en: 'Confirm whether the problem is on a growing plant in the field, seeds before sowing, or stored grain.',
        kn: 'ಸಮಸ್ಯೆಯು ಹೊಲದಲ್ಲಿರುವ ಬೆಳೆಯಲ್ಲಿದೆಯೇ, ಬಿತ್ತನೆ ಬೀಜದಲ್ಲಿದೆಯೇ ಅಥವಾ ಶೇಖರಣಾ ಧಾನ್ಯದಲ್ಲಿದೆಯೇ ಎಂಬುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.'
      },
      {
        en: 'Inspect both upper and lower leaf surfaces, stems, and roots (or seed coat/storage bags) in daylight.',
        kn: 'ಹಗಲು ಬೆಳಕಿನಲ್ಲಿ ಎಲೆಯ ಮೇಲ್ಭಾಗ, ಹಿಂಭಾಗ, ಕಾಂಡ ಮತ್ತು ಬೇರನ್ನು (ಅಥವಾ ಬೀಜ/ಚೀಲಗಳನ್ನು) ಪರಿಶೀಲಿಸಿ.'
      }
    ];
  }

  // standing_crop
  const list = [
    {
      en: `Walk across 5 spots in your ${cropNameEn} field (W-pattern) and inspect 10 plants per spot — check leaf undersides, growing tips, stems, and fruits/pods.`,
      kn: `ನಿಮ್ಮ ${cropNameKn} ಹೊಲದ 5 ಭಾಗಗಳಲ್ಲಿ ತಿರುಗಿ ತಲಾ 10 ಗಿಡಗಳ ಎಲೆ ಹಿಂಭಾಗ, ಸುಳಿ, ಕಾಂಡ ಮತ್ತು ಕಾಯಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.`
    },
    {
      en: 'Check whether damage is crossing Economic Threshold Level (ETL) and look for beneficial predators (ladybird beetles, spiders) before deciding on any spray.',
      kn: 'ಹಾನಿಯು ಆರ್ಥಿಕ ಮಿತಿ (ETL) ದಾಟಿದೆಯೇ ಮತ್ತು ಲೇಡಿಬರ್ಡ್ ದುಂಬಿ, ಜೇಡಗಳಂತಹ ಮಿತ್ರ ಕೀಟಗಳು ಇವೆಯೇ ಗಮನಿಸಿ.'
    },
    {
      en: 'Rule out nutrient deficiency, waterlogging, or drought stress before applying any crop protection chemical.',
      kn: 'ರಾಸಾಯನಿಕ ಸಿಂಪಡಿಸುವ ಮುನ್ನ ಪೋಷಕಾಂಶ ಕೊರತೆ ಅಥವಾ ನೀರಿನ ಒತ್ತಡವಲ್ಲ ಎಂಬುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.'
    }
  ];
  if (pest?.symptoms?.en) {
    list.unshift({
      en: `Look for characteristic signs of ${pest.name?.en || 'this issue'}: ${pest.symptoms.en}`,
      kn: `${pest.name?.kn || 'ಈ ಸಮಸ್ಯೆಯ'} ಲಕ್ಷಣಗಳನ್ನು ಗಮನಿಸಿ: ${pest.symptoms.kn || pest.symptoms.en}`
    });
  }
  return list;
}

function buildNonChemicalIpmOptions(intendedUse, crop, pest) {
  if (intendedUse === 'pre_sowing_seed') {
    return [
      {
        category: { en: 'Physical & Mechanical Sorting', kn: 'ಭೌತಿಕ ಮತ್ತು ಯಾಂತ್ರಿಕ ಬೇರ್ಪಡಿಸುವಿಕೆ' },
        title: { en: 'Winnowing, Sieving & Hand-Sorting', kn: 'ತೂರುವಿಕೆ, ಜರಡಿ ಹಿಡಿಯುವುದು ಮತ್ತು ಕೈಯಿಂದ ಬೇರ್ಪಡಿಸುವಿಕೆ' },
        detail: {
          en: 'Remove broken, shrivelled, insect-bored, discolored seeds and inert matter before sowing. Use brine/salt-water floatation only where recommended for paddy.',
          kn: 'ಬಿತ್ತನೆಗೆ ಮುನ್ನ ಒಡೆದ, ಸುಕ್ಕುಗಟ್ಟಿದ, ಕೀಟ ಕೊರೆದ ಮತ್ತು ಬಣ್ಣ ಬದಲಾದ ಬೀಜಗಳನ್ನು ಬೇರ್ಪಡಿಸಿ ತೆಗೆಯಿರಿ.'
        }
      },
      {
        category: { en: 'Biological Seed Protection', kn: 'ಜೈವಿಕ ಬೀಜ ಸಂರಕ್ಷಣೆ' },
        title: { en: 'Shade Drying & Clean Seed Dressing Practices', kn: 'ನೆರಳಿನಲ್ಲಿ ಒಣಗಿಸುವಿಕೆ ಮತ್ತು ಜೈವಿಕ ಬೀಜೋಪಚಾರ' },
        detail: {
          en: 'Ensure seeds are properly dried to safe moisture before storage or sowing; use ICAR/KVK-recommended bio-agents (such as Trichoderma) where appropriate.',
          kn: 'ಬೀಜಗಳನ್ನು ಸುರಕ್ಷಿತ ತೇವಾಂಶಕ್ಕೆ ಒಣಗಿಸಿ; ಸೂಕ್ತ ಬೆಳೆಗಳಿಗೆ KVK ಶಿಫಾರಸು ಮಾಡಿದ ಜೈವಿಕ ಏಜೆಂಟ್ ಬಳಸಿ.'
        }
      }
    ];
  }

  if (intendedUse === 'stored_grain') {
    return [
      {
        category: { en: 'Sanitation & Moisture Control', kn: 'ಸ್ವಚ್ಛತೆ ಮತ್ತು ತೇವಾಂಶ ನಿಯಂತ್ರಣ' },
        title: { en: 'Sun-Drying, Clean Bins & Dunnage', kn: 'ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗಿಸುವಿಕೆ ಮತ್ತು ಸ್ವಚ್ಛ ಸಂಗ್ರಹಣೆ' },
        detail: {
          en: 'Sun-dry grain to safe storage moisture (typically 10–12% for cereals, 8–10% for pulses), clean storage bins thoroughly, and stack bags on wooden pallets away from walls.',
          kn: 'ಧಾನ್ಯವನ್ನು ಸುರಕ್ಷಿತ ತೇವಾಂಶಕ್ಕೆ ಒಣಗಿಸಿ, ಗೋದಾಮು/ಡಬ್ಬಿಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ ಮತ್ತು ಚೀಲಗಳನ್ನು ಮರದ ಹಲಗೆಗಳ ಮೇಲೆ ಗೋಡೆಯಿಂದ ದೂರ ಜೋಡಿಸಿ.'
        }
      },
      {
        category: { en: 'Non-Chemical Storage Protection', kn: 'ರಾಸಾಯನಿಕ ರಹಿತ ಶೇಖರಣಾ ರಕ್ಷಣೆ' },
        title: { en: 'Hermetic / Triple-Layer Bags & Neem Leaf Layering (for small seed lots)', kn: 'ಹರ್ಮಟಿಕ್ ಚೀಲಗಳು ಮತ್ತು ಬೇವಿನ ಎಲೆ ಬಳಕೆ' },
        detail: {
          en: 'Use airtight hermetic bags (PICS/super-grain bags) for seed or grain storage to suffocate storage insects without chemicals.',
          kn: 'ರಾಸಾಯನಿಕಗಳಿಲ್ಲದೆ ಶೇಖರಣಾ ಕೀಟಗಳನ್ನು ತಡೆಯಲು ಗಾಳಿಯಾಡದ ಹರ್ಮಟಿಕ್ ಚೀಲಗಳನ್ನು ಬಳಸಿ.'
        }
      }
    ];
  }

  if (intendedUse === 'uncertain') {
    return [
      {
        category: { en: 'General Safe Practice', kn: 'ಸಾಮಾನ್ಯ ಸುರಕ್ಷಿತ ಕ್ರಮ' },
        title: { en: 'Field/Batch Isolation & Monitoring', kn: 'ಪ್ರತ್ಯೇಕಿಸುವಿಕೆ ಮತ್ತು ನಿಗಾ' },
        detail: {
          en: 'Do not spray or apply any chemical until crop, pest, and intended use are confirmed. Remove heavily damaged plant parts or isolate affected seed bags.',
          kn: 'ಬೆಳೆ, ಕೀಟ ಮತ್ತು ಬಳಕೆಯ ಉದ್ದೇಶ ಖಚಿತವಾಗುವವರೆಗೆ ಯಾವುದೇ ರಾಸಾಯನಿಕ ಸಿಂಪಡಿಸಬೇಡಿ.'
        }
      }
    ];
  }

  // standing_crop: pull from matched pest IPM if available + universal IPM
  const options = [];
  if (pest?.ipm) {
    if (pest.ipm.cultural) {
      options.push({
        category: { en: 'Cultural Control', kn: 'ಸಾಂಸ್ಕೃತಿಕ ನಿಯಂತ್ರಣ' },
        title: { en: 'Field & Crop Management', kn: 'ಹೊಲ ಮತ್ತು ಬೆಳೆ ನಿರ್ವಹಣೆ' },
        detail: pest.ipm.cultural
      });
    }
    if (pest.ipm.mechanical) {
      options.push({
        category: { en: 'Mechanical & Physical Control', kn: 'ಯಾಂತ್ರಿಕ ಮತ್ತು ಭೌತಿಕ ನಿಯಂತ್ರಣ' },
        title: { en: 'Traps & Manual Removal', kn: 'ಬಲೆಗಳು ಮತ್ತು ಕೈಯಿಂದ ತೆಗೆಯುವಿಕೆ' },
        detail: pest.ipm.mechanical
      });
    }
    if (pest.ipm.biological) {
      options.push({
        category: { en: 'Biological Control', kn: 'ಜೈವಿಕ ನಿಯಂತ್ರಣ' },
        title: { en: 'Beneficial Insects & Bio-agents', kn: 'ಮಿತ್ರ ಕೀಟಗಳು ಮತ್ತು ಜೈವಿಕ ಏಜೆಂಟ್‌ಗಳು' },
        detail: pest.ipm.biological
      });
    }
    if (pest.ipm.organic) {
      options.push({
        category: { en: 'Botanical / Organic Option', kn: 'ಸಸ್ಯಜನ್ಯ / ಸಾವಯವ ಆಯ್ಕೆ' },
        title: { en: 'Neem / Bio-extract Spray', kn: 'ಬೇವಿನ / ಜೈವಿಕ ದ್ರಾವಣ' },
        detail: pest.ipm.organic
      });
    }
  }

  if (options.length === 0) {
    options.push(
      {
        category: { en: 'Cultural & Mechanical IPM', kn: 'ಸಾಂಸ್ಕೃತಿಕ ಮತ್ತು ಯಾಂತ್ರಿಕ IPM' },
        title: { en: 'Sanitation, Yellow Sticky / Pheromone Traps', kn: 'ಸ್ವಚ್ಛತೆ ಮತ್ತು ಮೋಹಕ ಬಲೆಗಳು' },
        detail: {
          en: `Remove heavily infested leaves/shoots in ${crop?.name?.en || 'the crop'}, maintain field sanitation, and install pheromone or yellow sticky traps for monitoring.`,
          kn: `${crop?.name?.kn || 'ಬೆಳೆಯಲ್ಲಿ'} ಬಾಧಿತ ಭಾಗಗಳನ್ನು ತೆಗೆದು ನಾಶಪಡಿಸಿ ಮತ್ತು ನಿಗಾವಿಗಾಗಿ ಫೆರಮೋನ್ ಅಥವಾ ಹಳದಿ ಅಂಟು ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ.'`
        }
      },
      {
        category: { en: 'Botanical Option', kn: 'ಸಸ್ಯಜನ್ಯ ಆಯ್ಕೆ' },
        title: { en: 'Neem Seed Kernel Extract (NSKE 5%) / Conservation of Predators', kn: 'ಬೇವಿನ ಬೀಜದ ಕಷಾಯ (NSKE 5%) ಮತ್ತು ಮಿತ್ರ ಕೀಟ ರಕ್ಷಣೆ' },
        detail: {
          en: 'Conserve natural enemies (ladybird beetles, lacewings, spiders) and prefer neem-based botanicals before considering any chemical intervention.',
          kn: 'ಲೇಡಿಬರ್ಡ್ ದುಂಬಿ ಮತ್ತು ಜೇಡಗಳಂತಹ ಮಿತ್ರ ಕೀಟಗಳನ್ನು ಸಂರಕ್ಷಿಸಿ ಮತ್ತು ರಾಸಾಯನಿಕಗಳಿಗಿಂತ ಮೊದಲು ಬೇವಿನ ಕಷಾಯವನ್ನು ಪರಿಗಣಿಸಿ.'
        }
      }
    );
  }

  return options;
}

function evaluateSprayingAdvisory(payload = {}) {
  const {
    cropId,
    pestId,
    pestQuery,
    symptomsText,
    intendedUse = 'uncertain',
    packDetails = null,
    fromScanner = false
  } = payload;

  const safeIntendedUse = VALID_INTENDED_USES.includes(intendedUse) ? intendedUse : 'uncertain';
  const crop = resolveCrop(cropId);
  const { pest, pestCertainty, pestKeys } = resolvePestForCrop(crop, { pestId, pestQuery, symptomsText });

  const whatToInspectFirst = buildInspectionChecklist(safeIntendedUse, crop, pest);
  const nonChemicalIpmOptions = buildNonChemicalIpmOptions(safeIntendedUse, crop, pest);
  const educationalReferences =
    ICAR_GUIDANCE_REFERENCES[safeIntendedUse] || ICAR_GUIDANCE_REFERENCES.standing_crop;

  // Determine label lookup outcome
  let labelLookup;

  if (safeIntendedUse === 'uncertain' || !crop || pestCertainty === 'uncertain') {
    labelLookup = {
      status: 'UNCERTAIN_NO_LABEL',
      matches: [],
      availableOptionsCount: 0,
      packFilterApplied: false,
      message: {
        en: 'No verified spray option for this selection. No pesticide dose, spray interval, tank mix, or chemical substitute can be recommended because the crop, pest, or intended use is uncertain.',
        kn: 'ಈ ಆಯ್ಕೆಗೆ ದೃಢೀಕೃತ ಸಿಂಪಡಣೆ ಆಯ್ಕೆ ಇಲ್ಲ. ಬೆಳೆ, ಕೀಟ ಅಥವಾ ಬಳಕೆಯ ಉದ್ದೇಶ ಅನಿಶ್ಚಿತವಾಗಿರುವುದರಿಂದ ಯಾವುದೇ ಕೀಟನಾಶಕ ಪ್ರಮಾಣ, ಸಿಂಪಡಣೆ ಅಂತರ ಅಥವಾ ಪರ್ಯಾಯವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುವುದಿಲ್ಲ.'
      },
      nextStep: {
        en: 'Practical next step: Complete the field inspection checklist above, follow the non-chemical IPM options, or consult your nearest Krishi Vigyan Kendra (KVK) before buying or spraying any product.',
        kn: 'ಮುಂದಿನ ಕ್ರಮ: ಮೇಲಿನ ಕ್ಷೇತ್ರ ಪರಿಶೀಲನಾ ಪಟ್ಟಿಯನ್ನು ಅನುಸರಿಸಿ, ರಾಸಾಯನಿಕ ರಹಿತ IPM ಕ್ರಮಗಳನ್ನು ಪಾಲಿಸಿ ಅಥವಾ ಹತ್ತಿರದ KVK ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.'
      }
    };
  } else {
    const allMatches = findVerifiedLabels({
      intendedUse: safeIntendedUse,
      cropId: crop.id,
      pestKeys
    });
    const hasPackFilter = Boolean(
      packDetails &&
      (String(packDetails.activeIngredient || '').trim() ||
        String(packDetails.concentration || '').trim() ||
        String(packDetails.formulation || '').trim())
    );
    const matches = hasPackFilter
      ? findVerifiedLabels({
          intendedUse: safeIntendedUse,
          cropId: crop.id,
          pestKeys,
          packDetails
        })
      : allMatches;

    if (matches.length > 0) {
      labelLookup = {
        status: 'VERIFIED_MATCH',
        matches,
        availableOptionsCount: allMatches.length,
        packFilterApplied: hasPackFilter,
        message: {
          en: `${matches.length} verified official PPQS/CIBRC label option(s) found for ${crop.name.en} (${safeIntendedUse.replace(/_/g, ' ')}).`,
          kn: `${crop.name.kn} ಬೆಳೆಗೆ ${matches.length} ದೃಢೀಕೃತ ಅಧಿಕೃತ PPQS/CIBRC ಲೇಬಲ್ ಆಯ್ಕೆ(ಗಳು) ಲಭ್ಯವಿವೆ.`
        },
        nextStep: {
          en: 'Compare the active ingredient, concentration, and formulation on your physical product pack with the verified label above, and strictly follow label directions, precautions, and harvest waiting period (PHI).',
          kn: 'ನಿಮ್ಮ ಉತ್ಪನ್ನದ ಪ್ಯಾಕ್ ಮೇಲಿನ ಸಕ್ರಿಯ ಘಟಕ, ಸಾಂದ್ರತೆ ಮತ್ತು ಸೂತ್ರೀಕರಣವನ್ನು ಮೇಲಿನ ದೃಢೀಕೃತ ಲೇಬಲ್‌ನೊಂದಿಗೆ ಹೋಲಿಸಿ ಮತ್ತು ಎಲ್ಲಾ ಸುರಕ್ಷತಾ ನಿಯಮಗಳನ್ನು ಪಾಲಿಸಿ.'
        }
      };
    } else {
      const noMatchMsg = hasPackFilter
        ? {
            en: 'No verified spray option for this selection. The product pack details entered (active ingredient, concentration, or formulation) do not exactly match any verified PPQS/CIBRC label for this crop, target, and intended use.',
            kn: 'ಈ ಆಯ್ಕೆಗೆ ದೃಢೀಕೃತ ಸಿಂಪಡಣೆ ಆಯ್ಕೆ ಇಲ್ಲ. ನೀವು ನಮೂದಿಸಿದ ಪ್ಯಾಕ್ ವಿವರಗಳು (ಸಕ್ರಿಯ ಘಟಕ, ಸಾಂದ್ರತೆ ಅಥವಾ ಸೂತ್ರೀಕರಣ) ಈ ಬೆಳೆ ಮತ್ತು ಗುರಿಗೆ ದೃಢೀಕೃತ PPQS/CIBRC ಲೇಬಲ್‌ನೊಂದಿಗೆ ನಿಖರವಾಗಿ ತಾಳೆಯಾಗುವುದಿಲ್ಲ.'
          }
        : safeIntendedUse === 'standing_crop'
        ? {
            en: `No verified spray option for this selection. No official Indian (PPQS/CIBRC) label match was found in our catalog for ${crop.name.en} and this specific target. We do not guess doses, tank mixes, or substitutes.`,
            kn: `ಈ ಆಯ್ಕೆಗೆ ದೃಢೀಕೃತ ಸಿಂಪಡಣೆ ಆಯ್ಕೆ ಇಲ್ಲ. ${crop.name.kn} ಬೆಳೆ ಮತ್ತು ಈ ನಿರ್ದಿಷ್ಟ ಗುರಿಗೆ ನಮ್ಮ ದತ್ತಸಂಚಯದಲ್ಲಿ ಅಧಿಕೃತ PPQS/CIBRC ಲೇಬಲ್ ಕಂಡುಬಂದಿಲ್ಲ.`
          }
        : {
            en: 'No verified seed treatment found for this situation.',
            kn: 'ಈ ಪರಿಸ್ಥಿತಿಗೆ ದೃಢೀಕೃತ ಬೀಜೋಪಚಾರ ಕಂಡುಬಂದಿಲ್ಲ.'
          };

      const nextStepMsg =
        safeIntendedUse === 'standing_crop'
          ? {
              en: 'Follow the field checks and non-chemical IPM options above, or contact your local KVK / State Agriculture Officer to verify an approved CIBRC label.',
              kn: 'ಮೇಲಿನ ಕ್ಷೇತ್ರ ಪರಿಶೀಲನೆ ಮತ್ತು ರಾಸಾಯನಿಕ ರಹಿತ IPM ಕ್ರಮಗಳನ್ನು ಅನುಸರಿಸಿ ಅಥವಾ ಸ್ಥಳೀಯ KVK / ಕೃಷಿ ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.'
            }
          : {
              en: 'Keep the affected seed or grain batch separate from healthy stock and contact your local agricultural extension office (KVK / Raitha Samparka Kendra).',
              kn: 'ಬಾಧಿತ ಬೀಜ ಅಥವಾ ಧಾನ್ಯದ ಬ್ಯಾಚ್ ಅನ್ನು ಆರೋಗ್ಯಕರ ದಾಸ್ತಾನಿನಿಂದ ಪ್ರತ್ಯೇಕವಾಗಿ ಇಡಿ ಮತ್ತು ಸ್ಥಳೀಯ KVK / ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರವನ್ನು ಸಂಪರ್ಕಿಸಿ.'
            };

      labelLookup = {
        status: 'NO_VERIFIED_MATCH',
        matches: [],
        availableOptionsCount: allMatches.length,
        packFilterApplied: hasPackFilter,
        message: noMatchMsg,
        nextStep: nextStepMsg
      };
    }
  }

  return {
    success: true,
    reviewDate: REVIEW_DATE,
    fromScanner: Boolean(fromScanner),
    confirmedContext: {
      crop: crop ? { id: crop.id, name: crop.name, scientificName: crop.scientificName, emoji: crop.emoji } : null,
      pest: pest ? { id: pest.id, name: pest.name } : null,
      pestCertainty,
      intendedUse: safeIntendedUse,
      symptomsText: symptomsText || null
    },
    whatToInspectFirst,
    nonChemicalIpmOptions,
    labelLookup,
    educationalReferences
  };
}

module.exports = {
  VALID_INTENDED_USES,
  evaluateSprayingAdvisory
};
