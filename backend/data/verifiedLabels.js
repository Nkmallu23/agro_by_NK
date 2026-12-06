/**
 * AgroGuide Verified Official Indian Pesticide Label & ICAR Educational Reference Catalog
 *
 * Strict Source-Audit Policy (Updated 2026-12-06):
 *  - Every `verificationStatus: 'verified'` record has been directly checked against
 *    the official PPQS/CIBRC Major Uses of Pesticides PDF documents (dated 30.09.2026)
 *    or CIBRC Registered Products guidelines.
 *  - Each verified record stores the direct PDF URL, exact page number and table row,
 *    exact published active ingredient, concentration, formulation, dose, water dilution,
 *    precautions, and harvest waiting period (PHI) — or "Not stated on this label."
 *  - Existing `cibrcApproved` flags in general crop files are NOT auto-promoted without
 *    direct document verification.
 *  - Standing-crop labels, pre-sowing seed treatments, and stored-grain pest controls
 *    are kept strictly separate.
 */

const REVIEW_DATE = '2026-12-06';

const PPQS_INSECTICIDES_PDF =
  'https://ppqs.gov.in/sites/default/files/MUP%20%28insecticide%29%20%2030.09.2026.pdf';
const PPQS_FUNGICIDES_PDF =
  'https://ppqs.gov.in/sites/default/files/Fungicide%20MUP%20%20as%20on%2030.09.2026.pdf';
const PPQS_BIO_FUNGICIDES_PDF =
  'https://ppqs.gov.in/sites/default/files/3.%20bio%20fungicides%20MUP%20as%20on%2030.09.2026.pdf';
const PPQS_REGISTERED_URL =
  'https://ppqs.gov.in/divisions/cib-rc/registered-products';

const NOT_STATED = {
  en: 'Not stated on this label.',
  kn: 'ಈ ಲೇಬಲ್‌ನಲ್ಲಿ ನಮೂದಿಸಲಾಗಿಲ್ಲ.'
};

function makeStandingRecord({
  id,
  cropIds,
  targetPests,
  targetPestLabel,
  productName,
  activeIngredientName,
  concentration,
  formulationCode,
  formulationType,
  directionsEn,
  directionsKn,
  precautionsEn,
  precautionsKn,
  phiDays,
  sourceDocument,
  sourceSection,
  sourceUrl
}) {
  return {
    id,
    intendedUse: 'standing_crop',
    cropIds,
    targetPests,
    targetPestLabel,
    productName,
    activeIngredientName,
    concentration,
    formulationCode,
    formulationType,
    labelDirections: { en: directionsEn, kn: directionsKn },
    precautions: precautionsEn
      ? { en: precautionsEn, kn: precautionsKn || precautionsEn }
      : NOT_STATED,
    waitingPeriod:
      phiDays !== null && phiDays !== undefined
        ? {
            en: `${phiDays} days Pre-Harvest Interval (PHI)`,
            kn: `ಕೊಯ್ಲಿನ ಮುನ್ನ ${phiDays} ದಿನಗಳ ಕಾಯುವ ಅವಧಿ (PHI)`
          }
        : NOT_STATED,
    requiresLicensedFumigation: false,
    verificationStatus: 'verified',
    sourceAuthority: 'PPQS / CIBRC (Directorate of Plant Protection, Quarantine & Storage)',
    sourceDocument,
    sourceSection,
    sourceUrl,
    reviewDate: REVIEW_DATE
  };
}

const VERIFIED_LABELS = [
  // ============================================================================
  // 1. STANDING CROP — AUDITED DIRECTLY AGAINST OFFICIAL PPQS PDFs (30.09.2026)
  // ============================================================================

  // --- Chlorantraniliprole 18.50% SC (mup_insecticides.pdf, p.12 & p.13) ---
  makeStandingRecord({
    id: 'ppqs_bengal_gram_pod_borer_chlorantraniliprole_18_5_sc',
    cropIds: ['bengal_gram'],
    targetPests: ['bengal_gram_pod_borer', 'pod_borer', 'pod borers'],
    targetPestLabel: { en: 'Pod borers (Gram Pod Borer)', kn: 'ಕಾಯಿಕೊರಕ (Gram Pod Borer)' },
    productName: 'Chlorantraniliprole 18.50% SC',
    activeIngredientName: 'Chlorantraniliprole',
    concentration: '18.50%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '25 g a.i./ha (125 ml/ha formulation) in 500 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 25 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (125 ಮಿ.ಲೀ/ಹೆಕ್ಟೇರ್ ಸೂತ್ರೀಕರಣ) ಅನ್ನು 500 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 11,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 12 — Chlorantraniliprole 18.50% SC, Bengal gram (Pod borers)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_rice_stem_borer_chlorantraniliprole_18_5_sc',
    cropIds: ['rice'],
    targetPests: ['rice_stem_borer', 'stem_borer', 'leaf_folder'],
    targetPestLabel: { en: 'Stem borer, Leaf folder', kn: 'ಕಾಂಡ ಕೊರಕ, ಎಲೆ ಮುದುರು ಹುಳು' },
    productName: 'Chlorantraniliprole 18.50% SC',
    activeIngredientName: 'Chlorantraniliprole',
    concentration: '18.50%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '30 g a.i./ha (150 ml/ha formulation) in 500 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 30 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (150 ಮಿ.ಲೀ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 47,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 12 — Chlorantraniliprole 18.50% SC, Rice (Stem borer, Leaf folder)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_cotton_bollworm_chlorantraniliprole_18_5_sc',
    cropIds: ['cotton'],
    targetPests: ['cotton_american_bollworm', 'cotton_spotted_bollworm', 'cotton_tobacco_caterpillar', 'bollworm'],
    targetPestLabel: { en: 'American bollworm, Spotted bollworm, Tobacco caterpillar', kn: 'ಅಮೆರಿಕನ್ ಕಾಯಿಕೊರಕ, ಚುಕ್ಕೆ ಕಾಯಿಕೊರಕ' },
    productName: 'Chlorantraniliprole 18.50% SC',
    activeIngredientName: 'Chlorantraniliprole',
    concentration: '18.50%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '30 g a.i./ha (150 ml/ha formulation) in 500 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 30 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (150 ಮಿ.ಲೀ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 9,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 12 — Chlorantraniliprole 18.50% SC, Cotton (American bollworm, Spotted bollworm, Tobacco caterpillar)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_tomato_fruit_borer_chlorantraniliprole_18_5_sc',
    cropIds: ['tomato'],
    targetPests: ['tomato_fruit_borer', 'fruit_borer'],
    targetPestLabel: { en: 'Fruit borer', kn: 'ಕಾಯಿಕೊರಕ' },
    productName: 'Chlorantraniliprole 18.50% SC',
    activeIngredientName: 'Chlorantraniliprole',
    concentration: '18.50%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '30 g a.i./ha (150 ml/ha formulation) in 500 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 30 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (150 ಮಿ.ಲೀ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 3,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 12 — Chlorantraniliprole 18.50% SC, Tomato (Fruit borer)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_chilli_fruit_borer_chlorantraniliprole_18_5_sc',
    cropIds: ['chilli'],
    targetPests: ['chilli_fruit_borer', 'fruit_borer', 'tobacco_caterpillar'],
    targetPestLabel: { en: 'Fruit borer and Tobacco caterpillar', kn: 'ಕಾಯಿಕೊರಕ ಮತ್ತು ತಂಬಾಕು ಕಂಬಳಿಹುಳು' },
    productName: 'Chlorantraniliprole 18.50% SC',
    activeIngredientName: 'Chlorantraniliprole',
    concentration: '18.50%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '30 g a.i./ha (150 ml/ha formulation) in 500 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 30 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (150 ಮಿ.ಲೀ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 3,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 12 — Chlorantraniliprole 18.50% SC, Chilli (Fruit borer and Tobacco caterpillar)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_brinjal_shoot_fruit_borer_chlorantraniliprole_18_5_sc',
    cropIds: ['brinjal'],
    targetPests: ['brinjal_shoot_fruit_borer', 'shoot_fruit_borer', 'fruit_borer'],
    targetPestLabel: { en: 'Shoot & Fruit borer', kn: 'ಕಾಂಡ ಮತ್ತು ಕಾಯಿಕೊರಕ' },
    productName: 'Chlorantraniliprole 18.50% SC',
    activeIngredientName: 'Chlorantraniliprole',
    concentration: '18.50%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '40 g a.i./ha (200 ml/ha formulation) in 500–750 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 40 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (200 ಮಿ.ಲೀ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500–750 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 22,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 12 — Chlorantraniliprole 18.50% SC, Brinjal (Shoot & Fruit borer)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_red_gram_pod_borer_chlorantraniliprole_18_5_sc',
    cropIds: ['red_gram'],
    targetPests: ['red_gram_pod_borer', 'red_gram_pod_fly', 'pod_borer'],
    targetPestLabel: { en: 'Gram Pod borer and Pod fly', kn: 'ಕಾಯಿಕೊರಕ ಮತ್ತು ಕಾಯಿ ನೊಣ' },
    productName: 'Chlorantraniliprole 18.50% SC',
    activeIngredientName: 'Chlorantraniliprole',
    concentration: '18.50%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '30 g a.i./ha (150 ml/ha formulation) in 500–750 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 30 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (150 ಮಿ.ಲೀ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500–750 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 29,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 12 — Chlorantraniliprole 18.50% SC, Pigeon pea (Gram Pod borer and Pod fly)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_green_gram_pod_borer_chlorantraniliprole_18_5_sc',
    cropIds: ['green_gram'],
    targetPests: ['green_gram_pod_borer', 'pod_borer'],
    targetPestLabel: { en: 'Pod borers (Helicoverpa armigera, Spodoptera litura, Maruca testulatis)', kn: 'ಕಾಯಿಕೊರಕ ಹುಳುಗಳು' },
    productName: 'Chlorantraniliprole 18.50% SC',
    activeIngredientName: 'Chlorantraniliprole',
    concentration: '18.50%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '25 g a.i./ha (125 ml/ha formulation) in 400–600 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 25 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (125 ಮಿ.ಲೀ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 400–600 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 14,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 12 — Chlorantraniliprole 18.50% SC, Green gram (Pod borers)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_black_gram_pod_borer_chlorantraniliprole_18_5_sc',
    cropIds: ['black_gram'],
    targetPests: ['black_gram_pod_borer', 'pod_borer'],
    targetPestLabel: { en: 'Pod borers', kn: 'ಕಾಯಿಕೊರಕ' },
    productName: 'Chlorantraniliprole 18.50% SC',
    activeIngredientName: 'Chlorantraniliprole',
    concentration: '18.50%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '20 g a.i./ha (100 ml/ha formulation) in 500 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 20 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (100 ಮಿ.ಲೀ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 20,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 12 — Chlorantraniliprole 18.50% SC, Black gram (Pod borers)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_soybean_caterpillar_chlorantraniliprole_18_5_sc',
    cropIds: ['soybean'],
    targetPests: ['soybean_semilooper', 'soybean_stem_fly', 'soybean_girdle_beetle', 'soybean_caterpillar'],
    targetPestLabel: { en: 'Green Semilooper, Stem fly, Girdle beetle and Tobacco caterpillar', kn: 'ಹಸಿರು ಸೆಮಿಲೂಪರ್, ಕಾಂಡ ನೊಣ, ಗರ್ಡಲ್ ದುಂಬಿ' },
    productName: 'Chlorantraniliprole 18.50% SC',
    activeIngredientName: 'Chlorantraniliprole',
    concentration: '18.50%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '30 g a.i./ha (150 ml/ha formulation) in 500–750 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 30 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (150 ಮಿ.ಲೀ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500–750 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 22,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 12 — Chlorantraniliprole 18.50% SC, Soybean',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_maize_faw_chlorantraniliprole_18_5_sc',
    cropIds: ['maize'],
    targetPests: ['maize_fall_armyworm', 'fall_armyworm', 'maize_stem_borer', 'stem_borer'],
    targetPestLabel: { en: 'Spotted stem borer, Pink stem borer, Fall armyworm', kn: 'ಕಾಂಡ ಕೊರಕ, ಸೈನಿಕ ಹುಳು (Fall armyworm)' },
    productName: 'Chlorantraniliprole 18.50% SC',
    activeIngredientName: 'Chlorantraniliprole',
    concentration: '18.50%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '40 g a.i./ha (200 ml/ha formulation) in 500 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 40 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (200 ಮಿ.ಲೀ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 10,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 12 — Chlorantraniliprole 18.50% SC, Maize (Stem borers, Fall armyworm)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_okra_fruit_borer_chlorantraniliprole_18_5_sc',
    cropIds: ['okra'],
    targetPests: ['okra_fruit_borer', 'okra_shoot_fruit_borer', 'fruit_borer'],
    targetPestLabel: { en: 'Fruit Borer', kn: 'ಕಾಯಿಕೊರಕ' },
    productName: 'Chlorantraniliprole 18.50% SC',
    activeIngredientName: 'Chlorantraniliprole',
    concentration: '18.50%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '25 g a.i./ha (125 ml/ha formulation) in 500 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 25 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (125 ಮಿ.ಲೀ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 5,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 12 — Chlorantraniliprole 18.50% SC, Okra (Bhindi) (Fruit Borer)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_cabbage_dbm_chlorantraniliprole_18_5_sc',
    cropIds: ['cabbage'],
    targetPests: ['cabbage_diamondback_moth', 'diamondback_moth'],
    targetPestLabel: { en: 'Diamond back moth', kn: 'ಡೈಮಂಡ್ ಬ್ಯಾಕ್ ಪತಂಗ' },
    productName: 'Chlorantraniliprole 18.50% SC',
    activeIngredientName: 'Chlorantraniliprole',
    concentration: '18.50%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '10 g a.i./ha (50 ml/ha formulation) in 500 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 10 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (50 ಮಿ.ಲೀ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 3,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 12 — Chlorantraniliprole 18.50% SC, Cabbage (Diamond back moth)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_groundnut_tobacco_caterpillar_chlorantraniliprole_18_5_sc',
    cropIds: ['groundnut'],
    targetPests: ['groundnut_tobacco_caterpillar', 'tobacco_caterpillar'],
    targetPestLabel: { en: 'Tobacco caterpillar (Spodoptera litura)', kn: 'ತಂಬಾಕು ಕಂಬಳಿಹುಳು' },
    productName: 'Chlorantraniliprole 18.50% SC',
    activeIngredientName: 'Chlorantraniliprole',
    concentration: '18.50%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '30 g a.i./ha (150 ml/ha formulation) in 500 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 30 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (150 ಮಿ.ಲೀ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 28,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 12 — Chlorantraniliprole 18.50% SC, Groundnut (Tobacco caterpillar)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_sugarcane_borer_chlorantraniliprole_18_5_sc',
    cropIds: ['sugarcane'],
    targetPests: ['sugarcane_early_shoot_borer', 'sugarcane_top_borer', 'early_shoot_borer', 'top_borer'],
    targetPestLabel: { en: 'Early shoot borer, Top borer', kn: 'ಆರಂಭಿಕ ಸುಳಿ ಕೊರಕ, ತುದಿ ಕೊರಕ' },
    productName: 'Chlorantraniliprole 18.50% SC',
    activeIngredientName: 'Chlorantraniliprole',
    concentration: '18.50%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '75 g a.i./ha (375 ml/ha formulation) in 1000 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 75 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (375 ಮಿ.ಲೀ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 1000 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 208,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 12 — Chlorantraniliprole 18.50% SC, Sugarcane (Early shoot borer, Top borer)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),

  // --- Emamectin Benzoate 5% SG (mup_insecticides.pdf, p.25) ---
  makeStandingRecord({
    id: 'ppqs_bengal_gram_pod_borer_emamectin_5_sg',
    cropIds: ['bengal_gram'],
    targetPests: ['bengal_gram_pod_borer', 'pod_borer'],
    targetPestLabel: { en: 'Pod borer (Chickpea)', kn: 'ಕಾಯಿಕೊರಕ (ಕಡಲೆ)' },
    productName: 'Emamectin Benzoate 5% SG',
    activeIngredientName: 'Emamectin Benzoate',
    concentration: '5%',
    formulationCode: 'SG',
    formulationType: 'SG (Soluble Granules)',
    directionsEn: '11 g a.i./ha (220 g/ha formulation) in 500 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 11 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (220 ಗ್ರಾಂ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 14,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 25 — Emamectin benzoate 05% SG, Chickpea (Pod borer)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_cotton_bollworm_emamectin_5_sg',
    cropIds: ['cotton'],
    targetPests: ['cotton_pink_bollworm', 'cotton_american_bollworm', 'pink_bollworm', 'bollworm'],
    targetPestLabel: { en: 'Boll worms', kn: 'ಕಾಯಿಕೊರಕ ಹುಳುಗಳು' },
    productName: 'Emamectin Benzoate 5% SG',
    activeIngredientName: 'Emamectin Benzoate',
    concentration: '5%',
    formulationCode: 'SG',
    formulationType: 'SG (Soluble Granules)',
    directionsEn: '9.5–11.0 g a.i./ha (190–220 g/ha formulation) in 500 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 9.5–11.0 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (190–220 ಗ್ರಾಂ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 10,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 25 — Emamectin benzoate 05% SG, Cotton (Boll worms)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_red_gram_pod_borer_emamectin_5_sg',
    cropIds: ['red_gram'],
    targetPests: ['red_gram_pod_borer', 'pod_borer'],
    targetPestLabel: { en: 'Pod borer (Arhar / Tur)', kn: 'ಕಾಯಿಕೊರಕ (ತೊಗರಿ)' },
    productName: 'Emamectin Benzoate 5% SG',
    activeIngredientName: 'Emamectin Benzoate',
    concentration: '5%',
    formulationCode: 'SG',
    formulationType: 'SG (Soluble Granules)',
    directionsEn: '11 g a.i./ha (220 g/ha formulation) in 500–750 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 11 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (220 ಗ್ರಾಂ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500–750 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 14,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 25 — Emamectin benzoate 05% SG, Red gram (Pod borer)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_chilli_thrips_borer_emamectin_5_sg',
    cropIds: ['chilli'],
    targetPests: ['chilli_thrips', 'chilli_fruit_borer', 'chilli_mites', 'thrips', 'fruit_borer'],
    targetPestLabel: { en: 'Fruit borer, Thrips, Mites', kn: 'ಕಾಯಿಕೊರಕ, ಥ್ರಿಪ್ಸ್, ನುಸಿ' },
    productName: 'Emamectin Benzoate 5% SG',
    activeIngredientName: 'Emamectin Benzoate',
    concentration: '5%',
    formulationCode: 'SG',
    formulationType: 'SG (Soluble Granules)',
    directionsEn: '10 g a.i./ha (200 g/ha formulation) in 500 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 10 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (200 ಗ್ರಾಂ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 3,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 25 — Emamectin benzoate 05% SG, Chilli (Fruit borer, Thrips, Mites)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_grapes_thrips_emamectin_5_sg',
    cropIds: ['grapes'],
    targetPests: ['grapes_thrips', 'thrips'],
    targetPestLabel: { en: 'Thrips', kn: 'ಥ್ರಿಪ್ಸ್' },
    productName: 'Emamectin Benzoate 5% SG',
    activeIngredientName: 'Emamectin Benzoate',
    concentration: '5%',
    formulationCode: 'SG',
    formulationType: 'SG (Soluble Granules)',
    directionsEn: '11 g a.i./ha (220 g/ha formulation) in 500–1000 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 11 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (220 ಗ್ರಾಂ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500–1000 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 5,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 25 — Emamectin benzoate 05% SG, Grapes (Thrips)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),

  // --- Pymetrozine 50% WG (mup_insecticides.pdf, p.43) ---
  makeStandingRecord({
    id: 'ppqs_rice_bph_pymetrozine_50_wg',
    cropIds: ['rice'],
    targetPests: ['rice_bph', 'brown_plant_hopper', 'bph'],
    targetPestLabel: { en: 'Brown plant hopper', kn: 'ಕಂದು ಜಿಗಿಹುಳು (BPH)' },
    productName: 'Pymetrozine 50% WG',
    activeIngredientName: 'Pymetrozine',
    concentration: '50%',
    formulationCode: 'WG',
    formulationType: 'WG (Water Dispersible Granules)',
    directionsEn: '150 g a.i./ha (300 g/ha formulation) in 500 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 150 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (300 ಗ್ರಾಂ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 19,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 43 — Pymetrozine 50% WG, Paddy (Rice) (Brown plant hopper)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),

  // --- Fipronil 5% SC (mup_insecticides.pdf, p.29) ---
  makeStandingRecord({
    id: 'ppqs_chilli_thrips_fipronil_5_sc',
    cropIds: ['chilli'],
    targetPests: ['chilli_thrips', 'thrips', 'aphids', 'fruit_borer'],
    targetPestLabel: { en: 'Thrips, Aphids, Fruit borers', kn: 'ಥ್ರಿಪ್ಸ್, ಹೇನು, ಕಾಯಿಕೊರಕ' },
    productName: 'Fipronil 5% SC',
    activeIngredientName: 'Fipronil',
    concentration: '5%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '40–50 g a.i./ha (800–1000 ml/ha formulation) in 500 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 40–50 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (800–1000 ಮಿ.ಲೀ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 7,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 29 — Fipronil 05% SC, Chilli (Thrips, Aphids, Fruit borers)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),

  // --- Spinetoram 11.70% SC (mup_insecticides.pdf, p.46–47) ---
  makeStandingRecord({
    id: 'ppqs_maize_faw_spinetoram_11_7_sc',
    cropIds: ['maize'],
    targetPests: ['maize_fall_armyworm', 'fall_armyworm', 'armyworm'],
    targetPestLabel: { en: 'Fall Armyworm (Spodoptera frugiperda)', kn: 'ಸೈನಿಕ ಹುಳು (Fall Armyworm)' },
    productName: 'Spinetoram 11.70% SC',
    activeIngredientName: 'Spinetoram',
    concentration: '11.70%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '30 g a.i./ha (250 ml/ha formulation) in 500 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 30 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (250 ಮಿ.ಲೀ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 32,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 47 — Spinetoram 11.70% SC, Maize (Fall Armyworm)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_bengal_gram_pod_borer_spinetoram_11_7_sc',
    cropIds: ['bengal_gram'],
    targetPests: ['bengal_gram_pod_borer', 'pod_borer'],
    targetPestLabel: { en: 'Pod Borer (Helicoverpa armigera)', kn: 'ಕಾಯಿಕೊರಕ (Helicoverpa armigera)' },
    productName: 'Spinetoram 11.70% SC',
    activeIngredientName: 'Spinetoram',
    concentration: '11.70%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '45–54 g a.i./ha (375–450 ml/ha formulation) in 500–1000 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 45–54 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (375–450 ಮಿ.ಲೀ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500–1000 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 20,
    sourceDocument: 'PPQS MUP Insecticides (30.09.2026)',
    sourceSection: 'Page 47 — Spinetoram 11.70% SC, Chickpea (Pod Borer)',
    sourceUrl: PPQS_INSECTICIDES_PDF
  }),

  // --- Azoxystrobin 23% SC (mup_fungicides.pdf, p.2) ---
  makeStandingRecord({
    id: 'ppqs_tomato_blight_azoxystrobin_23_sc',
    cropIds: ['tomato'],
    targetPests: ['tomato_early_blight', 'tomato_late_blight', 'early_blight', 'late_blight'],
    targetPestLabel: { en: 'Early & Late blight', kn: 'ಆರಂಭಿಕ ಮತ್ತು ತಡವಾದ ಅಂಗಮಾರಿ ರೋಗ' },
    productName: 'Azoxystrobin 23% SC',
    activeIngredientName: 'Azoxystrobin',
    concentration: '23%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '125 g a.i./ha (500 ml/ha formulation) in 500 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 125 ಗ್ರಾಂ ಸಕ್ರಿಯ ಘಟಕ (500 ಮಿ.ಲೀ/ಹೆಕ್ಟೇರ್) ಅನ್ನು 500 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 3,
    sourceDocument: 'PPQS MUP Fungicides (30.09.2026)',
    sourceSection: 'Page 2 — Azoxystrobin 23% SC, Tomato (Early & Late blight)',
    sourceUrl: PPQS_FUNGICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_mango_anthracnose_azoxystrobin_23_sc',
    cropIds: ['mango'],
    targetPests: ['mango_anthracnose', 'mango_powdery_mildew', 'anthracnose', 'powdery_mildew'],
    targetPestLabel: { en: 'Anthracnose, Powdery mildew', kn: 'ಆಂಥ್ರಾಕ್ನೋಸ್, ಬೂದಿ ರೋಗ' },
    productName: 'Azoxystrobin 23% SC',
    activeIngredientName: 'Azoxystrobin',
    concentration: '23%',
    formulationCode: 'SC',
    formulationType: 'SC (Suspension Concentrate)',
    directionsEn: '0.025% a.i. (0.1% formulation; 100 ml/100 L water depending upon size of tree).',
    directionsKn: '0.025% ಸಕ್ರಿಯ ಘಟಕ (100 ಲೀಟರ್ ನೀರಿಗೆ 100 ಮಿ.ಲೀ, ಮರದ ಗಾತ್ರಕ್ಕೆ ಅನುಗುಣವಾಗಿ).',
    precautionsEn: null,
    phiDays: 5,
    sourceDocument: 'PPQS MUP Fungicides (30.09.2026)',
    sourceSection: 'Page 2 — Azoxystrobin 23% SC, Mango (Anthracnose, Powdery mildew)',
    sourceUrl: PPQS_FUNGICIDES_PDF
  }),

  // --- Tebuconazole 25.9% EC (mup_fungicides.pdf, p.37) ---
  makeStandingRecord({
    id: 'ppqs_groundnut_tikka_tebuconazole_25_9_ec',
    cropIds: ['groundnut'],
    targetPests: ['groundnut_tikka_leaf_spot', 'tikka_leaf_spot', 'leaf_spot'],
    targetPestLabel: { en: 'Tikka & rust', kn: 'ಟಿಕ್ಕಾ ಎಲೆ ಚುಕ್ಕೆ ಮತ್ತು ತುಕ್ಕು ರೋಗ' },
    productName: 'Tebuconazole 25.9% EC',
    activeIngredientName: 'Tebuconazole',
    concentration: '25.9%',
    formulationCode: 'EC',
    formulationType: 'EC (Emulsifiable Concentrate)',
    directionsEn: '0.125–0.1875 kg a.i./ha (0.500–0.750 L/ha formulation) in 500 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 0.500–0.750 ಲೀಟರ್ ಸೂತ್ರೀಕರಣವನ್ನು 500 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 49,
    sourceDocument: 'PPQS MUP Fungicides (30.09.2026)',
    sourceSection: 'Page 37 — Tebuconazole 25.9% EC, Groundnut (Tikka & rust)',
    sourceUrl: PPQS_FUNGICIDES_PDF
  }),
  makeStandingRecord({
    id: 'ppqs_onion_purple_blotch_tebuconazole_25_9_ec',
    cropIds: ['onion'],
    targetPests: ['onion_purple_blotch', 'purple_blotch'],
    targetPestLabel: { en: 'Purple blotch', kn: 'ನೇರಳೆ ಮಚ್ಚೆ ರೋಗ' },
    productName: 'Tebuconazole 25.9% EC',
    activeIngredientName: 'Tebuconazole',
    concentration: '25.9%',
    formulationCode: 'EC',
    formulationType: 'EC (Emulsifiable Concentrate)',
    directionsEn: '0.1563–0.1875 kg a.i./ha (0.625–0.750 L/ha formulation) in 500 L/ha water.',
    directionsKn: 'ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 0.625–0.750 ಲೀಟರ್ ಸೂತ್ರೀಕರಣವನ್ನು 500 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    precautionsEn: null,
    phiDays: 21,
    sourceDocument: 'PPQS MUP Fungicides (30.09.2026)',
    sourceSection: 'Page 37 — Tebuconazole 25.9% EC, Onion (Purple blotch)',
    sourceUrl: PPQS_FUNGICIDES_PDF
  }),

  // ============================================================================
  // 2. PRE-SOWING SEED TREATMENT LABELS — AUDITED AGAINST PPQS PDFs (30.09.2026)
  // ============================================================================
  {
    id: 'ppqs_seed_rice_carbendazim_50_wp',
    intendedUse: 'pre_sowing_seed',
    cropIds: ['rice'],
    targetPests: ['seed_borne_mold', 'sheath_blight', 'suspected_mold'],
    targetPestLabel: { en: 'Sheath blight (Seed treatment)', kn: 'ಶೀತ್ ಬ್ಲೈಟ್ (ಬೀಜೋಪಚಾರ)' },
    productName: 'Carbendazim 50% WP (Wettable Powder)',
    activeIngredientName: 'Carbendazim',
    concentration: '50%',
    formulationCode: 'WP',
    formulationType: 'WP (Wettable Powder — Wet Slurry Seed Treatment)',
    labelDirections: {
      en: '1 g a.i./kg seed (2 g/kg seed formulation) in 1 L water per 10 kg seed (wet slurry treatment).',
      kn: 'ಪ್ರತಿ ಕೆ.ಜಿ ಬೀಜಕ್ಕೆ 2 ಗ್ರಾಂ ಪುಡಿಯನ್ನು (10 ಕೆ.ಜಿ ಬೀಜಕ್ಕೆ 1 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ದ್ರಾವಣ ಮಾಡಿ) ಲೇಪಿಸಿ.'
    },
    precautions: NOT_STATED,
    waitingPeriod: {
      en: 'Pre-sowing wet slurry seed treatment only.',
      kn: 'ಬಿತ್ತನೆ ಪೂರ್ವ ದ್ರಾವಣ ಬೀಜೋಪಚಾರ ಮಾತ್ರ.'
    },
    requiresLicensedFumigation: false,
    verificationStatus: 'verified',
    sourceAuthority: 'PPQS / CIBRC (Directorate of Plant Protection, Quarantine & Storage)',
    sourceDocument: 'PPQS MUP Fungicides (30.09.2026)',
    sourceSection: 'Page 5 — Carbendazim 50% WP, Paddy (Rice) Sheath blight (wet slurry seed treatment)',
    sourceUrl: PPQS_FUNGICIDES_PDF,
    reviewDate: REVIEW_DATE
  },
  {
    id: 'ppqs_seed_soybean_carboxin_thiram_ws',
    intendedUse: 'pre_sowing_seed',
    cropIds: ['soybean', 'wheat'],
    targetPests: ['seed_borne_mold', 'collar_rot', 'loose_smut', 'suspected_mold'],
    targetPestLabel: { en: 'Collar rot / Loose smut / Seed-borne diseases', kn: 'ಬುಡ ಕೊಳೆ / ಸಡಿಲ ಕಾಡಿಗೆ / ಬೀಜ-ಜನ್ಯ ರೋಗಗಳು' },
    productName: 'Carboxin 37.5% + Thiram 37.5% WS (Wettable Powder)',
    activeIngredientName: 'Carboxin + Thiram',
    concentration: '37.5%+37.5%',
    formulationCode: 'WS',
    formulationType: 'WS (Wettable Powder for Slurry Seed Treatment)',
    labelDirections: {
      en: '2.25 g a.i./kg seed (3.0 g/kg seed formulation) in 10 ml/kg water to make slurry.',
      kn: 'ಪ್ರತಿ ಕೆ.ಜಿ ಬೀಜಕ್ಕೆ 3.0 ಗ್ರಾಂ ಪುಡಿಯನ್ನು 10 ಮಿ.ಲೀ ನೀರಿನಲ್ಲಿ ಕಲಸಿ ಬೀಜೋಪಚಾರ ಮಾಡಿ.'
    },
    precautions: NOT_STATED,
    waitingPeriod: {
      en: 'Being seed treatment waiting not required.',
      kn: 'ಬೀಜೋಪಚಾರವಾಗಿರುವುದರಿಂದ ಕಾಯುವ ಅವಧಿ ಅಗತ್ಯವಿಲ್ಲ.'
    },
    requiresLicensedFumigation: false,
    verificationStatus: 'verified',
    sourceAuthority: 'PPQS / CIBRC (Directorate of Plant Protection, Quarantine & Storage)',
    sourceDocument: 'PPQS MUP Fungicides (30.09.2026)',
    sourceSection: 'Page 57 — Carboxin 37.5% + Thiram 37.5% WS, Wheat & Soybean (Seed treatment)',
    sourceUrl: PPQS_FUNGICIDES_PDF,
    reviewDate: REVIEW_DATE
  },
  {
    id: 'ppqs_seed_groundnut_trichoderma_wp',
    intendedUse: 'pre_sowing_seed',
    cropIds: ['groundnut', 'wheat', 'chilli'],
    targetPests: ['seed_borne_mold', 'seedling_wilt', 'root_wilt', 'loose_smut', 'suspected_mold'],
    targetPestLabel: { en: 'Seedling wilt / Root wilt / Loose smut', kn: 'ಸಸಿ ಸೊರಗು / ಬೇರು ಸೊರಗು / ಸಡಿಲ ಕಾಡಿಗೆ' },
    productName: 'Trichoderma viride 1.50% WP (Wettable Powder)',
    activeIngredientName: 'Trichoderma viride',
    concentration: '1.50%',
    formulationCode: 'WP',
    formulationType: 'WP (Wettable Powder — Bio-fungicide)',
    labelDirections: {
      en: 'Groundnut & Wheat: 4 g/kg seeds; Chilli: 5.0 g/kg seed. Mix required quantity with seeds for uniform coating, shade dry and sow.',
      kn: 'ಕಡಲೆಕಾಯಿ ಮತ್ತು ಗೋಧಿ: ಪ್ರತಿ ಕೆ.ಜಿ ಬೀಜಕ್ಕೆ 4 ಗ್ರಾಂ; ಮೆಣಸಿನಕಾಯಿ: 5.0 ಗ್ರಾಂ. ಬೀಜಗಳಿಗೆ ಸಮನಾಗಿ ಲೇಪಿಸಿ ನೆರಳಿನಲ್ಲಿ ಒಣಗಿಸಿ ಬಿತ್ತನೆ ಮಾಡಿ.'
    },
    precautions: NOT_STATED,
    waitingPeriod: {
      en: 'Not stated on this label (Bio-agent seed treatment).',
      kn: 'ಈ ಲೇಬಲ್‌ನಲ್ಲಿ ನಮೂದಿಸಲಾಗಿಲ್ಲ (ಜೈವಿಕ ಬೀಜೋಪಚಾರ).'
    },
    requiresLicensedFumigation: false,
    verificationStatus: 'verified',
    sourceAuthority: 'PPQS / CIBRC (Directorate of Plant Protection, Quarantine & Storage)',
    sourceDocument: 'PPQS Bio-Fungicides MUP (30.09.2026)',
    sourceSection: 'Page 11 — Trichoderma viride 1.50% WP (MTCC 5170), Groundnut / Wheat / Chilli',
    sourceUrl: PPQS_BIO_FUNGICIDES_PDF,
    reviewDate: REVIEW_DATE
  },

  // ============================================================================
  // 3. STORED GRAIN / STORED SEED LABELS (PPQS / CIBRC)
  // ============================================================================
  {
    id: 'cibrc_stored_grain_aluminium_phosphide_tablet',
    intendedUse: 'stored_grain',
    cropIds: ['rice', 'wheat', 'maize', 'bengal_gram', 'red_gram', 'green_gram', 'black_gram'],
    targetPests: ['stored_grain_insects', 'weevil', 'bruchid', 'grain_borer', 'insect_damage'],
    targetPestLabel: { en: 'Stored Grain Insect Pests (Weevil / Bruchid / Borer)', kn: 'ಶೇಖರಣಾ ಧಾನ್ಯದ ಕೀಟಗಳು (ಸೊಂಡಿಲು ಹುಳು / ಬ್ರೂಕಿಡ್)' },
    productName: 'Aluminium Phosphide 56% Tablet',
    activeIngredientName: 'Aluminium Phosphide',
    concentration: '56%',
    formulationCode: 'Tablet',
    formulationType: 'Tablet (Restricted Fumigant)',
    labelDirections: {
      en: 'RESTRICTED FUMIGANT — LICENSED PROFESSIONAL ONLY. Do-it-yourself tablet quantities and placement instructions are intentionally withheld for safety.',
      kn: 'ನಿರ್ಬಂಧಿತ ಧೂಮೀಕರಣ (Fumigant) — ಪರವಾನಗಿ ಪಡೆದ ತಜ್ಞರಿಂದ ಮಾತ್ರ. ಸುರಕ್ಷತೆಗಾಗಿ ಸ್ವಂತವಾಗಿ ಮಾತ್ರೆ ಪ್ರಮಾಣ ಅಥವಾ ಇಡುವ ವಿಧಾನವನ್ನು ಇಲ್ಲಿ ನೀಡಲಾಗುವುದಿಲ್ಲ.'
    },
    precautions: {
      en: 'EXTREME TOXICITY HAZARD: Phosphine gas is lethal if inhaled. Never use inside or adjacent to human dwellings or livestock sheds.',
      kn: 'ಅತ್ಯಂತ ವಿಷಕಾರಿ ಅಪಾಯ: ಫಾಸ್ಫೀನ್ ಅನಿಲವು ಪ್ರಾಣಾಪಾಯಕರ. ಮನೆಗಳು ಅಥವಾ ಕೊಟ್ಟಿಗೆಗಳ ಹತ್ತಿರ ಎಂದಿಗೂ ಬಳಸಬೇಡಿ.'
    },
    waitingPeriod: {
      en: 'Mandatory certified aeration and residue clearance period as certified by the licensed fumigation operator.',
      kn: 'ಪರವಾನಗಿ ಪಡೆದ ತಜ್ಞರು ಪ್ರಮಾಣೀಕರಿಸಿದ ಗಾಳಿಯಾಡಿಸುವಿಕೆ ಮತ್ತು ಸುರಕ್ಷತಾ ಅವಧಿ.'
    },
    requiresLicensedFumigation: true,
    verificationStatus: 'verified',
    sourceAuthority: 'PPQS / CIBRC (Directorate of Plant Protection, Quarantine & Storage)',
    sourceDocument: 'CIBRC Restricted Use Pesticides & NSPM-22 Aluminium Phosphide Guidelines',
    sourceSection: 'CIBRC Restricted Fumigants — Licensed Operator Only',
    sourceUrl: PPQS_REGISTERED_URL,
    reviewDate: REVIEW_DATE
  }
];

const ICAR_GUIDANCE_REFERENCES = {
  standing_crop: [
    {
      institution: 'ICAR — National Centre for Integrated Pest Management (NCIPM)',
      documentTitle: 'Integrated Pest Management (IPM) Package of Practices for Indian Crops',
      sourceUrl: 'https://ncipm.icar.gov.in',
      reviewDate: REVIEW_DATE
    },
    {
      institution: 'University of Agricultural Sciences (UAS), Bangalore',
      documentTitle: 'Package of Practices for Field & Horticultural Crops',
      sourceUrl: 'https://uasbangalore.edu.in',
      reviewDate: REVIEW_DATE
    }
  ],
  pre_sowing_seed: [
    {
      institution: 'ICAR — Indian Institute of Seed Science (IISS)',
      documentTitle: 'Seed Health, Quality Testing & Safe Pre-Sowing Seed Treatment Guidelines',
      sourceUrl: 'https://seedres.icar.gov.in',
      reviewDate: REVIEW_DATE
    },
    {
      institution: 'University of Agricultural Sciences (UAS), Dharwad',
      documentTitle: 'Seed Production & Seed Treatment Advisory',
      sourceUrl: 'https://uasd.edu',
      reviewDate: REVIEW_DATE
    }
  ],
  stored_grain: [
    {
      institution: 'ICAR — Central Institute of Post-Harvest Engineering & Technology (CIPHET)',
      documentTitle: 'Safe Grain Storage, Moisture Management & Post-Harvest Pest Prevention',
      sourceUrl: 'https://ciphet.icar.gov.in',
      reviewDate: REVIEW_DATE
    },
    {
      institution: 'National Institute of Plant Health Management (NIPHM)',
      documentTitle: 'Safe Storage & Accredited Fumigation Standards',
      sourceUrl: 'https://niphm.gov.in',
      reviewDate: REVIEW_DATE
    }
  ]
};

/**
 * Strictly match ONLY PDF-audited verified PPQS/CIBRC labels for exact
 * intendedUse + cropId + targetPest (+ optional packDetails).
 */
function findVerifiedLabels({ intendedUse, cropId, pestKeys = [], packDetails = null }) {
  if (!intendedUse || !['standing_crop', 'pre_sowing_seed', 'stored_grain'].includes(intendedUse)) {
    return [];
  }
  if (!cropId || cropId === 'not_sure') {
    return [];
  }
  const normalizedCrop = String(cropId).trim().toLowerCase();
  const normalizedPests = pestKeys
    .filter(Boolean)
    .map((p) => String(p).trim().toLowerCase());

  if (normalizedPests.length === 0) {
    return [];
  }

  const matched = VERIFIED_LABELS.filter((entry) => {
    if (entry.verificationStatus !== 'verified') return false;
    if (entry.intendedUse !== intendedUse) return false;
    if (!entry.cropIds.includes(normalizedCrop)) return false;
    return entry.targetPests.some((tp) => {
      const ntp = String(tp).trim().toLowerCase();
      return normalizedPests.some((pk) => pk === ntp || pk.includes(ntp) || ntp.includes(pk));
    });
  }).map((entry) => {
    if (entry.requiresLicensedFumigation) {
      return {
        ...entry,
        diyWithheld: true,
        licensedProfessionalReferral: {
          en: 'Licensed Pest Control / Fumigation Operator Referral Required: Contact your nearest State Warehousing Corporation, FCI/CWC accredited fumigator, or Krishi Vigyan Kendra (KVK) for certified professional treatment. Do NOT attempt DIY tablet dosing or placement.',
          kn: 'ಪರವಾನಗಿ ಪಡೆದ ಧೂಮೀಕರಣ ತಜ್ಞರ ಸೇವೆ ಕಡ್ಡಾಯ: ದೃಢೀಕೃತ ಚಿಕಿತ್ಸೆಗಾಗಿ ಹತ್ತಿರದ ರಾಜ್ಯ ಉಗ್ರಾಣ ನಿಗಮ, ಪರವಾನಗಿ ಪಡೆದ ಕೀಟ ನಿಯಂತ್ರಣ ಸಂಸ್ಥೆ ಅಥವಾ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರ (KVK) ಅನ್ನು ಸಂಪರ್ಕಿಸಿ. ಸ್ವಂತವಾಗಿ ಮಾತ್ರೆ ಪ್ರಮಾಣ ಅಥವಾ ಇಡುವ ಪ್ರಯತ್ನ ಮಾಡಬೇಡಿ.'
        }
      };
    }
    return { ...entry, diyWithheld: false };
  });

  if (packDetails && (packDetails.activeIngredient || packDetails.concentration || packDetails.formulation)) {
    const qIng = String(packDetails.activeIngredient || '').trim().toLowerCase();
    const qConc = String(packDetails.concentration || '').trim().toLowerCase().replace(/\s+/g, '');
    const qForm = String(packDetails.formulation || '').trim().toLowerCase();

    return matched.filter((m) => {
      if (qIng) {
        const mIng = String(m.activeIngredientName || '').toLowerCase();
        const mFull = String(m.productName || '').toLowerCase();
        if (mIng !== qIng && !mFull.startsWith(qIng)) return false;
      }
      if (qConc) {
        const mConc = String(m.concentration || '').toLowerCase().replace(/\s+/g, '');
        if (mConc !== qConc) return false;
      }
      if (qForm) {
        const mForm = String(m.formulationCode || '').toLowerCase();
        if (mForm !== qForm) return false;
      }
      return true;
    });
  }

  return matched;
}

module.exports = {
  REVIEW_DATE,
  VERIFIED_LABELS,
  ICAR_GUIDANCE_REFERENCES,
  findVerifiedLabels
};
