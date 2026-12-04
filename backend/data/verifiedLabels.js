/**
 * AgroGuide Verified Official Indian Pesticide Label & ICAR Educational Reference Catalog
 *
 * Strict Verification Policy:
 *  - Every chemical/biopesticide label entry MUST specify exact `intendedUse`:
 *      'standing_crop' | 'pre_sowing_seed' | 'stored_grain'
 *  - Standing-crop spray labels are NEVER reused for seed treatment or stored grain.
 *  - Pre-sowing seed treatments are kept strictly separate from stored-grain pest control.
 *  - Stored-grain fumigation tablets (e.g. Aluminium Phosphide 56% Tablet) are marked
 *    `requiresLicensedFumigation: true` and MUST NOT include DIY quantities or placement instructions.
 *  - Unsupported or unverified records have `verificationStatus: 'unverified'` and are never
 *    returned as verified label matches.
 */

const REVIEW_DATE = '2026-12-04';

const PPQS_SOURCE_URL = 'https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides';
const PPQS_REGISTERED_URL = 'https://ppqs.gov.in/divisions/cib-rc/registered-products';

const VERIFIED_LABELS = [
  // ============================================================================
  // 1. STANDING CROP LABELS (PPQS / CIBRC)
  // ============================================================================
  {
    id: 'cibrc_rice_stem_borer_chlorantraniliprole',
    intendedUse: 'standing_crop',
    cropIds: ['rice'],
    targetPests: ['stem_borer', 'yellow_stem_borer', 'dead_heart'],
    targetPestLabel: { en: 'Yellow Stem Borer', kn: 'ಹಳದಿ ಕಾಂಡ ಕೊರಕ' },
    productName: 'Chlorantraniliprole 18.5% SC',
    formulationType: 'SC (Suspension Concentrate)',
    labelDirections: {
      en: 'Apply 150 ml/ha (60 ml/acre) in 500 L water as foliar spray only after crossing the economic threshold level (10% dead hearts or 1 egg mass/m²).',
      kn: 'ಆರ್ಥಿಕ ಹಾನಿ ಮಿತಿ (ಶೇ.10 ಡೆಡ್ ಹಾರ್ಟ್) ದಾಟಿದ ನಂತರ ಮಾತ್ರ ಎಕರೆಗೆ 60 ಮಿ.ಲೀ ಅನ್ನು 200 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.'
    },
    precautions: {
      en: 'Wear protective gloves, mask, and full-sleeve clothing. Do not spray against wind or near fish ponds/canals. Do not exceed label dose or mix unverified products.',
      kn: 'ಕೈಗವಸು, ಮಾಸ್ಕ್ ಮತ್ತು ಪೂರ್ಣ ತೋಳಿನ ಬಟ್ಟೆ ಧರಿಸಿ. ಗಾಳಿಗೆ ವಿರುದ್ಧವಾಗಿ ಅಥವಾ ಮೀನು ಕೊಳಗಳ ಹತ್ತಿರ ಸಿಂಪಡಿಸಬೇಡಿ.'
    },
    waitingPeriod: {
      en: '47 days Pre-Harvest Interval (PHI) for paddy.',
      kn: 'ಭತ್ತಕ್ಕೆ ಕೊಯ್ಲಿನ ಮುನ್ನ 47 ದಿನಗಳ ಕಾಯುವ ಅವಧಿ (PHI).'
    },
    requiresLicensedFumigation: false,
    verificationStatus: 'verified',
    sourceAuthority: 'PPQS / CIBRC (Directorate of Plant Protection, Quarantine & Storage)',
    sourceDocument: 'CIBRC Major Uses of Pesticides (Insecticides) — Rice',
    sourceUrl: PPQS_SOURCE_URL,
    reviewDate: REVIEW_DATE
  },
  {
    id: 'cibrc_rice_bph_pymetrozine',
    intendedUse: 'standing_crop',
    cropIds: ['rice'],
    targetPests: ['brown_plant_hopper', 'bph'],
    targetPestLabel: { en: 'Brown Plant Hopper (BPH)', kn: 'ಕಂದು ಜಿಗಿಹುಳು (BPH)' },
    productName: 'Pymetrozine 50% WG',
    formulationType: 'WG (Water Dispersible Granules)',
    labelDirections: {
      en: 'Apply 300 g/ha (120 g/acre) in 500 L water when hopper population exceeds 10–15 per hill. Direct spray toward the plant base.',
      kn: 'ಪ್ರತಿ ಬುಡಕ್ಕೆ 10–15 ಜಿಗಿಹುಳುಗಳು ಕಂಡುಬಂದಾಗ ಎಕರೆಗೆ 120 ಗ್ರಾಂ ಅನ್ನು 200 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಗಿಡದ ಬುಡಕ್ಕೆ ಸಿಂಪಡಿಸಿ.'
    },
    precautions: {
      en: 'Avoid synthetic pyrethroids which trigger BPH resurgence. Drain excess standing water before spraying.',
      kn: 'ಬಿಪಿಎಚ್ ಹೆಚ್ಚಳ ತಡೆಯಲು ಸಂಶ್ಲೇಷಿತ ಪೈರೆಥ್ರಾಯ್ಡ್‌ಗಳನ್ನು ಬಳಸಬೇಡಿ. ಸಿಂಪಡಣೆಗೆ ಮೊದಲು ಹೆಚ್ಚುವರಿ ನೀರು ಬಸಿದುಹಾಕಿ.'
    },
    waitingPeriod: {
      en: '19 days Pre-Harvest Interval (PHI) for paddy.',
      kn: 'ಭತ್ತಕ್ಕೆ ಕೊಯ್ಲಿನ ಮುನ್ನ 19 ದಿನಗಳ ಕಾಯುವ ಅವಧಿ (PHI).'
    },
    requiresLicensedFumigation: false,
    verificationStatus: 'verified',
    sourceAuthority: 'PPQS / CIBRC (Directorate of Plant Protection, Quarantine & Storage)',
    sourceDocument: 'CIBRC Major Uses of Pesticides (Insecticides) — Rice',
    sourceUrl: PPQS_SOURCE_URL,
    reviewDate: REVIEW_DATE
  },
  {
    id: 'cibrc_cotton_pink_bollworm_emamectin',
    intendedUse: 'standing_crop',
    cropIds: ['cotton'],
    targetPests: ['pink_bollworm', 'bollworm'],
    targetPestLabel: { en: 'Pink Bollworm / Bollworm', kn: 'ಗುಲಾಬಿ ಕಾಯಿಕೊರಕ' },
    productName: 'Emamectin Benzoate 5% SG',
    formulationType: 'SG (Soluble Granules)',
    labelDirections: {
      en: 'Apply 190–220 g/ha (approx. 80–90 g/acre) in 500 L water when pheromone trap catches or rosette flower/boll damage cross ETL (10% damaged bolls).',
      kn: 'ಹಾನಿ ಶೇ.10 ದಾಟಿದಾಗ ಎಕರೆಗೆ 80–90 ಗ್ರಾಂ ಅನ್ನು 200 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.'
    },
    precautions: {
      en: 'Toxic to honeybees and aquatic organisms. Spray during late afternoon when bee foraging is low. Wear full PPE.',
      kn: 'ಜೇನುಹುಳು ಮತ್ತು ಜಲಚರಗಳಿಗೆ ಹಾನಿಕಾರಕ. ಜೇನು ಚಟುವಟಿಕೆ ಕಡಿಮೆಯಿರುವ ಸಂಜೆ ವೇಳೆ ಮಾತ್ರ ಸಿಂಪಡಿಸಿ.'
    },
    waitingPeriod: {
      en: '10 days Pre-Harvest Interval (PHI) for cotton.',
      kn: 'ಹತ್ತಿಗೆ ಕೊಯ್ಲಿನ ಮುನ್ನ 10 ದಿನಗಳ ಕಾಯುವ ಅವಧಿ (PHI).'
    },
    requiresLicensedFumigation: false,
    verificationStatus: 'verified',
    sourceAuthority: 'PPQS / CIBRC (Directorate of Plant Protection, Quarantine & Storage)',
    sourceDocument: 'CIBRC Major Uses of Pesticides (Insecticides) — Cotton',
    sourceUrl: PPQS_SOURCE_URL,
    reviewDate: REVIEW_DATE
  },
  {
    id: 'cibrc_tomato_fruit_borer_chlorantraniliprole',
    intendedUse: 'standing_crop',
    cropIds: ['tomato'],
    targetPests: ['fruit_borer', 'tomato_fruit_borer', 'helicoverpa'],
    targetPestLabel: { en: 'Tomato Fruit Borer', kn: 'ಟೊಮೇಟೊ ಕಾಯಿಕೊರಕ' },
    productName: 'Chlorantraniliprole 18.5% SC',
    formulationType: 'SC (Suspension Concentrate)',
    labelDirections: {
      en: 'Apply 150 ml/ha (60 ml/acre) in 500 L water as foliar spray upon observing early larval feeding above threshold.',
      kn: 'ಪ್ರಾರಂಭಿಕ ಹಂತದ ಹುಳು ಬಾಧೆ ಮಿತಿ ಮೀರಿದಾಗ ಎಕರೆಗೆ 60 ಮಿ.ಲೀ ಅನ್ನು 200 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.'
    },
    precautions: {
      en: 'Wear gloves and mask. Observe strict waiting period before picking ripe fruits.',
      kn: 'ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಹಣ್ಣು ಕೊಯ್ಲು ಮಾಡುವ ಮುನ್ನ ಕಾಯುವ ಅವಧಿಯನ್ನು ಕಡ್ಡಾಯವಾಗಿ ಪಾಲಿಸಿ.'
    },
    waitingPeriod: {
      en: '3 days Pre-Harvest Interval (PHI) for tomato.',
      kn: 'ಟೊಮೇಟೊಗೆ ಕೊಯ್ಲಿನ ಮುನ್ನ 3 ದಿನಗಳ ಕಾಯುವ ಅವಧಿ (PHI).'
    },
    requiresLicensedFumigation: false,
    verificationStatus: 'verified',
    sourceAuthority: 'PPQS / CIBRC (Directorate of Plant Protection, Quarantine & Storage)',
    sourceDocument: 'CIBRC Major Uses of Pesticides (Insecticides) — Tomato',
    sourceUrl: PPQS_SOURCE_URL,
    reviewDate: REVIEW_DATE
  },
  {
    id: 'cibrc_tomato_early_blight_azoxystrobin',
    intendedUse: 'standing_crop',
    cropIds: ['tomato'],
    targetPests: ['early_blight', 'alternaria_blight'],
    targetPestLabel: { en: 'Early Blight', kn: 'ಆರಂಭಿಕ ಅಂಗಮಾರಿ ರೋಗ' },
    productName: 'Azoxystrobin 23% SC',
    formulationType: 'SC (Suspension Concentrate)',
    labelDirections: {
      en: 'Apply 500 ml/ha (200 ml/acre) in 500 L water at initial appearance of concentric leaf spots.',
      kn: 'ಎಲೆಗಳ ಮೇಲೆ ಆರಂಭಿಕ ಕಂದು ವೃತ್ತಾಕಾರದ ಮಚ್ಚೆಗಳು ಕಂಡುಬಂದಾಗ ಎಕರೆಗೆ 200 ಮಿ.ಲೀ ಅನ್ನು 200 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.'
    },
    precautions: {
      en: 'Avoid repeated sequential sprays of the same FRAC group to prevent resistance. Wear PPE.',
      kn: 'ರೋಗ ನಿರೋಧಕ ಶಕ್ತಿ ಬೆಳೆಯುವುದನ್ನು ತಡೆಯಲು ಒಂದೇ ಗುಂಪಿನ ಶಿಲೀಂಧ್ರನಾಶಕವನ್ನು ಪದೇ ಪದೇ ಬಳಸಬೇಡಿ.'
    },
    waitingPeriod: {
      en: '3 days Pre-Harvest Interval (PHI) for tomato.',
      kn: 'ಟೊಮೇಟೊಗೆ ಕೊಯ್ಲಿನ ಮುನ್ನ 3 ದಿನಗಳ ಕಾಯುವ ಅವಧಿ (PHI).'
    },
    requiresLicensedFumigation: false,
    verificationStatus: 'verified',
    sourceAuthority: 'PPQS / CIBRC (Directorate of Plant Protection, Quarantine & Storage)',
    sourceDocument: 'CIBRC Major Uses of Pesticides (Fungicides) — Tomato',
    sourceUrl: PPQS_SOURCE_URL,
    reviewDate: REVIEW_DATE
  },
  {
    id: 'cibrc_maize_faw_spinetoram',
    intendedUse: 'standing_crop',
    cropIds: ['maize'],
    targetPests: ['fall_armyworm', 'armyworm'],
    targetPestLabel: { en: 'Fall Armyworm', kn: 'ಸೈನಿಕ ಹುಳು (Fall Armyworm)' },
    productName: 'Spinetoram 11.7% SC',
    formulationType: 'SC (Suspension Concentrate)',
    labelDirections: {
      en: 'Apply 250 ml/ha (100 ml/acre) in 500 L water directed into the central whorl when whorl damage exceeds 10%.',
      kn: 'ಸುಳಿ ಹಾನಿ ಶೇ.10 ದಾಟಿದಾಗ ಎಕರೆಗೆ 100 ಮಿ.ಲೀ ಅನ್ನು 200 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸುಳಿಯ ಒಳಗೆ ಸಿಂಪಡಿಸಿ.'
    },
    precautions: {
      en: 'Toxic to bees exposed to direct treatment. Spray early morning or late evening; use protective equipment.',
      kn: 'ನೇರ ಸಂಪರ್ಕದಿಂದ ಜೇನುಹುಳುಗಳಿಗೆ ಹಾನಿಕಾರಕ. ಬೆಳಿಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ವೇಳೆ ಸುರಕ್ಷಾ ಕವಚದೊಂದಿಗೆ ಸಿಂಪಡಿಸಿ.'
    },
    waitingPeriod: {
      en: '30 days Pre-Harvest Interval (PHI) for maize.',
      kn: 'ಮೆಕ್ಕೆಜೋಳಕ್ಕೆ ಕೊಯ್ಲಿನ ಮುನ್ನ 30 ದಿನಗಳ ಕಾಯುವ ಅವಧಿ (PHI).'
    },
    requiresLicensedFumigation: false,
    verificationStatus: 'verified',
    sourceAuthority: 'PPQS / CIBRC (Directorate of Plant Protection, Quarantine & Storage)',
    sourceDocument: 'CIBRC Major Uses of Pesticides (Insecticides) — Maize',
    sourceUrl: PPQS_SOURCE_URL,
    reviewDate: REVIEW_DATE
  },
  {
    id: 'cibrc_chilli_thrips_fipronil',
    intendedUse: 'standing_crop',
    cropIds: ['chilli'],
    targetPests: ['thrips', 'chilli_thrips'],
    targetPestLabel: { en: 'Thrips', kn: 'ನುಸಿ / ಥ್ರಿಪ್ಸ್' },
    productName: 'Fipronil 5% SC',
    formulationType: 'SC (Suspension Concentrate)',
    labelDirections: {
      en: 'Apply 800–1000 ml/ha (320–400 ml/acre) in 500 L water when upward leaf curling and thrips count exceed threshold.',
      kn: 'ಎಲೆಗಳು ಮೇಲ್ಮುಖವಾಗಿ ಮುದುಡುವ ಲಕ್ಷಣ ಮಿತಿ ಮೀರಿದಾಗ ಎಕರೆಗೆ 320–400 ಮಿ.ಲೀ ಅನ್ನು 200 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.'
    },
    precautions: {
      en: 'Highly toxic to bees and aquatic life. Avoid spraying during peak flowering/bee activity.',
      kn: 'ಜೇನುಹುಳು ಮತ್ತು ಜಲಚರಗಳಿಗೆ ಅತ್ಯಂತ ಹಾನಿಕಾರಕ. ಹೂವಾಡುವ ಸಮಯದಲ್ಲಿ ಜೇನು ಚಟುವಟಿಕೆ ವೇಳೆ ಸಿಂಪಡಿಸಬೇಡಿ.'
    },
    waitingPeriod: {
      en: '7 days Pre-Harvest Interval (PHI) for chillies.',
      kn: 'ಮೆಣಸಿನಕಾಯಿಗೆ ಕೊಯ್ಲಿನ ಮುನ್ನ 7 ದಿನಗಳ ಕಾಯುವ ಅವಧಿ (PHI).'
    },
    requiresLicensedFumigation: false,
    verificationStatus: 'verified',
    sourceAuthority: 'PPQS / CIBRC (Directorate of Plant Protection, Quarantine & Storage)',
    sourceDocument: 'CIBRC Major Uses of Pesticides (Insecticides) — Chillies',
    sourceUrl: PPQS_SOURCE_URL,
    reviewDate: REVIEW_DATE
  },
  {
    id: 'cibrc_groundnut_tikka_tebuconazole',
    intendedUse: 'standing_crop',
    cropIds: ['groundnut'],
    targetPests: ['tikka_leaf_spot', 'leaf_spot'],
    targetPestLabel: { en: 'Tikka Leaf Spot', kn: 'ಟಿಕ್ಕಾ ಎಲೆ ಚುಕ್ಕೆ ರೋಗ' },
    productName: 'Tebuconazole 25.9% EC',
    formulationType: 'EC (Emulsifiable Concentrate)',
    labelDirections: {
      en: 'Apply 500–750 ml/ha (200–300 ml/acre) in 500 L water at initial appearance of dark leaf spots.',
      kn: 'ಎಲೆಗಳ ಮೇಲೆ ಕಪ್ಪು ಚುಕ್ಕೆಗಳು ಕಾಣಿಸಿಕೊಂಡಾಗ ಎಕರೆಗೆ 200–300 ಮಿ.ಲೀ ಅನ್ನು 200 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.'
    },
    precautions: {
      en: 'Wear chemical-resistant gloves, goggles, and mask. Keep livestock away from treated foliage during waiting period.',
      kn: 'ರಾಸಾಯನಿಕ ನಿರೋಧಕ ಕೈಗವಸು, ಕನ್ನಡಕ ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಕಾಯುವ ಅವಧಿಯಲ್ಲಿ ಜಾನುವಾರುಗಳನ್ನು ದೂರವಿಡಿ.'
    },
    waitingPeriod: {
      en: '49 days Pre-Harvest Interval (PHI) for groundnut.',
      kn: 'ಕಡಲೆಕಾಯಿಗೆ ಕೊಯ್ಲಿನ ಮುನ್ನ 49 ದಿನಗಳ ಕಾಯುವ ಅವಧಿ (PHI).'
    },
    requiresLicensedFumigation: false,
    verificationStatus: 'verified',
    sourceAuthority: 'PPQS / CIBRC (Directorate of Plant Protection, Quarantine & Storage)',
    sourceDocument: 'CIBRC Major Uses of Pesticides (Fungicides) — Groundnut',
    sourceUrl: PPQS_SOURCE_URL,
    reviewDate: REVIEW_DATE
  },

  // ============================================================================
  // 2. PRE-SOWING SEED TREATMENT LABELS (PPQS / CIBRC) — NEVER FOR STANDING CROP
  // ============================================================================
  {
    id: 'cibrc_seed_rice_carbendazim_wp',
    intendedUse: 'pre_sowing_seed',
    cropIds: ['rice'],
    targetPests: ['seed_borne_mold', 'blast', 'foot_rot', 'suspected_mold'],
    targetPestLabel: { en: 'Seed-borne Blast / Foot Rot Fungi', kn: 'ಬೀಜ-ಜನ್ಯ ಬೆಂಕಿ ರೋಗ / ಕಾಂಡ ಕೊಳೆ ಶಿಲೀಂಧ್ರ' },
    productName: 'Carbendazim 50% WP (Wettable Powder)',
    formulationType: 'WP (Wettable Powder — Seed Dressing)',
    labelDirections: {
      en: 'Pre-sowing seed treatment ONLY: Treat 2 g powder per kg of paddy seed (dry or slurry seed dressing) before sowing in nursery.',
      kn: 'ಬಿತ್ತನೆಗೆ ಮುನ್ನ ಬೀಜೋಪಚಾರಕ್ಕೆ ಮಾತ್ರ: ಪ್ರತಿ ಕೆ.ಜಿ ಭತ್ತದ ಬೀಜಕ್ಕೆ 2 ಗ್ರಾಂ ಪುಡಿಯನ್ನು (ಒಣ ಅಥವಾ ದ್ರಾವಣ ಲೇಪನ) ಲೇಪಿಸಿ ಬಿತ್ತನೆ ಮಾಡಿ.'
    },
    precautions: {
      en: 'Treated seed is strictly for sowing ONLY — NEVER use for food, feed, or oil extraction. Wear gloves and dust mask while treating.',
      kn: 'ಉಪಚರಿಸಿದ ಬೀಜವನ್ನು ಬಿತ್ತನೆಗೆ ಮಾತ್ರ ಬಳಸಿ — ಆಹಾರ ಅಥವಾ ಪಶು ಆಹಾರಕ್ಕೆ ಎಂದಿಗೂ ಬಳಸಬೇಡಿ. ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ.'
    },
    waitingPeriod: {
      en: 'Pre-sowing seed treatment only (not applicable as foliar PHI).',
      kn: 'ಬಿತ್ತನೆ ಪೂರ್ವ ಬೀಜೋಪಚಾರ ಮಾತ್ರ.'
    },
    requiresLicensedFumigation: false,
    verificationStatus: 'verified',
    sourceAuthority: 'PPQS / CIBRC (Directorate of Plant Protection, Quarantine & Storage)',
    sourceDocument: 'CIBRC Major Uses of Pesticides (Fungicides — Seed Treatment) — Paddy',
    sourceUrl: PPQS_SOURCE_URL,
    reviewDate: REVIEW_DATE
  },
  {
    id: 'cibrc_seed_pulses_groundnut_carboxin_thiram_ws',
    intendedUse: 'pre_sowing_seed',
    cropIds: ['bengal_gram', 'groundnut', 'soybean'],
    targetPests: ['seed_borne_mold', 'collar_rot', 'seed_rot', 'wilt', 'suspected_mold'],
    targetPestLabel: { en: 'Seed Rot / Collar Rot / Seed-borne Fungi', kn: 'ಬೀಜ ಕೊಳೆ / ಬುಡ ಕೊಳೆ ಶಿಲೀಂಧ್ರ' },
    productName: 'Carboxin 37.5% + Thiram 37.5% WS (Wettable Powder for Slurry Seed Treatment)',
    formulationType: 'WS (Wettable Powder for Slurry Seed Treatment)',
    labelDirections: {
      en: 'Pre-sowing seed treatment ONLY: Prepare slurry and treat @ 2–3 g powder per kg seed (per exact label crop rate) prior to sowing.',
      kn: 'ಬಿತ್ತನೆಗೆ ಮುನ್ನ ಬೀಜೋಪಚಾರಕ್ಕೆ ಮಾತ್ರ: ಪ್ರತಿ ಕೆ.ಜಿ ಬೀಜಕ್ಕೆ 2–3 ಗ್ರಾಂ ಪುಡಿಯನ್ನು ಸ್ವಲ್ಪ ನೀರಿನಲ್ಲಿ ಕಲಸಿ ಬೀಜಗಳಿಗೆ ಲೇಪಿಸಿ ಬಿತ್ತನೆ ಮಾಡಿ.'
    },
    precautions: {
      en: 'Do NOT use treated seeds for human consumption or animal feed. Avoid inhaling powder dust; wear nitrile gloves and mask.',
      kn: 'ಉಪಚರಿಸಿದ ಬೀಜಗಳನ್ನು ಆಹಾರ ಅಥವಾ ಮೇವಿಗೆ ಬಳಸಬೇಡಿ. ಪುಡಿ ಉಸಿರಾಡುವುದನ್ನು ತಪ್ಪಿಸಲು ಮಾಸ್ಕ್ ಮತ್ತು ಕೈಗವಸು ಧರಿಸಿ.'
    },
    waitingPeriod: {
      en: 'Pre-sowing seed treatment only.',
      kn: 'ಬಿತ್ತನೆ ಪೂರ್ವ ಬೀಜೋಪಚಾರ ಮಾತ್ರ.'
    },
    requiresLicensedFumigation: false,
    verificationStatus: 'verified',
    sourceAuthority: 'PPQS / CIBRC (Directorate of Plant Protection, Quarantine & Storage)',
    sourceDocument: 'CIBRC Major Uses of Pesticides (Fungicides — Seed Treatment)',
    sourceUrl: PPQS_SOURCE_URL,
    reviewDate: REVIEW_DATE
  },
  {
    id: 'cibrc_seed_pulses_trichoderma_wp',
    intendedUse: 'pre_sowing_seed',
    cropIds: ['bengal_gram', 'red_gram', 'green_gram', 'black_gram', 'groundnut'],
    targetPests: ['seed_borne_mold', 'wilt', 'root_rot', 'suspected_mold'],
    targetPestLabel: { en: 'Soil/Seed-borne Wilt & Root Rot', kn: 'ಬೀಜ ಮತ್ತು ಮಣ್ಣು-ಜನ್ಯ ಸೊರಗು ಮತ್ತು ಬೇರು ಕೊಳೆ' },
    productName: 'Trichoderma viride 1.5% WP (Wettable Powder)',
    formulationType: 'WP (Wettable Powder — Bio-fungicide)',
    labelDirections: {
      en: 'Pre-sowing biological seed treatment: Mix 4–5 g powder per kg seed with a little water/jaggery sticker, shade-dry for 30 minutes, and sow.',
      kn: 'ಬಿತ್ತನೆ ಪೂರ್ವ ಜೈವಿಕ ಬೀಜೋಪಚಾರ: ಪ್ರತಿ ಕೆ.ಜಿ ಬೀಜಕ್ಕೆ 4–5 ಗ್ರಾಂ ಪುಡಿಯನ್ನು ಸ್ವಲ್ಪ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಲೇಪಿಸಿ, 30 ನಿಮಿಷ ನೆರಳಿನಲ್ಲಿ ಒಣಗಿಸಿ ಬಿತ್ತನೆ ಮಾಡಿ.'
    },
    precautions: {
      en: 'Do not mix Trichoderma with chemical fungicides simultaneously. Store bio-agent in a cool, dry place away from sunlight.',
      kn: 'ಟ್ರೈಕೋಡರ್ಮಾ ಜೊತೆ ಒಟ್ಟಿಗೆ ರಾಸಾಯನಿಕ ಶಿಲೀಂಧ್ರನಾಶಕಗಳನ್ನು ಬೆರೆಸಬೇಡಿ. ತಂಪಾದ ನೆರಳಿನಲ್ಲಿ ಶೇಖರಿಸಿ.'
    },
    waitingPeriod: {
      en: 'Bio-agent seed treatment — zero chemical residue waiting period.',
      kn: 'ಜೈವಿಕ ಬೀಜೋಪಚಾರ — ರಾಸಾಯನಿಕ ಕಾಯುವ ಅವಧಿ ಇಲ್ಲ.'
    },
    requiresLicensedFumigation: false,
    verificationStatus: 'verified',
    sourceAuthority: 'PPQS / CIBRC (Directorate of Plant Protection, Quarantine & Storage)',
    sourceDocument: 'CIBRC Registered Bio-Pesticides — Trichoderma viride 1.5% WP',
    sourceUrl: PPQS_REGISTERED_URL,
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
    formulationType: 'Tablet (Restricted Fumigant)',
    labelDirections: {
      en: 'RESTRICTED FUMIGANT — LICENSED PROFESSIONAL ONLY. Do-it-yourself tablet quantities and placement instructions are intentionally withheld for safety. Contact a government-licensed pest control / fumigation operator or Warehousing Corporation.',
      kn: 'ನಿರ್ಬಂಧಿತ ಧೂಮೀಕರಣ (Fumigant) — ಪರವಾನಗಿ ಪಡೆದ ತಜ್ಞರಿಂದ ಮಾತ್ರ. ಸುರಕ್ಷತೆಗಾಗಿ ಸ್ವಂತವಾಗಿ ಮಾತ್ರೆ ಪ್ರಮಾಣ ಅಥವಾ ಇಡುವ ವಿಧಾನವನ್ನು ಇಲ್ಲಿ ನೀಡಲಾಗುವುದಿಲ್ಲ. ಪರವಾನಗಿ ಪಡೆದ ಧೂಮೀಕರಣ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.'
    },
    precautions: {
      en: 'EXTREME TOXICITY HAZARD: Phosphine gas is lethal if inhaled. Never use inside or adjacent to human dwellings or livestock sheds. Requires airtight sealing, gas monitoring, and certified aeration by a licensed operator.',
      kn: 'ಅತ್ಯಂತ ವಿಷಕಾರಿ ಅಪಾಯ: ಫಾಸ್ಫೀನ್ ಅನಿಲವು ಉಸಿರಾಡಿದರೆ ಪ್ರಾಣಾಪಾಯಕರ. ಮನೆಗಳು ಅಥವಾ ಕೊಟ್ಟಿಗೆಗಳ ಹತ್ತಿರ ಎಂದಿಗೂ ಬಳಸಬೇಡಿ. ಪರವಾನಗಿ ಪಡೆದ ತಜ್ಞರ ಮೇಲ್ವಿಚಾರಣೆಯಲ್ಲಿ ಮಾತ್ರ ಬಳಸಬೇಕು.'
    },
    waitingPeriod: {
      en: 'Mandatory certified aeration and residue clearance period as certified by the licensed fumigation operator before handling or consumption.',
      kn: 'ಪರವಾನಗಿ ಪಡೆದ ತಜ್ಞರು ಪ್ರಮಾಣೀಕರಿಸಿದ ಗಾಳಿಯಾಡಿಸುವಿಕೆ ಮತ್ತು ಸುರಕ್ಷತಾ ಅವಧಿ ಮುಗಿಯುವವರೆಗೆ ಧಾನ್ಯ ಬಳಸಬೇಡಿ.'
    },
    requiresLicensedFumigation: true,
    verificationStatus: 'verified',
    sourceAuthority: 'PPQS / CIBRC (Directorate of Plant Protection, Quarantine & Storage)',
    sourceDocument: 'CIBRC Restricted Use Pesticides & NSPM-22 Aluminium Phosphide Fumigation Guidelines',
    sourceUrl: PPQS_REGISTERED_URL,
    reviewDate: REVIEW_DATE
  },
  {
    id: 'cibrc_stored_grain_deltamethrin_wp_surface',
    intendedUse: 'stored_grain',
    cropIds: ['rice', 'wheat', 'maize', 'bengal_gram', 'red_gram', 'green_gram', 'black_gram'],
    targetPests: ['stored_grain_insects', 'weevil', 'bruchid', 'grain_borer', 'insect_damage'],
    targetPestLabel: { en: 'Stored Grain Insect Pests (Godown / Bag Surface)', kn: 'ಶೇಖರಣಾ ಗೋದಾಮು / ಚೀಲದ ಮೇಲ್ಮೈ ಕೀಟಗಳು' },
    productName: 'Deltamethrin 2.5% WP (Wettable Powder)',
    formulationType: 'WP (Wettable Powder — Bag & Godown Surface Spray Only)',
    labelDirections: {
      en: 'Prophylactic surface/bag-stack spray ONLY (not for direct mixing into food grain): Apply strictly to empty godown walls, floors, and outer gunny bag surfaces as per CIBRC label.',
      kn: 'ಗೋದಾಮು ಗೋಡೆ ಮತ್ತು ಚೀಲದ ಹೊರಮೈ ಸಿಂಪಡಣೆಗೆ ಮಾತ್ರ (ಆಹಾರ ಧಾನ್ಯಕ್ಕೆ ನೇರವಾಗಿ ಬೆರೆಸಬೇಡಿ): CIBRC ಲೇಬಲ್ ಪ್ರಕಾರ ಖಾಲಿ ಗೋದಾಮು ಮತ್ತು ಚೀಲಗಳ ಹೊರಭಾಗಕ್ಕೆ ಮಾತ್ರ ಸಿಂಪಡಿಸಿ.'
    },
    precautions: {
      en: 'NEVER mix directly with grain meant for human or animal consumption. Allow sprayed surfaces to dry before stacking bags.',
      kn: 'ಆಹಾರ ಅಥವಾ ಮೇವಿನ ಧಾನ್ಯಕ್ಕೆ ನೇರವಾಗಿ ಎಂದಿಗೂ ಬೆರೆಸಬೇಡಿ. ಸಿಂಪಡಿಸಿದ ಮೇಲ್ಮೈ ಒಣಗಿದ ನಂತರವೇ ಚೀಲಗಳನ್ನು ಜೋಡಿಸಿ.'
    },
    waitingPeriod: {
      en: 'Surface treatment only — avoid direct grain contact.',
      kn: 'ಮೇಲ್ಮೈ ಚಿಕಿತ್ಸೆ ಮಾತ್ರ — ಧಾನ್ಯಕ್ಕೆ ನೇರ ಸಂಪರ್ಕ ತಪ್ಪಿಸಿ.'
    },
    requiresLicensedFumigation: false,
    verificationStatus: 'verified',
    sourceAuthority: 'PPQS / CIBRC (Directorate of Plant Protection, Quarantine & Storage)',
    sourceDocument: 'CIBRC Major Uses of Pesticides (Public Health & Storage)',
    sourceUrl: PPQS_SOURCE_URL,
    reviewDate: REVIEW_DATE
  },

  // ============================================================================
  // 4. UNVERIFIED PLACEHOLDER RECORDS (NEVER RETURNED AS VERIFIED)
  // ============================================================================
  {
    id: 'unverified_generic_grain_tablet',
    intendedUse: 'stored_grain',
    cropIds: ['ragi', 'jowar'],
    targetPests: ['stored_grain_insects'],
    targetPestLabel: { en: 'Unverified Storage Tablet', kn: 'ದೃಢೀಕರಿಸದ ಶೇಖರಣಾ ಮಾತ್ರೆ' },
    productName: 'Unverified Storage Tablet',
    formulationType: 'Tablet',
    labelDirections: null,
    precautions: null,
    waitingPeriod: null,
    requiresLicensedFumigation: true,
    verificationStatus: 'unverified',
    sourceAuthority: 'Unverified',
    sourceDocument: 'Unsupported record — left unverified',
    sourceUrl: null,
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
 * Strictly match verified PPQS/CIBRC labels for exact intendedUse + exact cropId + exact targetPest.
 * Never returns unverified records. Never crosses standing_crop <-> pre_sowing_seed <-> stored_grain.
 */
function findVerifiedLabels({ intendedUse, cropId, pestKeys = [] }) {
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

  return VERIFIED_LABELS.filter((entry) => {
    if (entry.verificationStatus !== 'verified') return false;
    if (entry.intendedUse !== intendedUse) return false;
    if (!entry.cropIds.includes(normalizedCrop)) return false;
    return entry.targetPests.some((tp) =>
      normalizedPests.some((pk) => pk === tp || pk.includes(tp) || tp.includes(pk))
    );
  }).map((entry) => {
    // Defense-in-depth: strip any DIY directions if licensed fumigation is required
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
}

module.exports = {
  REVIEW_DATE,
  VERIFIED_LABELS,
  ICAR_GUIDANCE_REFERENCES,
  findVerifiedLabels
};
