/**
 * AgroGuide Verified Fertilizer Knowledge Database
 *
 * Authoritative sources:
 *  - Fertiliser (Inorganic, Organic or Mixed) (Control) Order, 1985 (FCO, Dept. of Fertilizers, Govt. of India)
 *  - ICAR / ICAR-IISS (Indian Institute of Soil Science) Nutrient Management Guidelines
 *  - University of Agricultural Sciences (UAS) Bengaluru & UAS Dharwad Package of Practices
 *  - Karnataka State Department of Agriculture / Soil Health Card Portal
 *
 * Covers all 8 major fertilizer categories:
 *  1. nitrogen
 *  2. phosphorus
 *  3. potassium
 *  4. complex_npk
 *  5. secondary_micronutrient
 *  6. organic
 *  7. biofertilizer
 *  8. specialty
 */

const FERTILIZER_CATEGORIES = {
  nitrogen: { id: 'nitrogen', en: 'Nitrogen Fertilizers', kn: 'ಸಾರಜನಕಯುಕ್ತ ಗೊಬ್ಬರಗಳು' },
  phosphorus: { id: 'phosphorus', en: 'Phosphorus Fertilizers', kn: 'ರಂಜಕಯುಕ್ತ ಗೊಬ್ಬರಗಳು' },
  potassium: { id: 'potassium', en: 'Potassium Fertilizers', kn: 'ಪೊಟ್ಯಾಶ್ ಗೊಬ್ಬರಗಳು' },
  complex_npk: { id: 'complex_npk', en: 'Complex & NPK Fertilizers', kn: 'ಸಂಯುಕ್ತ ಮತ್ತು NPK ಗೊಬ್ಬರಗಳು' },
  secondary_micronutrient: { id: 'secondary_micronutrient', en: 'Secondary & Micronutrient Fertilizers', kn: 'ದ್ವಿತೀಯ ಮತ್ತು ಲಘು ಪೋಷಕಾಂಶಗಳು' },
  organic: { id: 'organic', en: 'Organic Fertilizers & Manures', kn: 'ಸಾವಯವ ಗೊಬ್ಬರಗಳು' },
  biofertilizer: { id: 'biofertilizer', en: 'Biofertilizers', kn: 'ಜೈವಿಕ ಗೊಬ್ಬರಗಳು' },
  specialty: { id: 'specialty', en: 'Specialty, Nano & Water-Soluble Fertilizers', kn: 'ವಿಶೇಷ, ನ್ಯಾನೋ ಮತ್ತು ನೀರಿನಲ್ಲಿ ಕರಗುವ ಗೊಬ್ಬರಗಳು' }
};

const FERTILIZER_RECORDS = [
  // 1. NITROGEN FERTILIZERS
  {
    fertilizerId: 'urea_46_0_0',
    name: { en: 'Urea (46% N)', kn: 'ಯೂರಿಯಾ (46% ಸಾರಜನಕ)' },
    commonAliases: ['urea', 'neem coated urea', 'ncu', 'carbamide', '46-0-0', '46% n'],
    chemicalName: 'Carbamide [CO(NH2)2]',
    fertilizerCategory: 'nitrogen',
    grade: '46-0-0',
    formulation: { en: 'Granular / Prilled Solid (Neem-Coated in India)', kn: 'ಹರಳು / ಗುಳಿಗೆ ರೂಪ (ಬೇವು ಲೇಪಿತ ಯೂರಿಯಾ)' },
    nutrientComposition: [
      { symbol: 'N', name: { en: 'Nitrogen (Amide N)', kn: 'ಸಾರಜನಕ (N)' }, value: 46, unit: '% w/w', form: 'Amide (NH2)' },
      { symbol: 'P2O5', name: { en: 'Phosphate (as P2O5)', kn: 'ರಂಜಕ (P2O5)' }, value: 0, unit: '% w/w', elementalNote: '0% elemental P' },
      { symbol: 'K2O', name: { en: 'Potash (as K2O)', kn: 'ಪೊಟ್ಯಾಶ್ (K2O)' }, value: 0, unit: '% w/w', elementalNote: '0% elemental K' }
    ],
    primaryUses: {
      en: 'Supplies concentrated nitrogen for rapid vegetative growth, leaf canopy expansion, chlorophyll synthesis, and tillering/branching.',
      kn: 'ಬೆಳೆಗಳ ವೇಗದ ಸಸ್ಯಕ ಬೆಳವಣಿಗೆ, ಹಸಿರು ಎಲೆಗಳ ವಿಸ್ತರಣೆ, ಪತ್ರಹರಿತ್ತು ಉತ್ಪಾದನೆ ಮತ್ತು ಕವಲೊಡೆಯುವಿಕೆಗೆ ಸಾರಜನಕವನ್ನು ಒದಗಿಸುತ್ತದೆ.'
    },
    supportedCropCategories: ['cereals', 'millets', 'vegetables', 'commercial', 'fruits', 'oilseeds', 'spices'],
    conditionalCropCategories: ['pulses'],
    restrictedCropsNote: {
      en: 'Legumes/pulses (red gram, green gram, black gram, chickpea, soybean, groundnut) fix atmospheric nitrogen via Rhizobium; only a small starter basal N dose is used, never heavy top-dressing.',
      kn: 'ದ್ವಿದಳ ಧಾನ್ಯಗಳು (ತೊಗರಿ, ಹೆಸರು, ಉದ್ದು, ಕಡಲೆ) ಸ್ವತಃ ಸಾರಜನಕವನ್ನು ಸ್ಥಿರೀಕರಿಸುವುದರಿಂದ ಮೇಲುಗೊಬ್ಬರವಾಗಿ ಯೂರಿಯಾ ಶಿಫಾರಸು ಮಾಡಲಾಗುವುದಿಲ್ಲ.'
    },
    growthStageRecommendations: {
      en: 'Split application: Basal (25-33%), Active Tillering / Vegetative (33%), Panicle Initiation / Flowering initiation (33%).',
      kn: 'ಕಂತುಗಳಲ್ಲಿ ಬಳಕೆ: ಬಿತ್ತನೆ/ನಾಟಿ ಸಮಯದಲ್ಲಿ, ಸಕ್ರಿಯ ಕವಲೊಡೆಯುವ ಹಂತದಲ್ಲಿ ಮತ್ತು ಹೂವು/ತೆನೆ ಕಟ್ಟುವ ಹಂತದಲ್ಲಿ.'
    },
    applicationMethods: ['soil_incorporation', 'top_dressing', 'side_dressing'],
    restrictions: {
      en: 'Avoid surface broadcasting on dry soil or standing water overflow (causes volatilization/leaching losses). Excess N increases pest/blast susceptibility.',
      kn: 'ಒಣ ಮಣ್ಣು ಅಥವಾ ಹರಿಯುವ ನೀರಿನಲ್ಲಿ ಚೆಲ್ಲಬೇಡಿ. ಹೆಚ್ಚುವರಿ ಸಾರಜನಕವು ಕೀಟ ಮತ್ತು ಬೆಂಕಿ ರೋಗವನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.'
    },
    storageGuidance: {
      en: 'Highly hygroscopic: keep bags tightly sealed on wooden pallets in dry, ventilated rooms away from heat and moisture.',
      kn: 'ತೇವಾಂಶ ಹೀರುವ ಗುಣವಿರುವುದರಿಂದ ಚೀಲಗಳನ್ನು ಗಾಳಿಯಾಡದಂತೆ ಕಟ್ಟಿ ಮರದ ಹಲಗೆಯ ಮೇಲೆ ಒಣ ಕೋಣೆಯಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ.'
    },
    safetyPrecautions: {
      en: 'Wear gloves and wash hands after handling. Do not mix with alkaline materials (lime, wood ash) or calcium ammonium nitrate.',
      kn: 'ಕೈಗವಸು ಧರಿಸಿ ಬಳಸಿ ಮತ್ತು ನಂತರ ಕೈ ತೊಳೆಯಿರಿ. ಸುಣ್ಣ ಅಥವಾ ಬೂದಿಯೊಂದಿಗೆ ಬೆರೆಸಬೇಡಿ.'
    },
    sourceReferences: ['FCO 1985 (Dept. of Fertilizers, India)', 'ICAR-IISS Nutrient Management Guidelines', 'UAS Bengaluru & Dharwad POP']
  },
  {
    fertilizerId: 'ammonium_sulphate',
    name: { en: 'Ammonium Sulphate (20.6% N + 23% S)', kn: 'ಅಮೋನಿಯಂ ಸಲ್ಫೇಟ್ (20.6% N + 23% S)' },
    commonAliases: ['ammonium sulphate', 'ammonium sulfate', '(nh4)2so4', '20.6-0-0', '21-0-0'],
    chemicalName: 'Ammonium Sulphate [(NH4)2SO4]',
    fertilizerCategory: 'nitrogen',
    grade: '20.6-0-0 + 23% S',
    formulation: { en: 'Crystalline Solid', kn: 'ಸ್ಫಟಿಕ ರೂಪದ ಘನ ಗೊಬ್ಬರ' },
    nutrientComposition: [
      { symbol: 'N', name: { en: 'Ammoniacal Nitrogen', kn: 'ಅಮೋನಿಯಕಲ್ ಸಾರಜನಕ (N)' }, value: 20.6, unit: '% w/w', form: 'Ammonium (NH4+)' },
      { symbol: 'S', name: { en: 'Sulphur (S)', kn: 'ಗಂಧಕ (S)' }, value: 23.0, unit: '% w/w', form: 'Sulphate (SO4^2-)' }
    ],
    primaryUses: {
      en: 'Provides both ammoniacal nitrogen and sulphur; ideal for sulphur-loving oilseeds, pulses, crucifers, onion, garlic, and alkaline/calcareous soils.',
      kn: 'ಸಾರಜನಕ ಮತ್ತು ಗಂಧಕ ಎರಡನ್ನೂ ಒದಗಿಸುತ್ತದೆ; ಎಣ್ಣೆಕಾಳು, ಈರುಳ್ಳಿ, ಬೆಳ್ಳುಳ್ಳಿ, ಎಲೆಕೋಸು ಮತ್ತು ಕ್ಷಾರೀಯ ಮಣ್ಣಿಗೆ ಅತ್ಯುತ್ತಮ.'
    },
    supportedCropCategories: ['oilseeds', 'vegetables', 'cereals', 'spices', 'commercial', 'fruits'],
    conditionalCropCategories: ['millets', 'pulses'],
    restrictedCropsNote: {
      en: 'Acid-forming fertilizer: avoid continuous heavy use on strongly acidic soils (pH < 5.5) without liming.',
      kn: 'ಆಮ್ಲೀಯ ಮಣ್ಣಿನಲ್ಲಿ (pH < 5.5) ಸುಣ್ಣ ಹಾಕದೆ ನಿರಂತರವಾಗಿ ಹೆಚ್ಚು ಬಳಸಬೇಡಿ.'
    },
    growthStageRecommendations: {
      en: 'Basal soil incorporation or early vegetative top-dressing.',
      kn: 'ಬಿತ್ತನೆ ಸಮಯದಲ್ಲಿ ಅಥವಾ ಆರಂಭಿಕ ಬೆಳವಣಿಗೆಯ ಹಂತದಲ್ಲಿ.'
    },
    applicationMethods: ['basal_application', 'soil_incorporation', 'top_dressing'],
    restrictions: {
      en: 'Never mix with alkaline fertilizers or lime (releases ammonia gas).',
      kn: 'ಸುಣ್ಣ ಅಥವಾ ಕ್ಷಾರೀಯ ಪದಾರ್ಥಗಳೊಂದಿಗೆ ಬೆರೆಸಬೇಡಿ.'
    },
    storageGuidance: {
      en: 'Store in cool, dry, covered warehouse away from moisture.',
      kn: 'ತೇವಾಂಶ ರಹಿತ ಒಣ ಸ್ಥಳದಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ.'
    },
    safetyPrecautions: {
      en: 'Use dust mask and gloves during broadcasting.',
      kn: 'ಹಾಕುವಾಗ ಮಾಸ್ಕ್ ಮತ್ತು ಕೈಗವಸು ಬಳಸಿ.'
    },
    sourceReferences: ['FCO 1985', 'ICAR-IISS', 'UAS Dharwad POP']
  },
  {
    fertilizerId: 'can_25_0_0',
    name: { en: 'Calcium Ammonium Nitrate (CAN 25% N)', kn: 'ಕ್ಯಾಲ್ಸಿಯಂ ಅಮೋನಿಯಂ ನೈಟ್ರೇಟ್ (CAN 25% N)' },
    commonAliases: ['calcium ammonium nitrate', 'can', 'kisan khad', '25-0-0', '26-0-0'],
    chemicalName: 'Calcium Ammonium Nitrate',
    fertilizerCategory: 'nitrogen',
    grade: '25-0-0',
    formulation: { en: 'Granular Solid', kn: 'ಹರಳು ರೂಪದ ಗೊಬ್ಬರ' },
    nutrientComposition: [
      { symbol: 'N', name: { en: 'Nitrogen (Nitrate + Ammoniacal)', kn: 'ಸಾರಜನಕ (N)' }, value: 25.0, unit: '% w/w', form: '50% Nitrate + 50% Ammoniacal' },
      { symbol: 'Ca', name: { en: 'Calcium (Ca)', kn: 'ಕ್ಯಾಲ್ಸಿಯಂ (Ca)' }, value: 8.0, unit: '% w/w' }
    ],
    primaryUses: {
      en: 'Neutral-reaction nitrogen fertilizer supplying fast-acting nitrate N, sustained ammoniacal N, and calcium; safe for slightly acidic soils.',
      kn: 'ತ್ವರಿತ ಮತ್ತು ದೀರ್ಘಕಾಲೀನ ಸಾರಜನಕ ಹಾಗೂ ಕ್ಯಾಲ್ಸಿಯಂ ನೀಡುವ ತಟಸ್ಥ ಗೊಬ್ಬರ; ಆಮ್ಲೀಯ ಮಣ್ಣಿಗೂ ಸೂಕ್ತ.'
    },
    supportedCropCategories: ['cereals', 'vegetables', 'fruits', 'commercial', 'spices'],
    conditionalCropCategories: ['millets', 'oilseeds'],
    restrictedCropsNote: {
      en: 'Avoid flooded paddy conditions where nitrate nitrogen is easily lost via denitrification/leaching.',
      kn: 'ನೀರು ನಿಂತ ಭತ್ತದ ಗದ್ದೆಯಲ್ಲಿ ನೈಟ್ರೇಟ್ ನಷ್ಟವಾಗುವುದರಿಂದ ಶಿಫಾರಸು ಮಾಡಲಾಗುವುದಿಲ್ಲ.'
    },
    growthStageRecommendations: { en: 'Top dressing or side dressing during active vegetative growth.', kn: 'ಸಕ್ರಿಯ ಬೆಳವಣಿಗೆ ಹಂತದಲ್ಲಿ ಮೇಲುಗೊಬ್ಬರವಾಗಿ.' },
    applicationMethods: ['top_dressing', 'side_dressing'],
    restrictions: { en: 'Hygroscopic; keep away from moisture and combustible materials.', kn: 'ತೇವಾಂಶ ಮತ್ತು ಬೆಂಕಿ ವಸ್ತುಗಳಿಂದ ದೂರವಿಡಿ.' },
    storageGuidance: { en: 'Store in airtight bags in cool dry place.', kn: 'ಗಾಳಿಯಾಡದ ಚೀಲದಲ್ಲಿ ಒಣ ಸ್ಥಳದಲ್ಲಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear gloves; wash skin if irritation occurs.', kn: 'ಕೈಗವಸು ಧರಿಸಿ ಬಳಸಿ.' },
    sourceReferences: ['FCO 1985', 'ICAR Nutrient Management']
  },

  // 2. PHOSPHORUS FERTILIZERS
  {
    fertilizerId: 'dap_18_46_0',
    name: { en: 'DAP (Di-Ammonium Phosphate 18-46-0)', kn: 'ಡಿಎಪಿ (DAP 18-46-0)' },
    commonAliases: ['dap', 'di-ammonium phosphate', 'diammonium phosphate', '18-46-0', 'iffco dap', 'coromandel dap'],
    chemicalName: 'Diammonium Hydrogen Phosphate [(NH4)2HPO4]',
    fertilizerCategory: 'phosphorus',
    grade: '18-46-0',
    formulation: { en: 'Granular Solid (Water-soluble P fraction ~39.5%)', kn: 'ಹರಳು ರೂಪದ ಘನ ಗೊಬ್ಬರ' },
    nutrientComposition: [
      { symbol: 'N', name: { en: 'Nitrogen (Ammoniacal N)', kn: 'ಸಾರಜನಕ (N)' }, value: 18, unit: '% w/w', form: 'Ammoniacal (NH4+)' },
      { symbol: 'P2O5', name: { en: 'Phosphate (as P2O5)', kn: 'ರಂಜಕ (P2O5 ರೂಪದಲ್ಲಿ)' }, value: 46, unit: '% w/w', elementalNote: 'Equivalent to ~20.1% elemental P (P = P2O5 × 0.436)' },
      { symbol: 'K2O', name: { en: 'Potash (as K2O)', kn: 'ಪೊಟ್ಯಾಶ್ (K2O)' }, value: 0, unit: '% w/w', elementalNote: '0% elemental K' }
    ],
    primaryUses: {
      en: 'High-analysis basal phosphorus + starter nitrogen fertilizer supporting strong early root establishment, seedling vigour, and flower/pod initiation.',
      kn: 'ಆರಂಭಿಕ ಬೇರಿನ ಬೆಳವಣಿಗೆ, ಸಸಿ ದೃಢತೆ ಮತ್ತು ಹೂವು-ಕಾಯಿ ಕಟ್ಟಲು ಅಗತ್ಯವಾದ ರಂಜಕ ಮತ್ತು ಆರಂಭಿಕ ಸಾರಜನಕವನ್ನು ನೀಡುತ್ತದೆ.'
    },
    supportedCropCategories: ['cereals', 'millets', 'pulses', 'oilseeds', 'vegetables', 'commercial', 'fruits', 'spices'],
    conditionalCropCategories: [],
    restrictedCropsNote: {
      en: 'Do not place granular DAP in direct contact with germinating seeds (free ammonia can injure seedlings). Does NOT supply potassium (K2O) or sulphur.',
      kn: 'ಬಿತ್ತನೆ ಬೀಜಗಳಿಗೆ ನೇರವಾಗಿ ತಾಗುವಂತೆ ಹಾಕಬೇಡಿ (ಮೊಳಕೆಗೆ ಹಾನಿಯಾಗಬಹುದು). ಇದರಲ್ಲಿ ಪೊಟ್ಯಾಶ್ ಅಥವಾ ಗಂಧಕ ಇರುವುದಿಲ್ಲ.'
    },
    growthStageRecommendations: {
      en: 'Basal application at sowing or transplanting ONLY (phosphorus is immobile in soil and needed early).',
      kn: 'ಬಿತ್ತನೆ ಅಥವಾ ನಾಟಿ ಸಮಯದಲ್ಲಿ ಬುಡ ಗೊಬ್ಬರವಾಗಿ (Basal) ಮಾತ್ರ ಬಳಸಿ.'
    },
    applicationMethods: ['basal_application', 'soil_incorporation'],
    restrictions: {
      en: 'Granular DAP is NOT a foliar spray fertilizer (unlike Nano DAP). Avoid applying as late top-dressing or mixing directly with seeds in the seed drill.',
      kn: 'ಹರಳು DAP ಯನ್ನು ಎಲೆಗಳ ಮೇಲೆ ಸಿಂಪಡಿಸಬಾರದು (ನ್ಯಾನೋ DAP ಗಿಂತ ಭಿನ್ನ). ತಡವಾಗಿ ಮೇಲುಗೊಬ್ಬರವಾಗಿ ಬಳಸಬೇಡಿ.'
    },
    storageGuidance: {
      en: 'Store in sealed moisture-proof bags on dry pallets away from rain and humidity.',
      kn: 'ಮಳೆ ಮತ್ತು ತೇವಾಂಶದಿಂದ ದೂರವಿರುವ ಒಣ ಸ್ಥಳದಲ್ಲಿ ಚೀಲಗಳನ್ನು ಭದ್ರವಾಗಿ ಇಡಿ.'
    },
    safetyPrecautions: {
      en: 'Wear gloves and dust mask during handling; wash hands thoroughly before eating.',
      kn: 'ಬಳಸುವಾಗ ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ, ನಂತರ ಕೈ ತೊಳೆಯಿರಿ.'
    },
    sourceReferences: ['FCO 1985 (Dept. of Fertilizers, India)', 'ICAR-IISS Soil Fertility Manual', 'UAS Bengaluru & Dharwad POP']
  },
  {
    fertilizerId: 'ssp_0_16_0',
    name: { en: 'Single Super Phosphate (SSP 16% P2O5 + 11% S)', kn: 'ಸಿಂಗಲ್ ಸೂಪರ್ ಫಾಸ್ಫೇಟ್ (SSP 16% P2O5 + 11% S)' },
    commonAliases: ['ssp', 'single super phosphate', 'superphosphate', '0-16-0', '16% p2o5'],
    chemicalName: 'Monocalcium Phosphate + Calcium Sulphate',
    fertilizerCategory: 'phosphorus',
    grade: '0-16-0 + 11% S + 19% Ca',
    formulation: { en: 'Powdered or Granular Solid', kn: 'ಪುಡಿ ಅಥವಾ ಹರಳು ರೂಪ' },
    nutrientComposition: [
      { symbol: 'N', name: { en: 'Nitrogen (N)', kn: 'ಸಾರಜನಕ (N)' }, value: 0, unit: '% w/w' },
      { symbol: 'P2O5', name: { en: 'Phosphate (as P2O5)', kn: 'ರಂಜಕ (P2O5)' }, value: 16, unit: '% w/w', elementalNote: '~7.0% elemental P' },
      { symbol: 'S', name: { en: 'Sulphur (S)', kn: 'ಗಂಧಕ (S)' }, value: 11, unit: '% w/w' },
      { symbol: 'Ca', name: { en: 'Calcium (Ca)', kn: 'ಕ್ಯಾಲ್ಸಿಯಂ (Ca)' }, value: 19, unit: '% w/w' }
    ],
    primaryUses: {
      en: 'Supplies phosphorus, sulphur, and calcium together; especially valuable for groundnut, soybean, mustard, sunflower, and pulses.',
      kn: 'ರಂಜಕ, ಗಂಧಕ ಮತ್ತು ಕ್ಯಾಲ್ಸಿಯಂ ಒಟ್ಟಿಗೆ ಒದಗಿಸುತ್ತದೆ; ಶೇಂಗಾ, ಸೋಯಾಬೀನ್, ಸಾಸಿವೆ ಮತ್ತು ದ್ವಿದಳ ಧಾನ್ಯಗಳಿಗೆ ಅತ್ಯುತ್ತಮ.'
    },
    supportedCropCategories: ['oilseeds', 'pulses', 'cereals', 'millets', 'vegetables', 'spices'],
    conditionalCropCategories: ['fruits', 'commercial'],
    restrictedCropsNote: { en: 'Apply basally; powder SSP should not be broadcast in strong wind.', kn: 'ಬುಡ ಗೊಬ್ಬರವಾಗಿ ಬಳಸಿ; ಗಾಳಿಯಲ್ಲಿ ಪುಡಿ ಹಾರದಂತೆ ಎಚ್ಚರವಹಿಸಿ.' },
    growthStageRecommendations: { en: 'Basal soil incorporation before or at sowing.', kn: 'ಬಿತ್ತನೆಗೆ ಮುನ್ನ ಅಥವಾ ಬಿತ್ತನೆ ಸಮಯದಲ್ಲಿ ಮಣ್ಣಿಗೆ ಸೇರಿಸಿ.' },
    applicationMethods: ['basal_application', 'soil_incorporation'],
    restrictions: { en: 'Not suitable for foliar spray or drip fertigation (contains insoluble gypsum/calcium sulphate).', kn: 'ಹನಿ ನೀರಾವರಿ ಅಥವಾ ಎಲೆ ಸಿಂಪಡಣೆಗೆ ಸೂಕ್ತವಲ್ಲ.' },
    storageGuidance: { en: 'Keep dry in sealed bags.', kn: 'ಒಣ ಸ್ಥಳದಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ.' },
    safetyPrecautions: { en: 'Wear dust mask and eye protection when handling powdered SSP.', kn: 'ಪುಡಿ SSP ಬಳಸುವಾಗ ಮಾಸ್ಕ್ ಮತ್ತು ಕನ್ನಡಕ ಧರಿಸಿ.' },
    sourceReferences: ['FCO 1985', 'ICAR-DGR Groundnut & Oilseeds POP', 'UAS Dharwad POP']
  },
  {
    fertilizerId: 'tsp_0_46_0',
    name: { en: 'Triple Super Phosphate (TSP 0-46-0)', kn: 'ಟ್ರಿಪಲ್ ಸೂಪರ್ ಫಾಸ್ಫೇಟ್ (TSP 0-46-0)' },
    commonAliases: ['tsp', 'triple super phosphate', '0-46-0'],
    chemicalName: 'Monocalcium Phosphate [Ca(H2PO4)2]',
    fertilizerCategory: 'phosphorus',
    grade: '0-46-0',
    formulation: { en: 'Granular Solid', kn: 'ಹರಳು ರೂಪ' },
    nutrientComposition: [
      { symbol: 'P2O5', name: { en: 'Phosphate (as P2O5)', kn: 'ರಂಜಕ (P2O5)' }, value: 46, unit: '% w/w', elementalNote: '~20.1% elemental P' },
      { symbol: 'Ca', name: { en: 'Calcium (Ca)', kn: 'ಕ್ಯಾಲ್ಸಿಯಂ (Ca)' }, value: 14, unit: '% w/w' }
    ],
    primaryUses: { en: 'Concentrated phosphorus and calcium source without nitrogen.', kn: 'ಸಾರಜನಕ ರಹಿತ ಹೆಚ್ಚಿನ ಸಾಂದ್ರತೆಯ ರಂಜಕ ಮತ್ತು ಕ್ಯಾಲ್ಸಿಯಂ ಗೊಬ್ಬರ.' },
    supportedCropCategories: ['pulses', 'oilseeds', 'cereals', 'vegetables', 'fruits'],
    conditionalCropCategories: ['millets', 'spices'],
    restrictedCropsNote: { en: 'Basal placement only; does not contain sulphur unlike SSP.', kn: 'ಬುಡ ಗೊಬ್ಬರವಾಗಿ ಮಾತ್ರ; SSP ನಂತೆ ಗಂಧಕ ಇರುವುದಿಲ್ಲ.' },
    growthStageRecommendations: { en: 'Basal application at planting.', kn: 'ಬಿತ್ತನೆ/ನಾಟಿ ಸಮಯದಲ್ಲಿ ಬುಡ ಗೊಬ್ಬರ.' },
    applicationMethods: ['basal_application', 'soil_incorporation'],
    restrictions: { en: 'Not for foliar spraying.', kn: 'ಎಲೆ ಸಿಂಪಡಣೆಗೆ ಅಲ್ಲ.' },
    storageGuidance: { en: 'Keep dry in sealed bags.', kn: 'ಒಣ ಸ್ಥಳದಲ್ಲಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear gloves and dust mask.', kn: 'ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ.' },
    sourceReferences: ['FCO 1985', 'ICAR-IISS']
  },
  {
    fertilizerId: 'map_12_61_0',
    name: { en: 'Monoammonium Phosphate (MAP 12-61-0)', kn: 'ಮೋನೋಅಮೋನಿಯಂ ಫಾಸ್ಫೇಟ್ (MAP 12-61-0)' },
    commonAliases: ['map', 'monoammonium phosphate', '12-61-0', '11-52-0'],
    chemicalName: 'Ammonium Dihydrogen Phosphate (NH4H2PO4)',
    fertilizerCategory: 'phosphorus',
    grade: '12-61-0',
    formulation: { en: '100% Water-Soluble Crystalline Powder', kn: 'ನೀರಿನಲ್ಲಿ ಸಂಪೂರ್ಣ ಕರಗುವ ಪುಡಿ' },
    nutrientComposition: [
      { symbol: 'N', name: { en: 'Ammoniacal Nitrogen (N)', kn: 'ಸಾರಜನಕ (N)' }, value: 12, unit: '% w/w' },
      { symbol: 'P2O5', name: { en: 'Water-Soluble Phosphate (P2O5)', kn: 'ರಂಜಕ (P2O5)' }, value: 61, unit: '% w/w', elementalNote: '~26.6% elemental P' }
    ],
    primaryUses: { en: 'High-purity water-soluble P + N for drip fertigation and early root/flower development in horticultural crops.', kn: 'ಹನಿ ನೀರಾವರಿ (ಫರ್ಟಿಗೇಷನ್) ಮತ್ತು ತೋಟಗಾರಿಕೆ ಬೆಳೆಗಳಲ್ಲಿ ಬೇರು ಹಾಗೂ ಹೂವು ಬೆಳವಣಿಗೆಗೆ ಸೂಕ್ತ.' },
    supportedCropCategories: ['vegetables', 'fruits', 'commercial', 'spices'],
    conditionalCropCategories: ['cereals', 'pulses', 'oilseeds'],
    restrictedCropsNote: { en: 'Do NOT mix in the same concentrated stock tank with calcium or magnesium fertilizers (causes calcium phosphate precipitation clogging drippers).', kn: 'ಕ್ಯಾಲ್ಸಿಯಂ ಅಥವಾ ಮೆಗ್ನೀಸಿಯಂ ಗೊಬ್ಬರಗಳೊಂದಿಗೆ ಒಂದೇ ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ಬೆರೆಸಬೇಡಿ (ಡ್ರಿಪ್ಪರ್ ಕಟ್ಟಿಕೊಳ್ಳುತ್ತದೆ).' },
    growthStageRecommendations: { en: 'Root establishment, vegetative, and pre-flowering stages via fertigation.', kn: 'ಬೇರು ಬೆಳವಣಿಗೆ ಮತ್ತು ಹೂವು ಬಿಡುವ ಮುನ್ನ ಹನಿ ನೀರಾವರಿ ಮೂಲಕ.' },
    applicationMethods: ['fertigation', 'foliar_application'],
    restrictions: { en: 'Check tank compatibility before mixing.', kn: 'ಬೆರೆಸುವ ಮುನ್ನ ಹೊಂದಾಣಿಕೆ ಪರೀಕ್ಷಿಸಿ.' },
    storageGuidance: { en: 'Keep sealed in cool dry store.', kn: 'ಒಣ ಸ್ಥಳದಲ್ಲಿ ಭದ್ರವಾಗಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear gloves and safety glasses when preparing tank solutions.', kn: 'ದ್ರಾವಣ ತಯಾರಿಸುವಾಗ ಕೈಗವಸು ಮತ್ತು ಕನ್ನಡಕ ಧರಿಸಿ.' },
    sourceReferences: ['FCO 1985 (100% Water Soluble Grades)', 'ICAR-IIHR Fertigation Guide']
  },
  {
    fertilizerId: 'rock_phosphate',
    name: { en: 'Rock Phosphate (18–20% P2O5)', kn: 'ರಾಕ್ ಫಾಸ್ಫೇಟ್ (18–20% P2O5)' },
    commonAliases: ['rock phosphate', 'mussoorie phos', 'rajphos', 'natural rock phosphate'],
    chemicalName: 'Tricalcium Phosphate / Apatite Ore',
    fertilizerCategory: 'phosphorus',
    grade: '0-18-0 to 0-20-0 (Citrate/Acid-Soluble)',
    formulation: { en: 'Finely Ground Mineral Powder', kn: 'ಸೂಕ್ಷ್ಮ ಖನಿಜ ಪುಡಿ' },
    nutrientComposition: [
      { symbol: 'P2O5', name: { en: 'Total Phosphate (as P2O5)', kn: 'ಒಟ್ಟು ರಂಜಕ (P2O5)' }, value: 18, unit: '% w/w', elementalNote: 'Slow-release in acidic soil' },
      { symbol: 'Ca', name: { en: 'Calcium (Ca)', kn: 'ಕ್ಯಾಲ್ಸಿಯಂ (Ca)' }, value: 22, unit: '% w/w' }
    ],
    primaryUses: { en: 'Slow-release phosphorus source for acidic soils (pH < 5.8), plantation crops (coffee, tea, rubber, arecanut, pepper), and composting enrichment (PROM).', kn: 'ಆಮ್ಲೀಯ ಮಣ್ಣು, ತೋಟಗಾರಿಕೆ ಬೆಳೆಗಳು (ಕಾಫಿ, ಚಹಾ, ಅಡಿಕೆ, ಮೆಣಸು) ಮತ್ತು ಕಾಂಪೋಸ್ಟ್ ಪುಷ್ಟೀಕರಣಕ್ಕೆ ಸೂಕ್ತ.' },
    supportedCropCategories: ['commercial', 'fruits', 'spices'],
    conditionalCropCategories: ['cereals', 'pulses'],
    restrictedCropsNote: { en: 'Ineffective in neutral to alkaline/calcareous soils (pH > 6.5) unless co-composted with organic matter/PSB.', kn: 'ಕ್ಷಾರೀಯ ಮಣ್ಣಿನಲ್ಲಿ (pH > 6.5) ಕರಗುವುದಿಲ್ಲ.' },
    growthStageRecommendations: { en: 'Basal incorporation 2-3 weeks before planting or mixed in compost pit.', kn: 'ನಾಟಿಗೆ 2-3 ವಾರ ಮುನ್ನ ಮಣ್ಣಿಗೆ ಸೇರಿಸಿ.' },
    applicationMethods: ['basal_application', 'soil_incorporation'],
    restrictions: { en: 'Not water soluble; never use in sprayers or drip lines.', kn: 'ನೀರಿನಲ್ಲಿ ಕರಗುವುದಿಲ್ಲ; ಸಿಂಪಡಣೆಗೆ ಬಳಸಬೇಡಿ.' },
    storageGuidance: { en: 'Store in dry covered shed.', kn: 'ಒಣ ಸ್ಥಳದಲ್ಲಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear dust mask while applying fine powder.', kn: 'ಪುಡಿ ಹಾಕುವಾಗ ಮಾಸ್ಕ್ ಧರಿಸಿ.' },
    sourceReferences: ['FCO 1985', 'CCRI Coffee & CPCRI Plantation POP']
  },

  // 3. POTASSIUM FERTILIZERS
  {
    fertilizerId: 'mop_0_0_60',
    name: { en: 'Muriate of Potash (MOP / KCl 0-0-60)', kn: 'ಮ್ಯೂರಿಯೇಟ್ ಆಫ್ ಪೊಟ್ಯಾಶ್ (MOP 0-0-60)' },
    commonAliases: ['mop', 'muriate of potash', 'potassium chloride', 'kcl', '0-0-60', 'potash'],
    chemicalName: 'Potassium Chloride (KCl)',
    fertilizerCategory: 'potassium',
    grade: '0-0-60',
    formulation: { en: 'Crystalline / Granular Solid (Pink or White)', kn: 'ಗುಲಾಬಿ/ಬಿಳಿ ಹರಳು ಅಥವಾ ಪುಡಿ' },
    nutrientComposition: [
      { symbol: 'N', name: { en: 'Nitrogen (N)', kn: 'ಸಾರಜನಕ (N)' }, value: 0, unit: '% w/w' },
      { symbol: 'P2O5', name: { en: 'Phosphate (P2O5)', kn: 'ರಂಜಕ (P2O5)' }, value: 0, unit: '% w/w' },
      { symbol: 'K2O', name: { en: 'Potash (as K2O)', kn: 'ಪೊಟ್ಯಾಶ್ (K2O ರೂಪದಲ್ಲಿ)' }, value: 60, unit: '% w/w', elementalNote: 'Equivalent to ~49.8% elemental K (K = K2O × 0.83)' }
    ],
    primaryUses: {
      en: 'Concentrated potassium source improving water regulation, stalk strength, grain filling, tuber/fruit weight, and drought/pest tolerance.',
      kn: 'ಬೆಳೆಗಳಲ್ಲಿ ನೀರಿನ ಸಮತೋಲನ, ಕಾಂಡದ ಬಲ, ಕಾಳು/ಗಡ್ಡೆ/ಹಣ್ಣಿನ ತೂಕ ಮತ್ತು ಬರ-ರೋಗ ನಿರೋಧಕ ಶಕ್ತಿಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.'
    },
    supportedCropCategories: ['cereals', 'millets', 'pulses', 'oilseeds', 'commercial', 'vegetables', 'fruits', 'spices'],
    conditionalCropCategories: [],
    restrictedCropsNote: {
      en: 'Avoid MOP in chloride-sensitive crops like Tobacco (reduces leaf burning quality) and Grapes/saline soils — use SOP (0-0-50) instead.',
      kn: 'ತಂಬಾಕು, ದ್ರಾಕ್ಷಿ ಮತ್ತು ಲವಣಯುಕ್ತ ಮಣ್ಣಿನಲ್ಲಿ ಕ್ಲೋರೈಡ್ ಇರುವ MOP ಬದಲು SOP (0-0-50) ಬಳಸಿ.'
    },
    growthStageRecommendations: { en: 'Basal at sowing/planting; split in sandy soils or long-duration crops (sugarcane, banana, paddy).', kn: 'ಬಿತ್ತನೆ/ನಾಟಿ ಸಮಯದಲ್ಲಿ ಬುಡ ಗೊಬ್ಬರವಾಗಿ; ಮರಳು ಮಣ್ಣಿನಲ್ಲಿ ಕಂತುಗಳಲ್ಲಿ.' },
    applicationMethods: ['basal_application', 'soil_incorporation', 'top_dressing'],
    restrictions: { en: 'High salt index: avoid direct seed contact. Not recommended for foliar sprays.', kn: 'ಬೀಜಕ್ಕೆ ನೇರವಾಗಿ ತಾಗಿಸಬೇಡಿ; ಎಲೆ ಸಿಂಪಡಣೆಗೆ ಸೂಕ್ತವಲ್ಲ.' },
    storageGuidance: { en: 'Store in dry area; prone to caking when exposed to humidity.', kn: 'ತೇವಾಂಶ ರಹಿತ ಒಣ ಸ್ಥಳದಲ್ಲಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear gloves; wash hands after handling.', kn: 'ಕೈಗವಸು ಧರಿಸಿ ಬಳಸಿ.' },
    sourceReferences: ['FCO 1985', 'ICAR-IISS', 'UAS Bengaluru POP']
  },
  {
    fertilizerId: 'sop_0_0_50',
    name: { en: 'Sulphate of Potash (SOP 0-0-50 + 17.5% S)', kn: 'ಸಲ್ಫೇಟ್ ಆಫ್ ಪೊಟ್ಯಾಶ್ (SOP 0-0-50 + 17.5% S)' },
    commonAliases: ['sop', 'sulphate of potash', 'potassium sulphate', '0-0-50'],
    chemicalName: 'Potassium Sulphate (K2SO4)',
    fertilizerCategory: 'potassium',
    grade: '0-0-50 + 17.5% S',
    formulation: { en: 'Crystalline Powder (Soil & Water-Soluble grades)', kn: 'ಸ್ಫಟಿಕ ಪುಡಿ (ಮಣ್ಣು ಮತ್ತು ನೀರಿನಲ್ಲಿ ಕರಗುವ ವಿಧಗಳು)' },
    nutrientComposition: [
      { symbol: 'K2O', name: { en: 'Potash (as K2O)', kn: 'ಪೊಟ್ಯಾಶ್ (K2O)' }, value: 50, unit: '% w/w', elementalNote: '~41.5% elemental K' },
      { symbol: 'S', name: { en: 'Sulphur (S)', kn: 'ಗಂಧಕ (S)' }, value: 17.5, unit: '% w/w' }
    ],
    primaryUses: {
      en: 'Chloride-free potassium and sulphur source; improves fruit sweetness, colour, oil content, and quality in tobacco, grapes, potato, pomegranate, and vegetables.',
      kn: 'ಕ್ಲೋರೈಡ್ ರಹಿತ ಪೊಟ್ಯಾಶ್ ಮತ್ತು ಗಂಧಕ ಗೊಬ್ಬರ; ದ್ರಾಕ್ಷಿ, ತಂಬಾಕು, ಆಲೂಗಡ್ಡೆ, ದಾಳಿಂಬೆ ಮತ್ತು ತರಕಾರಿಗಳ ಗುಣಮಟ್ಟ ಮತ್ತು ಸಿಹಿಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.'
    },
    supportedCropCategories: ['fruits', 'vegetables', 'commercial', 'spices', 'oilseeds'],
    conditionalCropCategories: ['cereals', 'pulses'],
    restrictedCropsNote: { en: 'Safe for chloride-sensitive crops and saline soils. Do not mix water-soluble SOP with calcium nitrate in the same concentrated tank.', kn: 'ಕ್ಯಾಲ್ಸಿಯಂ ನೈಟ್ರೇಟ್ ಜೊತೆ ಒಂದೇ ಸಾಂದ್ರೀಕೃತ ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ಬೆರೆಸಬೇಡಿ.' },
    growthStageRecommendations: { en: 'Flowering, fruit development, and tuber/bulb bulking stages.', kn: 'ಹೂವು, ಕಾಯಿ ಮತ್ತು ಗಡ್ಡೆ ಬೆಳವಣಿಗೆಯ ಹಂತದಲ್ಲಿ.' },
    applicationMethods: ['basal_application', 'fertigation', 'foliar_application'],
    restrictions: { en: 'Use only FCO-certified 100% water-soluble grade for drip/foliar; standard soil grade has lower solubility.', kn: 'ಡ್ರಿಪ್ ಅಥವಾ ಸಿಂಪಡಣೆಗೆ ನೀರಿನಲ್ಲಿ ಕರಗುವ ಗ್ರೇಡ್ ಮಾತ್ರ ಬಳಸಿ.' },
    storageGuidance: { en: 'Store in sealed dry bags.', kn: 'ಒಣ ಸ್ಥಳದಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ.' },
    safetyPrecautions: { en: 'Wear gloves and dust mask.', kn: 'ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ.' },
    sourceReferences: ['FCO 1985', 'ICAR-CTRI Tobacco & ICAR-NRCG Grapes POP']
  },
  {
    fertilizerId: 'potassium_nitrate_13_0_45',
    name: { en: 'Potassium Nitrate (NPK 13-0-45)', kn: 'ಪೊಟ್ಯಾಸಿಯಂ ನೈಟ್ರೇಟ್ (NPK 13-0-45)' },
    commonAliases: ['potassium nitrate', '13-0-45', 'kno3', 'multi-k'],
    chemicalName: 'Potassium Nitrate (KNO3)',
    fertilizerCategory: 'potassium',
    grade: '13-0-45',
    formulation: { en: '100% Water-Soluble Crystalline Solid', kn: 'ನೀರಿನಲ್ಲಿ ಸಂಪೂರ್ಣ ಕರಗುವ ಸ್ಫಟಿಕ ಪುಡಿ' },
    nutrientComposition: [
      { symbol: 'N', name: { en: 'Nitrate Nitrogen (N)', kn: 'ನೈಟ್ರೇಟ್ ಸಾರಜನಕ (N)' }, value: 13, unit: '% w/w' },
      { symbol: 'K2O', name: { en: 'Potash (as K2O)', kn: 'ಪೊಟ್ಯಾಶ್ (K2O)' }, value: 45, unit: '% w/w', elementalNote: '~37.4% elemental K' }
    ],
    primaryUses: {
      en: 'Water-soluble nitrate nitrogen and chloride-free potash for fruit enlargement, grain filling, colour, and sugar accumulation.',
      kn: 'ಹಣ್ಣುಗಳ ಗಾತ್ರ, ಬಣ್ಣ, ಸಿಹಿ ಮತ್ತು ಕಾಳು ತುಂಬಲು ನೆರವಾಗುವ ನೀರಿನಲ್ಲಿ ಕರಗುವ ಗೊಬ್ಬರ.'
    },
    supportedCropCategories: ['fruits', 'vegetables', 'spices', 'commercial'],
    conditionalCropCategories: ['cereals', 'oilseeds', 'pulses'],
    restrictedCropsNote: { en: 'Oxidizer: keep strictly away from heat, open flames, and organic/flammable materials.', kn: 'ಬೆಂಕಿ ಮತ್ತು ಉರಿಯುವ ವಸ್ತುಗಳಿಂದ ದೂರವಿಡಿ.' },
    growthStageRecommendations: { en: 'Flowering to fruit maturity / grain filling via fertigation or foliar spray.', kn: 'ಹೂವು ಮತ್ತು ಕಾಯಿ ಬೆಳವಣಿಗೆಯ ಹಂತದಲ್ಲಿ ಡ್ರಿಪ್ ಅಥವಾ ಸಿಂಪಡಣೆ.' },
    applicationMethods: ['fertigation', 'foliar_application'],
    restrictions: { en: 'Avoid foliar spray during hot midday sun to prevent leaf scorch.', kn: 'ಬಿಸಿಲಿನ ಮಧ್ಯಾಹ್ನ ಎಲೆ ಸಿಂಪಡಣೆ ಮಾಡಬೇಡಿ.' },
    storageGuidance: { en: 'Store in cool, dry, fire-safe area.', kn: 'ತಂಪಾದ, ಒಣ ಮತ್ತು ಬೆಂಕಿ ಸುರಕ್ಷಿತ ಸ್ಥಳದಲ್ಲಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear gloves and goggles; avoid inhaling dust.', kn: 'ಕೈಗವಸು ಮತ್ತು ಕನ್ನಡಕ ಧರಿಸಿ.' },
    sourceReferences: ['FCO 1985 (Water-Soluble Fertilizers)', 'ICAR-IIHR']
  },

  // 4. COMPLEX & NPK FERTILIZERS
  {
    fertilizerId: 'npk_19_19_19',
    name: { en: 'NPK 19-19-19 (Water-Soluble Balanced)', kn: 'NPK 19-19-19 (ನೀರಿನಲ್ಲಿ ಕರಗುವ ಸಮತೋಲಿತ ಗೊಬ್ಬರ)' },
    commonAliases: ['19-19-19', 'npk 19-19-19', '19:19:19', 'polyfeed 19-19-19'],
    chemicalName: 'Balanced Water-Soluble NPK Complex',
    fertilizerCategory: 'complex_npk',
    grade: '19-19-19',
    formulation: { en: '100% Water-Soluble Crystalline Powder', kn: 'ನೀರಿನಲ್ಲಿ 100% ಕರಗುವ ಪುಡಿ' },
    nutrientComposition: [
      { symbol: 'N', name: { en: 'Nitrogen (N)', kn: 'ಸಾರಜನಕ (N)' }, value: 19, unit: '% w/w' },
      { symbol: 'P2O5', name: { en: 'Phosphate (P2O5)', kn: 'ರಂಜಕ (P2O5)' }, value: 19, unit: '% w/w', elementalNote: '~8.3% elemental P' },
      { symbol: 'K2O', name: { en: 'Potash (K2O)', kn: 'ಪೊಟ್ಯಾಶ್ (K2O)' }, value: 19, unit: '% w/w', elementalNote: '~15.8% elemental K' }
    ],
    primaryUses: {
      en: 'Balanced equal-ratio NPK supplying nitrogen, phosphorus, and potassium during active vegetative growth and early flowering via fertigation or foliar spray.',
      kn: 'ಸಸ್ಯಕ ಬೆಳವಣಿಗೆ ಮತ್ತು ಆರಂಭಿಕ ಹೂವು ಬಿಡುವ ಹಂತದಲ್ಲಿ ಸಮತೋಲಿತ N, P, K ಒದಗಿಸುತ್ತದೆ.'
    },
    supportedCropCategories: ['vegetables', 'fruits', 'spices', 'commercial', 'cereals'],
    conditionalCropCategories: ['pulses', 'oilseeds', 'millets'],
    restrictedCropsNote: { en: 'Do not mix with calcium nitrate in the same concentrated stock tank or spray tank.', kn: 'ಕ್ಯಾಲ್ಸಿಯಂ ನೈಟ್ರೇಟ್ ಜೊತೆ ಒಂದೇ ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ಬೆರೆಸಬೇಡಿ.' },
    growthStageRecommendations: { en: 'Vegetative growth and pre-flowering stages.', kn: 'ಸಸ್ಯಕ ಬೆಳವಣಿಗೆ ಮತ್ತು ಹೂವು ಬಿಡುವ ಮುನ್ನ.' },
    applicationMethods: ['fertigation', 'foliar_application'],
    restrictions: { en: 'Spray during cool morning or late afternoon hours; do not exceed label concentration.', kn: 'ಬೆಳಿಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ತಂಪಾದ ವೇಳೆಯಲ್ಲಿ ಮಾತ್ರ ಸಿಂಪಡಿಸಿ.' },
    storageGuidance: { en: 'Reseal opened pouches tightly to prevent moisture caking.', kn: 'ತೆರೆದ ಪ್ಯಾಕೆಟ್ ಅನ್ನು ಗಾಳಿಯಾಡದಂತೆ ಭದ್ರವಾಗಿ ಮುಚ್ಚಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear gloves and mask while mixing.', kn: 'ಮಿಶ್ರಣ ಮಾಡುವಾಗ ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ.' },
    sourceReferences: ['FCO 1985 (100% Water Soluble Complex)', 'UAS Bengaluru Horticultural POP']
  },
  {
    fertilizerId: 'npk_10_26_26',
    name: { en: 'NPK 10-26-26 Complex', kn: 'NPK 10-26-26 ಸಂಯುಕ್ತ ಗೊಬ್ಬರ' },
    commonAliases: ['10-26-26', 'npk 10-26-26', '10:26:26', 'iffco 10-26-26'],
    chemicalName: 'Granular NPK Complex (10-26-26)',
    fertilizerCategory: 'complex_npk',
    grade: '10-26-26',
    formulation: { en: 'Granular Solid', kn: 'ಹರಳು ರೂಪದ ಘನ ಗೊಬ್ಬರ' },
    nutrientComposition: [
      { symbol: 'N', name: { en: 'Nitrogen (N)', kn: 'ಸಾರಜನಕ (N)' }, value: 10, unit: '% w/w' },
      { symbol: 'P2O5', name: { en: 'Phosphate (P2O5)', kn: 'ರಂಜಕ (P2O5)' }, value: 26, unit: '% w/w', elementalNote: '~11.3% elemental P' },
      { symbol: 'K2O', name: { en: 'Potash (K2O)', kn: 'ಪೊಟ್ಯಾಶ್ (K2O)' }, value: 26, unit: '% w/w', elementalNote: '~21.6% elemental K' }
    ],
    primaryUses: {
      en: 'High-phosphorus and high-potassium basal complex fertilizer for root/tuber crops, sugarcane, banana, cotton, and potassium-deficient soils.',
      kn: 'ಬೇರು, ಗಡ್ಡೆ, ಕಬ್ಬು, ಬಾಳೆ, ಹತ್ತಿ ಮತ್ತು ಪೊಟ್ಯಾಶ್ ಕೊರತೆ ಇರುವ ಮಣ್ಣಿಗೆ ಬುಡ ಗೊಬ್ಬರವಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ.'
    },
    supportedCropCategories: ['vegetables', 'commercial', 'fruits', 'pulses', 'oilseeds', 'cereals'],
    conditionalCropCategories: ['millets', 'spices'],
    restrictedCropsNote: { en: 'Granular basal fertilizer; NOT for foliar spray or drip fertigation.', kn: 'ಬುಡ ಗೊಬ್ಬರ ಮಾತ್ರ; ಎಲೆ ಸಿಂಪಡಣೆ ಅಥವಾ ಡ್ರಿಪ್‌ಗೆ ಬಳಸಬೇಡಿ.' },
    growthStageRecommendations: { en: 'Basal application at planting/sowing.', kn: 'ಬಿತ್ತನೆ ಅಥವಾ ನಾಟಿ ಸಮಯದಲ್ಲಿ ಬುಡ ಗೊಬ್ಬರ.' },
    applicationMethods: ['basal_application', 'soil_incorporation'],
    restrictions: { en: 'Additional top-dressed nitrogen (e.g. urea) is usually needed later for cereals/sugarcane.', kn: 'ಧಾನ್ಯ ಮತ್ತು ಕಬ್ಬಿಗೆ ನಂತರ ಮೇಲುಗೊಬ್ಬರವಾಗಿ ಸಾರಜನಕ ಅಗತ್ಯವಿರುತ್ತದೆ.' },
    storageGuidance: { en: 'Keep dry in sealed bags.', kn: 'ಒಣ ಸ್ಥಳದಲ್ಲಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear gloves and wash hands after application.', kn: 'ಕೈಗವಸು ಧರಿಸಿ ಬಳಸಿ.' },
    sourceReferences: ['FCO 1985', 'UAS Dharwad & Bengaluru POP']
  },
  {
    fertilizerId: 'npk_12_32_16',
    name: { en: 'NPK 12-32-16 Complex', kn: 'NPK 12-32-16 ಸಂಯುಕ್ತ ಗೊಬ್ಬರ' },
    commonAliases: ['12-32-16', 'npk 12-32-16', '12:32:16'],
    chemicalName: 'Granular NPK Complex (12-32-16)',
    fertilizerCategory: 'complex_npk',
    grade: '12-32-16',
    formulation: { en: 'Granular Solid', kn: 'ಹರಳು ರೂಪ' },
    nutrientComposition: [
      { symbol: 'N', name: { en: 'Nitrogen (N)', kn: 'ಸಾರಜನಕ (N)' }, value: 12, unit: '% w/w' },
      { symbol: 'P2O5', name: { en: 'Phosphate (P2O5)', kn: 'ರಂಜಕ (P2O5)' }, value: 32, unit: '% w/w', elementalNote: '~14.0% elemental P' },
      { symbol: 'K2O', name: { en: 'Potash (K2O)', kn: 'ಪೊಟ್ಯಾಶ್ (K2O)' }, value: 16, unit: '% w/w', elementalNote: '~13.3% elemental K' }
    ],
    primaryUses: { en: 'Phosphorus-rich starter NPK complex for early root establishment and balanced K supply at sowing.', kn: 'ಬಿತ್ತನೆ ಸಮಯದಲ್ಲಿ ಬೇರಿನ ಬೆಳವಣಿಗೆ ಮತ್ತು ರಂಜಕ-ಪೊಟ್ಯಾಶ್ ಪೂರೈಕೆಗೆ ಬುಡ ಗೊಬ್ಬರ.' },
    supportedCropCategories: ['cereals', 'millets', 'pulses', 'oilseeds', 'vegetables', 'commercial'],
    conditionalCropCategories: ['fruits', 'spices'],
    restrictedCropsNote: { en: 'Basal soil application only; not water-soluble for foliar spray.', kn: 'ಮಣ್ಣಿಗೆ ಬುಡ ಗೊಬ್ಬರವಾಗಿ ಮಾತ್ರ.' },
    growthStageRecommendations: { en: 'Basal at sowing/transplanting.', kn: 'ಬಿತ್ತನೆ/ನಾಟಿ ಸಮಯದಲ್ಲಿ.' },
    applicationMethods: ['basal_application', 'soil_incorporation'],
    restrictions: { en: 'Avoid direct seed contact.', kn: 'ಬೀಜಕ್ಕೆ ನೇರ ತಾಗಿಸಬೇಡಿ.' },
    storageGuidance: { en: 'Store dry.', kn: 'ಒಣ ಸ್ಥಳದಲ್ಲಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Use gloves.', kn: 'ಕೈಗವಸು ಬಳಸಿ.' },
    sourceReferences: ['FCO 1985', 'ICAR-IISS']
  },
  {
    fertilizerId: 'npk_20_20_0_13',
    name: { en: 'NPK 20-20-0-13 (Ammonium Phosphate Sulphate)', kn: 'NPK 20-20-0-13 (ಸಾರಜನಕ-ರಂಜಕ-ಗಂಧಕ)' },
    commonAliases: ['20-20-0-13', '20-20-0', 'aps', 'factamfos', '20:20:0:13'],
    chemicalName: 'Ammonium Phosphate Sulphate Complex',
    fertilizerCategory: 'complex_npk',
    grade: '20-20-0-13 (N-P2O5-K2O-S)',
    formulation: { en: 'Granular Solid', kn: 'ಹರಳು ರೂಪ' },
    nutrientComposition: [
      { symbol: 'N', name: { en: 'Nitrogen (N)', kn: 'ಸಾರಜನಕ (N)' }, value: 20, unit: '% w/w' },
      { symbol: 'P2O5', name: { en: 'Phosphate (P2O5)', kn: 'ರಂಜಕ (P2O5)' }, value: 20, unit: '% w/w', elementalNote: '~8.7% elemental P' },
      { symbol: 'K2O', name: { en: 'Potash (K2O)', kn: 'ಪೊಟ್ಯಾಶ್ (K2O)' }, value: 0, unit: '% w/w' },
      { symbol: 'S', name: { en: 'Sulphur (S)', kn: 'ಗಂಧಕ (S)' }, value: 13, unit: '% w/w' }
    ],
    primaryUses: { en: 'Supplies equal N and P2O5 plus 13% sulphur; ideal for oilseeds, cotton, paddy, maize, and sulphur-deficient soils.', kn: 'ಸಾರಜನಕ, ರಂಜಕ ಮತ್ತು 13% ಗಂಧಕವನ್ನು ನೀಡುತ್ತದೆ; ಎಣ್ಣೆಕಾಳು, ಹತ್ತಿ, ಭತ್ತ ಮತ್ತು ಮೆಕ್ಕೆಜೋಳಕ್ಕೆ ಸೂಕ್ತ.' },
    supportedCropCategories: ['oilseeds', 'cereals', 'millets', 'commercial', 'vegetables'],
    conditionalCropCategories: ['pulses', 'spices'],
    restrictedCropsNote: { en: 'Contains 0% Potash (K2O) — supplement with MOP/SOP if soil K is low.', kn: 'ಇದರಲ್ಲಿ ಪೊಟ್ಯಾಶ್ ಇರುವುದಿಲ್ಲ; ಅಗತ್ಯವಿದ್ದರೆ MOP/SOP ಸೇರಿಸಿ.' },
    growthStageRecommendations: { en: 'Basal or early vegetative side dressing.', kn: 'ಬಿತ್ತನೆ ಸಮಯದಲ್ಲಿ ಅಥವಾ ಆರಂಭಿಕ ಬೆಳವಣಿಗೆಯಲ್ಲಿ.' },
    applicationMethods: ['basal_application', 'soil_incorporation', 'side_dressing'],
    restrictions: { en: 'Granular only; not for foliar spray.', kn: 'ಎಲೆ ಸಿಂಪಡಣೆಗೆ ಅಲ್ಲ.' },
    storageGuidance: { en: 'Store in dry shed.', kn: 'ಒಣ ಸ್ಥಳದಲ್ಲಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear gloves.', kn: 'ಕೈಗವಸು ಧರಿಸಿ.' },
    sourceReferences: ['FCO 1985', 'UAS Dharwad POP']
  },
  {
    fertilizerId: 'npk_15_15_15',
    name: { en: 'NPK 15-15-15 Complex', kn: 'NPK 15-15-15 ಸಮತೋಲಿತ ಸಂಯುಕ್ತ ಗೊಬ್ಬರ' },
    commonAliases: ['15-15-15', 'npk 15-15-15', '15:15:15', 'sufala 15-15-15'],
    chemicalName: 'Granular NPK Complex (15-15-15)',
    fertilizerCategory: 'complex_npk',
    grade: '15-15-15',
    formulation: { en: 'Granular Solid', kn: 'ಹರಳು ರೂಪ' },
    nutrientComposition: [
      { symbol: 'N', name: { en: 'Nitrogen (N)', kn: 'ಸಾರಜನಕ (N)' }, value: 15, unit: '% w/w' },
      { symbol: 'P2O5', name: { en: 'Phosphate (P2O5)', kn: 'ರಂಜಕ (P2O5)' }, value: 15, unit: '% w/w', elementalNote: '~6.5% elemental P' },
      { symbol: 'K2O', name: { en: 'Potash (K2O)', kn: 'ಪೊಟ್ಯಾಶ್ (K2O)' }, value: 15, unit: '% w/w', elementalNote: '~12.5% elemental K' }
    ],
    primaryUses: { en: 'Balanced 1:1:1 granular basal fertilizer for vegetables, plantation crops, maize, and fruits.', kn: 'ತರಕಾರಿ, ತೋಟಗಾರಿಕೆ ಬೆಳೆ, ಹಣ್ಣು ಮತ್ತು ಮೆಕ್ಕೆಜೋಳಕ್ಕೆ ಸಮತೋಲಿತ ಬುಡ ಗೊಬ್ಬರ.' },
    supportedCropCategories: ['vegetables', 'fruits', 'commercial', 'cereals', 'spices'],
    conditionalCropCategories: ['millets', 'oilseeds'],
    restrictedCropsNote: { en: 'Granular soil application only.', kn: 'ಮಣ್ಣಿಗೆ ಮಾತ್ರ.' },
    growthStageRecommendations: { en: 'Basal or ring/band placement around fruit/plantation crops.', kn: 'ಬಿತ್ತನೆ ಅಥವಾ ಹಣ್ಣಿನ ಗಿಡಗಳ ಬುಡದ ಸುತ್ತ.' },
    applicationMethods: ['basal_application', 'soil_incorporation', 'side_dressing'],
    restrictions: { en: 'Not for drip/foliar spray.', kn: 'ಡ್ರಿಪ್ ಅಥವಾ ಸಿಂಪಡಣೆಗೆ ಅಲ್ಲ.' },
    storageGuidance: { en: 'Keep dry.', kn: 'ಒಣ ಸ್ಥಳದಲ್ಲಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear gloves.', kn: 'ಕೈಗವಸು ಧರಿಸಿ.' },
    sourceReferences: ['FCO 1985', 'UAS Bengaluru POP']
  },
  {
    fertilizerId: 'npk_0_52_34',
    name: { en: 'NPK 0-52-34 (Mono Potassium Phosphate)', kn: 'NPK 0-52-34 (ಮೋನೋ ಪೊಟ್ಯಾಸಿಯಂ ಫಾಸ್ಫೇಟ್)' },
    commonAliases: ['0-52-34', 'mkp', 'mono potassium phosphate', 'npk 0-52-34'],
    chemicalName: 'Monopotassium Phosphate (KH2PO4)',
    fertilizerCategory: 'complex_npk',
    grade: '0-52-34',
    formulation: { en: '100% Water-Soluble Crystalline Powder', kn: 'ನೀರಿನಲ್ಲಿ 100% ಕರಗುವ ಪುಡಿ' },
    nutrientComposition: [
      { symbol: 'N', name: { en: 'Nitrogen (N)', kn: 'ಸಾರಜನಕ (N)' }, value: 0, unit: '% w/w' },
      { symbol: 'P2O5', name: { en: 'Phosphate (P2O5)', kn: 'ರಂಜಕ (P2O5)' }, value: 52, unit: '% w/w', elementalNote: '~22.7% elemental P' },
      { symbol: 'K2O', name: { en: 'Potash (K2O)', kn: 'ಪೊಟ್ಯಾಶ್ (K2O)' }, value: 34, unit: '% w/w', elementalNote: '~28.2% elemental K' }
    ],
    primaryUses: { en: 'Nitrogen-free water-soluble P + K for flowering induction, fruit set, and ripening without triggering excess vegetative shoot growth.', kn: 'ಹೂವು ಕಟ್ಟುವಿಕೆ, ಕಾಯಿ ಬೆಳವಣಿಗೆ ಮತ್ತು ಹಣ್ಣು ಮಾಗಲು ಸಾರಜನಕ ರಹಿತ ರಂಜಕ-ಪೊಟ್ಯಾಶ್ ಒದಗಿಸುತ್ತದೆ.' },
    supportedCropCategories: ['fruits', 'vegetables', 'spices', 'commercial'],
    conditionalCropCategories: ['pulses', 'oilseeds'],
    restrictedCropsNote: { en: 'Do not mix with calcium or magnesium fertilizers in concentrated tanks.', kn: 'ಕ್ಯಾಲ್ಸಿಯಂ ಅಥವಾ ಮೆಗ್ನೀಸಿಯಂ ಜೊತೆ ಒಂದೇ ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ಬೆರೆಸಬೇಡಿ.' },
    growthStageRecommendations: { en: 'Pre-flowering, flowering, and fruit setting stages.', kn: 'ಹೂವು ಬಿಡುವ ಮುನ್ನ ಮತ್ತು ಕಾಯಿ ಕಟ್ಟುವ ಹಂತದಲ್ಲಿ.' },
    applicationMethods: ['fertigation', 'foliar_application'],
    restrictions: { en: 'Spray in cool morning/evening hours.', kn: 'ತಂಪಾದ ವೇಳೆಯಲ್ಲಿ ಮಾತ್ರ ಸಿಂಪಡಿಸಿ.' },
    storageGuidance: { en: 'Keep sealed and dry.', kn: 'ಒಣ ಸ್ಥಳದಲ್ಲಿ ಭದ್ರವಾಗಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear gloves and goggles.', kn: 'ಕೈಗವಸು ಮತ್ತು ಕನ್ನಡಕ ಧರಿಸಿ.' },
    sourceReferences: ['FCO 1985 (Water-Soluble Grades)', 'ICAR-IIHR']
  },

  // 5. SECONDARY & MICRONUTRIENTS
  {
    fertilizerId: 'calcium_nitrate',
    name: { en: 'Calcium Nitrate (15.5% N + 18.5% Ca)', kn: 'ಕ್ಯಾಲ್ಸಿಯಂ ನೈಟ್ರೇಟ್ (15.5% N + 18.5% Ca)' },
    commonAliases: ['calcium nitrate', '15.5-0-0', 'ca(no3)2'],
    chemicalName: 'Calcium Nitrate [Ca(NO3)2]',
    fertilizerCategory: 'secondary_micronutrient',
    grade: '15.5-0-0 + 18.5% Ca',
    formulation: { en: 'Water-Soluble Granules', kn: 'ನೀರಿನಲ್ಲಿ ಕರಗುವ ಹರಳು' },
    nutrientComposition: [
      { symbol: 'N', name: { en: 'Nitrate Nitrogen (N)', kn: 'ನೈಟ್ರೇಟ್ ಸಾರಜನಕ (N)' }, value: 15.5, unit: '% w/w' },
      { symbol: 'Ca', name: { en: 'Water-Soluble Calcium (Ca)', kn: 'ಕ್ಯಾಲ್ಸಿಯಂ (Ca)' }, value: 18.5, unit: '% w/w' }
    ],
    primaryUses: { en: 'Prevents calcium deficiency disorders like Blossom End Rot in tomato/capsicum, bitter pit, and fruit cracking; improves cell-wall firmness.', kn: 'ಟೊಮೇಟೊದಲ್ಲಿ ಬ್ಲಾಸಮ್ ಎಂಡ್ ರಾಟ್, ಹಣ್ಣು ಬಿರಿಯುವುದನ್ನು ತಡೆಯಲು ಮತ್ತು ಹಣ್ಣಿನ ದೃಢತೆ ಹೆಚ್ಚಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ.' },
    supportedCropCategories: ['vegetables', 'fruits', 'spices'],
    conditionalCropCategories: ['commercial', 'oilseeds'],
    restrictedCropsNote: { en: 'NEVER mix with phosphate or sulphate fertilizers (DAP, MAP, 19-19-19, MgSO4) in the same tank — forms insoluble precipitate.', kn: 'ರಂಜಕ ಅಥವಾ ಸಲ್ಫೇಟ್ ಗೊಬ್ಬರಗಳೊಂದಿಗೆ ಒಂದೇ ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ಬೆರೆಸಬೇಡಿ.' },
    growthStageRecommendations: { en: 'Flowering and fruit development stages.', kn: 'ಹೂವು ಮತ್ತು ಕಾಯಿ ಬೆಳವಣಿಗೆ ಹಂತದಲ್ಲಿ.' },
    applicationMethods: ['fertigation', 'foliar_application', 'side_dressing'],
    restrictions: { en: 'Apply in separate fertigation tank/day from phosphates.', kn: 'ರಂಜಕ ಗೊಬ್ಬರಕ್ಕಿಂತ ಬೇರೆ ದಿನ ಅಥವಾ ಬೇರೆ ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ನೀಡಿ.' },
    storageGuidance: { en: 'Extremely hygroscopic; keep airtight.', kn: 'ಗಾಳಿಯಾಡದಂತೆ ಭದ್ರವಾಗಿ ಮುಚ್ಚಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear gloves and eye protection.', kn: 'ಕೈಗವಸು ಮತ್ತು ಕನ್ನಡಕ ಧರಿಸಿ.' },
    sourceReferences: ['FCO 1985', 'ICAR-IIHR Vegetable & Fruit Nutrition']
  },
  {
    fertilizerId: 'magnesium_sulphate',
    name: { en: 'Magnesium Sulphate (Epsom Salt 9.5% Mg + 12% S)', kn: 'ಮೆಗ್ನೀಸಿಯಂ ಸಲ್ಫೇಟ್ (9.5% Mg + 12% S)' },
    commonAliases: ['magnesium sulphate', 'magnesium sulfate', 'mgso4', 'epsom salt'],
    chemicalName: 'Magnesium Sulphate Heptahydrate (MgSO4·7H2O)',
    fertilizerCategory: 'secondary_micronutrient',
    grade: '9.5% Mg + 12% S',
    formulation: { en: 'Water-Soluble Crystalline Solid', kn: 'ನೀರಿನಲ್ಲಿ ಕರಗುವ ಸ್ಫಟಿಕ' },
    nutrientComposition: [
      { symbol: 'Mg', name: { en: 'Magnesium (Mg)', kn: 'ಮೆಗ್ನೀಸಿಯಂ (Mg)' }, value: 9.5, unit: '% w/w' },
      { symbol: 'S', name: { en: 'Sulphur (S)', kn: 'ಗಂಧಕ (S)' }, value: 12.0, unit: '% w/w' }
    ],
    primaryUses: { en: 'Corrects interveinal chlorosis (magnesium deficiency) in older leaves and boosts chlorophyll photosynthesis in banana, citrus, coffee, cotton, and vegetables.', kn: 'ಹಳೆಯ ಎಲೆಗಳ ನಾಳಗಳ ನಡುವೆ ಹಳದಿಯಾಗುವ ಮೆಗ್ನೀಸಿಯಂ ಕೊರತೆ ನಿವಾರಿಸಲು ಮತ್ತು ಪತ್ರಹರಿತ್ತು ಹೆಚ್ಚಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ.' },
    supportedCropCategories: ['fruits', 'vegetables', 'commercial', 'spices'],
    conditionalCropCategories: ['cereals', 'oilseeds'],
    restrictedCropsNote: { en: 'Do not mix with calcium nitrate in concentrated tank.', kn: 'ಕ್ಯಾಲ್ಸಿಯಂ ನೈಟ್ರೇಟ್ ಜೊತೆ ಬೆರೆಸಬೇಡಿ.' },
    growthStageRecommendations: { en: 'Vegetative to fruiting when Mg deficiency symptoms or soil deficiency exist.', kn: 'ಮೆಗ್ನೀಸಿಯಂ ಕೊರತೆ ಕಂಡುಬಂದಾಗ.' },
    applicationMethods: ['soil_incorporation', 'fertigation', 'foliar_application'],
    restrictions: { en: 'Follow soil test / foliar label concentration.', kn: 'ಮಣ್ಣು ಪರೀಕ್ಷೆ / ಲೇಬಲ್ ಪ್ರಮಾಣ ಪಾಲಿಸಿ.' },
    storageGuidance: { en: 'Keep dry.', kn: 'ಒಣ ಸ್ಥಳದಲ್ಲಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear gloves.', kn: 'ಕೈಗವಸು ಧರಿಸಿ.' },
    sourceReferences: ['FCO 1985', 'ICAR-IISS']
  },
  {
    fertilizerId: 'zinc_sulphate',
    name: { en: 'Zinc Sulphate (21% Zn + 10% S)', kn: 'ಜಿಂಕ್ ಸಲ್ಫೇಟ್ (ಸತು 21% Zn + 10% S)' },
    commonAliases: ['zinc sulphate', 'zinc sulfate', 'znso4', '21% zinc', '33% zinc'],
    chemicalName: 'Zinc Sulphate Heptahydrate / Monohydrate',
    fertilizerCategory: 'secondary_micronutrient',
    grade: '21% Zn + 10% S (or 33% Zn Monohydrate)',
    formulation: { en: 'Crystalline / Water-Soluble Powder', kn: 'ಸ್ಫಟಿಕ / ನೀರಿನಲ್ಲಿ ಕರಗುವ ಪುಡಿ' },
    nutrientComposition: [
      { symbol: 'Zn', name: { en: 'Zinc (Zn)', kn: 'ಸತು (Zn)' }, value: 21.0, unit: '% w/w' },
      { symbol: 'S', name: { en: 'Sulphur (S)', kn: 'ಗಂಧಕ (S)' }, value: 10.0, unit: '% w/w' }
    ],
    primaryUses: { en: 'Corrects zinc deficiency (Khaira disease in paddy, little leaf/rosetting in maize, citrus, and pulses); essential for auxin hormone & enzyme function.', kn: 'ಭತ್ತದ ಖೈರಾ ರೋಗ, ಮೆಕ್ಕೆಜೋಳ ಮತ್ತು ನಿಂಬೆ ಬೆಳೆಗಳಲ್ಲಿ ಸತು ಕೊರತೆ ನಿವಾರಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ.' },
    supportedCropCategories: ['cereals', 'millets', 'pulses', 'fruits', 'vegetables', 'oilseeds'],
    conditionalCropCategories: ['commercial', 'spices'],
    restrictedCropsNote: { en: 'NEVER mix zinc sulphate directly with phosphatic fertilizers (DAP/SSP) in the same band or tank — zinc precipitates as insoluble zinc phosphate!', kn: 'ಜಿಂಕ್ ಸಲ್ಫೇಟ್ ಅನ್ನು ರಂಜಕ ಗೊಬ್ಬರಗಳೊಂದಿಗೆ (DAP/SSP) ನೇರವಾಗಿ ಬೆರೆಸಬೇಡಿ.' },
    growthStageRecommendations: { en: 'Basal soil application separate from DAP, or foliar spray at 20–35 DAS.', kn: 'ಬುಡ ಗೊಬ್ಬರವಾಗಿ (DAP ಗಿಂತ ಪ್ರತ್ಯೇಕ) ಅಥವಾ 20–35 ದಿನಗಳಲ್ಲಿ ಎಲೆ ಸಿಂಪಡಣೆ.' },
    applicationMethods: ['basal_application', 'soil_incorporation', 'foliar_application'],
    restrictions: { en: 'For foliar spray, neutralize with lime or use chelated Zn-EDTA as per KVK/label instructions.', kn: 'ಎಲೆ ಸಿಂಪಡಣೆಗೆ ಲೇಬಲ್/KVK ಮಾರ್ಗದರ್ಶನ ಪಾಲಿಸಿ.' },
    storageGuidance: { en: 'Store in dry sealed bags.', kn: 'ಒಣ ಸ್ಥಳದಲ್ಲಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear gloves, mask, and goggles.', kn: 'ಕೈಗವಸು, ಮಾಸ್ಕ್ ಮತ್ತು ಕನ್ನಡಕ ಧರಿಸಿ.' },
    sourceReferences: ['FCO 1985 (Micronutrients)', 'ICAR-IIRR Rice Khaira Guide', 'UAS Bengaluru POP']
  },
  {
    fertilizerId: 'ferrous_sulphate',
    name: { en: 'Ferrous Sulphate (19% Fe + 10.5% S)', kn: 'ಫೆರಸ್ ಸಲ್ಫೇಟ್ (ಕಬ್ಬಿಣ 19% Fe)' },
    commonAliases: ['ferrous sulphate', 'iron sulphate', 'feso4', '19% fe'],
    chemicalName: 'Ferrous Sulphate Heptahydrate (FeSO4·7H2O)',
    fertilizerCategory: 'secondary_micronutrient',
    grade: '19% Fe + 10.5% S',
    formulation: { en: 'Crystalline Solid', kn: 'ಸ್ಫಟಿಕ ರೂಪ' },
    nutrientComposition: [
      { symbol: 'Fe', name: { en: 'Iron (Fe)', kn: 'ಕಬ್ಬಿಣ (Fe)' }, value: 19.0, unit: '% w/w' },
      { symbol: 'S', name: { en: 'Sulphur (S)', kn: 'ಗಂಧಕ (S)' }, value: 10.5, unit: '% w/w' }
    ],
    primaryUses: { en: 'Corrects iron-deficiency chlorosis (yellowing of young/new leaves with green veins) in calcareous/black soils (groundnut, sugarcane, citrus, sorghum).', kn: 'ಕಪ್ಪು ಮತ್ತು ಸುಣ್ಣಯುಕ್ತ ಮಣ್ಣಿನಲ್ಲಿ ಹೊಸ ಎಲೆಗಳು ಹಳದಿಯಾಗುವ ಕಬ್ಬಿಣಾಂಶ ಕೊರತೆ ನಿವಾರಿಸುತ್ತದೆ.' },
    supportedCropCategories: ['oilseeds', 'commercial', 'fruits', 'millets', 'vegetables'],
    conditionalCropCategories: ['cereals', 'pulses'],
    restrictedCropsNote: { en: 'In high-pH calcareous soils, foliar spray of FeSO4 (+ citric acid/chelated Fe-EDTA) works better than soil broadcasting.', kn: 'ಕ್ಷಾರೀಯ ಮಣ್ಣಿನಲ್ಲಿ ಮಣ್ಣಿಗೆ ಹಾಕುವುದಕ್ಕಿಂತ ಎಲೆ ಸಿಂಪಡಣೆ ಹೆಚ್ಚು ಪರಿಣಾಮಕಾರಿ.' },
    growthStageRecommendations: { en: 'Early vegetative stage when young-leaf chlorosis appears.', kn: 'ಹೊಸ ಎಲೆಗಳಲ್ಲಿ ಹಳದಿ ಲಕ್ಷಣ ಕಂಡುಬಂದಾಗ.' },
    applicationMethods: ['foliar_application', 'soil_incorporation'],
    restrictions: { en: 'Do not overspray in hot sun.', kn: 'ಬಿಸಿಲಿನಲ್ಲಿ ಸಿಂಪಡಿಸಬೇಡಿ.' },
    storageGuidance: { en: 'Store airtight to prevent oxidation.', kn: 'ಗಾಳಿಯಾಡದಂತೆ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear gloves and goggles; stains clothing.', kn: 'ಕೈಗವಸು ಮತ್ತು ಕನ್ನಡಕ ಧರಿಸಿ.' },
    sourceReferences: ['FCO 1985', 'UAS Dharwad Black Soil Iron Chlorosis POP']
  },
  {
    fertilizerId: 'boron_fertilizer',
    name: { en: 'Boron Fertilizer (Borax 10.5% B / Solubor 20% B)', kn: 'ಬೋರಾನ್ ಗೊಬ್ಬರ (ಬೋರಾಕ್ಸ್ 10.5% B / 20% B)' },
    commonAliases: ['borax', 'boron', 'solubor', 'disodium octaborate', '10.5% b', '20% b'],
    chemicalName: 'Sodium Tetraborate / Disodium Octaborate Tetrahydrate',
    fertilizerCategory: 'secondary_micronutrient',
    grade: '10.5% B (Soil) or 20% B (Foliar)',
    formulation: { en: 'Powder / Water-Soluble Powder', kn: 'ಪುಡಿ / ನೀರಿನಲ್ಲಿ ಕರಗುವ ಪುಡಿ' },
    nutrientComposition: [
      { symbol: 'B', name: { en: 'Boron (B)', kn: 'ಬೋರಾನ್ (B)' }, value: 10.5, unit: '% w/w (20% in Disodium Octaborate)' }
    ],
    primaryUses: { en: 'Improves pollination, pollen tube growth, seed set, and prevents hollow stem/cracked fruit in sunflower, groundnut, coconut, papaya, pomegranate, and cauliflower.', kn: 'ಪರಾಗಸ್ಪರ್ಶ, ಬೀಜ ಕಟ್ಟುವಿಕೆ ಮತ್ತು ತೆಂಗು, ಸೂರ್ಯಕಾಂತಿ, ದಾಳಿಂಬೆ, ಹೂಕೋಸಿನಲ್ಲಿ ಕಾಯಿ ಬಿರಿಯುವುದನ್ನು ತಡೆಯುತ್ತದೆ.' },
    supportedCropCategories: ['oilseeds', 'fruits', 'vegetables', 'commercial'],
    conditionalCropCategories: ['pulses', 'spices'],
    restrictedCropsNote: { en: 'VERY NARROW SAFETY MARGIN: Excess boron is toxic to crops (leaf tip burn), especially pulses and cereals. Never exceed soil-test-based dose.', kn: 'ಹೆಚ್ಚುವರಿ ಬೋರಾನ್ ಬೆಳೆಗಳಿಗೆ ವಿಷಕಾರಿ; ಮಣ್ಣು ಪರೀಕ್ಷೆ ಪ್ರಮಾಣ ಮೀರಬೇಡಿ.' },
    growthStageRecommendations: { en: 'Pre-flowering and bud/head initiation.', kn: 'ಹೂವು ಬಿಡುವ ಮುನ್ನ ಮತ್ತು ಮೊಗ್ಗು ಹಂತದಲ್ಲಿ.' },
    applicationMethods: ['soil_incorporation', 'foliar_application'],
    restrictions: { en: 'Use 20% B (Disodium Octaborate) for foliar spray; 10.5% B (Borax) for soil.', kn: 'ಸಿಂಪಡಣೆಗೆ 20% B ಮತ್ತು ಮಣ್ಣಿಗೆ 10.5% B ಬಳಸಿ.' },
    storageGuidance: { en: 'Keep dry and labelled.', kn: 'ಒಣ ಸ್ಥಳದಲ್ಲಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear gloves and mask; keep out of reach of children.', kn: 'ಮಕ್ಕಳಿಂದ ದೂರವಿಡಿ.' },
    sourceReferences: ['FCO 1985', 'ICAR-IIOR Sunflower & CPCRI Coconut POP']
  },
  {
    fertilizerId: 'copper_manganese_micronutrients',
    name: { en: 'Copper / Manganese / Micronutrient Mixture', kn: 'ತಾಮ್ರ / ಮ್ಯಾಂಗನೀಸ್ / ಲಘು ಪೋಷಕಾಂಶ ಮಿಶ್ರಣ' },
    commonAliases: ['copper sulphate', 'manganese sulphate', 'micronutrient mixture', 'trace elements'],
    chemicalName: 'Chelated / Sulphate Micronutrient Formulation',
    fertilizerCategory: 'secondary_micronutrient',
    grade: 'As per State FCO Grade (Cu / Mn / Multi-Micronutrient)',
    formulation: { en: 'Powder / Granular / Liquid Chelate', kn: 'ಪುಡಿ / ಹರಳು / ದ್ರವ' },
    nutrientComposition: [
      { symbol: 'Cu/Mn/Zn/Fe/B', name: { en: 'Declared Micronutrients (check label %)', kn: 'ಘೋಷಿತ ಲಘು ಪೋಷಕಾಂಶಗಳು' }, value: null, unit: 'Check label' }
    ],
    primaryUses: { en: 'Corrects specific diagnosed micronutrient deficiencies (Mn grey speck, Cu dieback, multi-micronutrient deficiency) verified by soil or leaf testing.', kn: 'ಮಣ್ಣು ಅಥವಾ ಎಲೆ ಪರೀಕ್ಷೆಯಿಂದ ದೃಢಪಟ್ಟ ಲಘು ಪೋಷಕಾಂಶಗಳ ಕೊರತೆಯನ್ನು ನೀಗಿಸುತ್ತದೆ.' },
    supportedCropCategories: ['fruits', 'vegetables', 'commercial', 'cereals', 'spices'],
    conditionalCropCategories: ['millets', 'pulses', 'oilseeds'],
    restrictedCropsNote: { en: 'Do not confuse nutritional Copper Sulphate fertilizer with Bordeaux fungicide prescriptions; apply only where deficiency is confirmed.', kn: 'ಕೊರತೆ ದೃಢಪಟ್ಟಾಗ ಮಾತ್ರ ಬಳಸಿ.' },
    growthStageRecommendations: { en: 'Vegetative to pre-flowering stage.', kn: 'ಸಸ್ಯಕ ಹಂತದಿಂದ ಹೂವು ಬಿಡುವ ಮುನ್ನ.' },
    applicationMethods: ['foliar_application', 'soil_incorporation', 'fertigation'],
    restrictions: { en: 'Always verify exact % on state-notified FCO label.', kn: 'ರಾಜ್ಯ FCO ಲೇಬಲ್ ಪರಿಶೀಲಿಸಿ.' },
    storageGuidance: { en: 'Store sealed in cool dry place.', kn: 'ಒಣ ಸ್ಥಳದಲ್ಲಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear gloves and eye protection.', kn: 'ಕೈಗವಸು ಮತ್ತು ಕನ್ನಡಕ ಧರಿಸಿ.' },
    sourceReferences: ['FCO 1985 (State-notified Micronutrient Mixtures)', 'Karnataka Dept. of Agriculture']
  },

  // 6. ORGANIC FERTILIZERS
  {
    fertilizerId: 'fym_compost',
    name: { en: 'Farmyard Manure (FYM) / Compost', kn: 'ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ (FYM) / ಕಾಂಪೋಸ್ಟ್' },
    commonAliases: ['farmyard manure', 'fym', 'compost', 'organic manure', 'city compost'],
    chemicalName: 'Decomposed Organic Matter',
    fertilizerCategory: 'organic',
    grade: 'Organic (Typical ~0.5–1.0% N, 0.2–0.5% P2O5, 0.5–1.0% K2O)',
    formulation: { en: 'Bulky Decomposed Organic Solid', kn: 'ಕಳಿತ ಸಾವಯವ ಗೊಬ್ಬರ' },
    nutrientComposition: [
      { symbol: 'OM', name: { en: 'Organic Carbon & Humus', kn: 'ಸಾವಯವ ಇಂಗಾಲ' }, value: 12, unit: '% min (FCO Compost)' },
      { symbol: 'NPK', name: { en: 'Slow-release Macro & Micro Nutrients', kn: 'ನಿಧಾನ ಬಿಡುಗಡೆ ಪೋಷಕಾಂಶಗಳು' }, value: null, unit: 'Variable (test lot)' }
    ],
    primaryUses: { en: 'Improves soil structure, water-holding capacity, beneficial microbial activity, and supplies slow-release nutrients across all crops.', kn: 'ಮಣ್ಣಿನ ಫಲವತ್ತತೆ, ನೀರು ಹಿಡಿದಿಡುವ ಶಕ್ತಿ ಮತ್ತು ಸೂಕ್ಷ್ಮಜೀವಿ ಚಟುವಟಿಕೆಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.' },
    supportedCropCategories: ['cereals', 'millets', 'pulses', 'oilseeds', 'vegetables', 'fruits', 'commercial', 'spices'],
    conditionalCropCategories: [],
    restrictedCropsNote: { en: 'Use ONLY well-decomposed FYM/compost; raw undecomposed manure attracts termites/white grubs and burns seedlings.', kn: 'ಚೆನ್ನಾಗಿ ಕಳಿತ ಗೊಬ್ಬರ ಮಾತ್ರ ಬಳಸಿ; ಹಸಿ ಗೊಬ್ಬರ ಗೆದ್ದಲು/ಬೇರು ಹುಳು ಆಕರ್ಷಿಸುತ್ತದೆ.' },
    growthStageRecommendations: { en: '2–3 weeks before sowing/transplanting during final ploughing.', kn: 'ಬಿತ್ತನೆಗೆ 2–3 ವಾರ ಮುನ್ನ ಕೊನೆಯ ಉಳುಮೆಯಲ್ಲಿ.' },
    applicationMethods: ['basal_application', 'soil_incorporation'],
    restrictions: { en: 'Not for foliar or drip systems.', kn: 'ಡ್ರಿಪ್ ಅಥವಾ ಸಿಂಪಡಣೆಗೆ ಅಲ್ಲ.' },
    storageGuidance: { en: 'Keep shaded under moisture-balanced compost pit/cover.', kn: 'ನೆರಳಿನಲ್ಲಿ ಕಾಂಪೋಸ್ಟ್ ಗುಂಡಿಯಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ.' },
    safetyPrecautions: { en: 'Wash hands after handling.', kn: 'ಬಳಸಿದ ನಂತರ ಕೈ ತೊಳೆಯಿರಿ.' },
    sourceReferences: ['FCO 1985 (Organic Fertilizers)', 'ICAR Organic Farming POP']
  },
  {
    fertilizerId: 'vermicompost',
    name: { en: 'Vermicompost', kn: 'ಎರೆಹುಳು ಗೊಬ್ಬರ (ವರ್ಮಿಕಾಂಪೋಸ್ಟ್)' },
    commonAliases: ['vermicompost', 'earthworm compost', 'vermi compost'],
    chemicalName: 'Earthworm-Processed Organic Manure',
    fertilizerCategory: 'organic',
    grade: 'Organic (FCO: ≥1.0% N, ≥0.8% P2O5, ≥0.8% K2O)',
    formulation: { en: 'Granular Humus-Rich Organic Solid', kn: 'ಸೂಕ್ಷ್ಮ ಹರಳು ಸಾವಯವ ಗೊಬ್ಬರ' },
    nutrientComposition: [
      { symbol: 'N', name: { en: 'Organic Nitrogen (N)', kn: 'ಸಾವಯವ ಸಾರಜನಕ' }, value: 1.0, unit: '% min (FCO)' },
      { symbol: 'OC', name: { en: 'Organic Carbon', kn: 'ಸಾವಯವ ಇಂಗಾಲ' }, value: 18.0, unit: '% min (FCO)' }
    ],
    primaryUses: { en: 'Rich in humus, plant-friendly microbes, and available nutrients; boosts nursery seedling vigour, soil aeration, and root growth.', kn: 'ಸಸಿ ಮಡಿ, ತರಕಾರಿ, ಹಣ್ಣು ಮತ್ತು ಎಲ್ಲಾ ಬೆಳೆಗಳಲ್ಲಿ ಬೇರಿನ ಬೆಳವಣಿಗೆ ಹಾಗೂ ಮಣ್ಣಿನ ಆರೋಗ್ಯವನ್ನು ವೃದ್ಧಿಸುತ್ತದೆ.' },
    supportedCropCategories: ['vegetables', 'fruits', 'spices', 'cereals', 'millets', 'pulses', 'oilseeds', 'commercial'],
    conditionalCropCategories: [],
    restrictedCropsNote: { en: 'Safe for all crops when moist, mature, and free of foul odour.', kn: 'ಎಲ್ಲಾ ಬೆಳೆಗಳಿಗೆ ಸುರಕ್ಷಿತ.' },
    growthStageRecommendations: { en: 'Nursery bed preparation, basal sowing, or ring application.', kn: 'ಸಸಿ ಮಡಿ, ಬಿತ್ತನೆ ಸಮಯ ಅಥವಾ ಬುಡದ ಸುತ್ತ.' },
    applicationMethods: ['basal_application', 'soil_incorporation', 'side_dressing'],
    restrictions: { en: 'Avoid drying completely in harsh sun before incorporating.', kn: 'ಬಿಸಿಲಿನಲ್ಲಿ ಸಂಪೂರ್ಣ ಒಣಗಲು ಬಿಡದೆ ಮಣ್ಣಿಗೆ ಸೇರಿಸಿ.' },
    storageGuidance: { en: 'Store in cool shaded area retaining ~30% moisture.', kn: 'ನೆರಳಿನ ತಂಪಾದ ಜಾಗದಲ್ಲಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wash hands after handling.', kn: 'ಬಳಸಿದ ನಂತರ ಕೈ ತೊಳೆಯಿರಿ.' },
    sourceReferences: ['FCO 1985 (Vermicompost Standard)', 'UAS Bengaluru Organic POP']
  },
  {
    fertilizerId: 'neem_cake_bone_meal',
    name: { en: 'Neem Cake / Bone Meal (Organic Cake & Meal)', kn: 'ಬೇವಿನ ಹಿಂಡಿ / ಎಲುಬಿನ ಪುಡಿ (ಸಾವಯವ ಗೊಬ್ಬರ)' },
    commonAliases: ['neem cake', 'neem khali', 'bone meal', 'steamed bone meal', 'karanj cake'],
    chemicalName: 'De-oiled Organic Seed Cake / Mineralized Bone Meal',
    fertilizerCategory: 'organic',
    grade: 'Organic Nitrogenous / Phosphatic Manure',
    formulation: { en: 'Flakes / Meal Powder', kn: 'ಹಿಂಡಿ / ಪುಡಿ' },
    nutrientComposition: [
      { symbol: 'N-P-K', name: { en: 'Organic N / P (varies: Neem Cake ~4-5% N; Bone Meal ~18-20% P2O5)', kn: 'ಸಾವಯವ N / P' }, value: null, unit: 'Check label' }
    ],
    primaryUses: { en: 'Neem cake provides slow-release organic N and helps suppress soil nematodes/nitrification loss; bone meal provides slow-release organic P and Ca.', kn: 'ಬೇವಿನ ಹಿಂಡಿ ನಿಧಾನ ಸಾರಜನಕ ಮತ್ತು ಮಣ್ಣಿನ ಜಂತುಹುಳು ನಿಯಂತ್ರಣಕ್ಕೆ ಸಹಕಾರಿ; ಎಲುಬಿನ ಪುಡಿ ರಂಜಕ ಮತ್ತು ಕ್ಯಾಲ್ಸಿಯಂ ನೀಡುತ್ತದೆ.' },
    supportedCropCategories: ['vegetables', 'fruits', 'spices', 'commercial', 'pulses', 'oilseeds'],
    conditionalCropCategories: ['cereals', 'millets'],
    restrictedCropsNote: { en: 'Incorporate into soil around root zone; check packet whether Neem Cake or Bone Meal.', kn: 'ಬೇರಿನ ವಲಯದ ಮಣ್ಣಿಗೆ ಸೇರಿಸಿ.' },
    growthStageRecommendations: { en: 'Basal or side-dressing.', kn: 'ಬಿತ್ತನೆ ಅಥವಾ ಬುಡದ ಸುತ್ತ.' },
    applicationMethods: ['basal_application', 'soil_incorporation', 'side_dressing'],
    restrictions: { en: 'Do not use as foliar spray.', kn: 'ಎಲೆ ಸಿಂಪಡಣೆಗೆ ಅಲ್ಲ.' },
    storageGuidance: { en: 'Store in dry rodent-proof bags.', kn: 'ಒಣ ಸ್ಥಳದಲ್ಲಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear gloves and dust mask.', kn: 'ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ.' },
    sourceReferences: ['FCO 1985', 'ICAR Organic POP']
  },

  // 7. BIOFERTILIZERS
  {
    fertilizerId: 'rhizobium_biofertilizer',
    name: { en: 'Rhizobium Biofertilizer', kn: 'ರೈಜೋಬಿಯಂ ಜೈವಿಕ ಗೊಬ್ಬರ' },
    commonAliases: ['rhizobium', 'rhizobia', 'rhizobium inoculant'],
    chemicalName: 'Live Symbiotic Nitrogen-Fixing Bacteria (Rhizobium spp.)',
    fertilizerCategory: 'biofertilizer',
    grade: 'Biofertilizer (FCO: ≥5×10^7 CFU/g carrier or ≥1×10^8 CFU/ml liquid)',
    formulation: { en: 'Carrier Powder (Lignite/Charcoal) or Liquid', kn: 'ಪುಡಿ ಅಥವಾ ದ್ರವ ರೂಪದ ಜೀವಾಣು ಗೊಬ್ಬರ' },
    nutrientComposition: [
      { symbol: 'N-Fix', name: { en: 'Biological Nitrogen Fixation (Symbiotic)', kn: 'ಜೈವಿಕ ಸಾರಜನಕ ಸ್ಥಿರೀಕರಣ' }, value: null, unit: 'CFU count on label' }
    ],
    primaryUses: { en: 'Forms root nodules in legumes/pulses to fix atmospheric nitrogen biologically, reducing synthetic urea requirement.', kn: 'ದ್ವಿದಳ ಧಾನ್ಯಗಳ ಬೇರುಗಳಲ್ಲಿ ಗಂಟುಗಳನ್ನು ನಿರ್ಮಿಸಿ ಗಾಳಿಯ ಸಾರಜನಕವನ್ನು ಬೆಳೆಗೆ ಒದಗಿಸುತ್ತದೆ.' },
    supportedCropCategories: ['pulses', 'oilseeds'],
    conditionalCropCategories: [],
    restrictedCropsNote: { en: 'ONLY effective for legumes/pulses (chickpea, red gram, green gram, black gram, cowpea, peas, groundnut, soybean). Does NOT fix nitrogen in cereals or millets!', kn: 'ದ್ವಿದಳ ಧಾನ್ಯಗಳು, ಶೇಂಗಾ ಮತ್ತು ಸೋಯಾಬೀನ್‌ಗೆ ಮಾತ್ರ ಪರಿಣಾಮಕಾರಿ; ಭತ್ತ/ರಾಗಿಗೆ ಉಪಯುಕ್ತವಲ್ಲ.' },
    growthStageRecommendations: { en: 'Seed inoculation immediately before sowing in shade.', kn: 'ಬಿತ್ತನೆಗೆ ಮುನ್ನ ನೆರಳಿನಲ್ಲಿ ಬೀಜೋಪಚಾರ.' },
    applicationMethods: ['seed_inoculation', 'soil_incorporation'],
    restrictions: { en: 'NEVER mix live biofertilizers directly with chemical fungicides/insecticides or chemical fertilizers! Check expiry date on packet.', kn: 'ರಾಸಾಯನಿಕ ಕೀಟನಾಶಕ ಅಥವಾ ರಾಸಾಯನಿಕ ಗೊಬ್ಬರಗಳೊಂದಿಗೆ ನೇರವಾಗಿ ಬೆರೆಸಬೇಡಿ; ಅವಧಿ ದಿನಾಂಕ ಪರಿಶೀಲಿಸಿ.' },
    storageGuidance: { en: 'Store in cool shaded place (<30°C); avoid direct sunlight.', kn: 'ತಂಪಾದ ನೆರಳಿನಲ್ಲಿ ಇಡಿ; ಬಿಸಿಲಿಗೆ ಒಡ್ಡಬೇಡಿ.' },
    safetyPrecautions: { en: 'Wash hands after seed inoculation.', kn: 'ಬಳಸಿದ ನಂತರ ಕೈ ತೊಳೆಯಿರಿ.' },
    sourceReferences: ['FCO 1985 (Biofertilizers)', 'ICAR-IIPR & UAS Bengaluru Biofertilizer Lab']
  },
  {
    fertilizerId: 'azotobacter_azospirillum',
    name: { en: 'Azotobacter / Azospirillum Biofertilizer', kn: 'ಅಜೋಟೋಬ್ಯಾಕ್ಟರ್ / ಅಜೋಸ್ಪೈರಿಲಂ ಜೈವಿಕ ಗೊಬ್ಬರ' },
    commonAliases: ['azotobacter', 'azospirillum', 'nitrogen fixing biofertilizer'],
    chemicalName: 'Free-Living / Associative N-Fixing Bacteria',
    fertilizerCategory: 'biofertilizer',
    grade: 'Biofertilizer (FCO CFU standard)',
    formulation: { en: 'Carrier Powder or Liquid', kn: 'ಪುಡಿ ಅಥವಾ ದ್ರವ' },
    nutrientComposition: [
      { symbol: 'N-Fix', name: { en: 'Associative Biological N Fixation', kn: 'ಜೈವಿಕ ಸಾರಜನಕ ಸ್ಥಿರೀಕರಣ' }, value: null, unit: 'CFU count on label' }
    ],
    primaryUses: { en: 'Fixes atmospheric nitrogen in the rhizosphere of non-legume crops (cereals, millets, vegetables, cotton, sugarcane) and produces natural root-promoting compounds.', kn: 'ದ್ವಿದಳೇತರ ಬೆಳೆಗಳಾದ ಭತ್ತ, ರಾಗಿ, ಜೋಳ, ತರಕಾರಿ ಮತ್ತು ಕಬ್ಬಿನ ಬೇರಿನ ವಲಯದಲ್ಲಿ ಸಾರಜನಕ ಸ್ಥಿರೀಕರಿಸುತ್ತದೆ.' },
    supportedCropCategories: ['cereals', 'millets', 'vegetables', 'commercial', 'fruits', 'spices'],
    conditionalCropCategories: ['oilseeds'],
    restrictedCropsNote: { en: 'Do not mix directly with chemical fertilizers or pesticides; apply 10–15 days apart from chemical seed treatment.', kn: 'ರಾಸಾಯನಿಕಗಳೊಂದಿಗೆ ನೇರವಾಗಿ ಬೆರೆಸಬೇಡಿ.' },
    growthStageRecommendations: { en: 'Seed treatment, seedling root dip, or soil application with FYM.', kn: 'ಬೀಜೋಪಚಾರ, ಸಸಿ ಬೇರು ಅದ್ದುವುದು ಅಥವಾ ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರದ ಜೊತೆ ಮಣ್ಣಿಗೆ.' },
    applicationMethods: ['seed_inoculation', 'soil_incorporation'],
    restrictions: { en: 'Check expiry date; heat kills live bacteria.', kn: 'ಅವಧಿ ದಿನಾಂಕ ಪರಿಶೀಲಿಸಿ; ಬಿಸಿಲಿನಲ್ಲಿ ಇಡಬೇಡಿ.' },
    storageGuidance: { en: 'Store below 30°C in shade.', kn: 'ನೆರಳಿನಲ್ಲಿ ತಂಪಾಗಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wash hands after use.', kn: 'ಕೈ ತೊಳೆಯಿರಿ.' },
    sourceReferences: ['FCO 1985 (Biofertilizers)', 'UAS Bengaluru Biofertilizer Unit']
  },
  {
    fertilizerId: 'psb_ksb_mycorrhiza',
    name: { en: 'PSB / KSB / Mycorrhizal Biofertilizer', kn: 'PSB / KSB / ಮೈಕೋರೈಜಾ ಜೈವಿಕ ಗೊಬ್ಬರ' },
    commonAliases: ['psb', 'phosphate solubilizing bacteria', 'ksb', 'potash mobilizing', 'mycorrhiza', 'vam'],
    chemicalName: 'Phosphate/Potash Solubilizing Microbes or Arbuscular Mycorrhizal Fungi',
    fertilizerCategory: 'biofertilizer',
    grade: 'Biofertilizer (FCO CFU / Spore standard)',
    formulation: { en: 'Powder / Granular / Liquid', kn: 'ಪುಡಿ / ಹರಳು / ದ್ರವ' },
    nutrientComposition: [
      { symbol: 'Bio-P/K', name: { en: 'Solubilizes Fixed Soil Phosphorus / Potash', kn: 'ಮಣ್ಣಿನಲ್ಲಿರುವ ರಂಜಕ/ಪೊಟ್ಯಾಶ್ ಲಭ್ಯವಾಗಿಸುತ್ತದೆ' }, value: null, unit: 'CFU / Spores on label' }
    ],
    primaryUses: { en: 'Solubilizes unavailable fixed soil phosphorus/potassium into plant-available forms and expands root absorption area (Mycorrhiza).', kn: 'ಮಣ್ಣಿನಲ್ಲಿ ಬಂಧಿತವಾಗಿರುವ ರಂಜಕ ಮತ್ತು ಪೊಟ್ಯಾಶ್ ಅನ್ನು ಬೆಳೆಗಳಿಗೆ ಲಭ್ಯವಾಗುವಂತೆ ಮಾಡುತ್ತದೆ.' },
    supportedCropCategories: ['cereals', 'millets', 'pulses', 'oilseeds', 'vegetables', 'fruits', 'commercial', 'spices'],
    conditionalCropCategories: [],
    restrictedCropsNote: { en: 'Requires organic matter/moisture in soil for microbes to establish; do not mix directly with chemical fungicides.', kn: 'ಮಣ್ಣಿನಲ್ಲಿ ತೇವಾಂಶ ಮತ್ತು ಸಾವಯವ ಪದಾರ್ಥ ಇರಬೇಕು; ಶಿಲೀಂಧ್ರನಾಶಕಗಳೊಂದಿಗೆ ಬೆರೆಸಬೇಡಿ.' },
    growthStageRecommendations: { en: 'At sowing/planting mixed with compost/FYM or seedling root dip.', kn: 'ಬಿತ್ತನೆ/ನಾಟಿ ಸಮಯದಲ್ಲಿ ಕಾಂಪೋಸ್ಟ್ ಜೊತೆ ಮಣ್ಣಿಗೆ.' },
    applicationMethods: ['seed_inoculation', 'soil_incorporation', 'basal_application'],
    restrictions: { en: 'Check expiry date.', kn: 'ಅವಧಿ ದಿನಾಂಕ ಪರಿಶೀಲಿಸಿ.' },
    storageGuidance: { en: 'Cool shaded place.', kn: 'ತಂಪಾದ ನೆರಳಿನಲ್ಲಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wash hands after handling.', kn: 'ಕೈ ತೊಳೆಯಿರಿ.' },
    sourceReferences: ['FCO 1985 (Biofertilizers)', 'ICAR-IISS']
  },

  // 8. SPECIALTY FERTILIZERS (NANO & LIQUID)
  {
    fertilizerId: 'nano_urea_liquid',
    name: { en: 'Nano Urea (Liquid 4% N)', kn: 'ನ್ಯಾನೋ ಯೂರಿಯಾ (ದ್ರವ 4% ಸಾರಜನಕ)' },
    commonAliases: ['nano urea', 'iffco nano urea', 'liquid nano urea', '4% n nano'],
    chemicalName: 'Nano-structured Nitrogen (4.0% w/v N)',
    fertilizerCategory: 'specialty',
    grade: '4.0% w/v Nitrogen (40,000 ppm N)',
    formulation: { en: 'Liquid Foliar Nano-Suspension (Bottle)', kn: 'ಎಲೆ ಸಿಂಪಡಣೆಯ ದ್ರವ ನ್ಯಾನೋ ಗೊಬ್ಬರ' },
    nutrientComposition: [
      { symbol: 'N', name: { en: 'Total Nitrogen (N)', kn: 'ಸಾರಜನಕ (N)' }, value: 4.0, unit: '% w/v (40 g/L)', form: 'Nano-nitrogen' }
    ],
    primaryUses: {
      en: 'Foliar nitrogen supplement during active vegetative and pre-flowering stages to support leaf photosynthesis and reduce top-dressed granular urea.',
      kn: 'ಬೆಳೆಯ ಸಕ್ರಿಯ ಬೆಳವಣಿಗೆ ಮತ್ತು ಹೂವು ಬಿಡುವ ಮುನ್ನ ಎಲೆಗಳ ಮೂಲಕ ಸಾರಜನಕ ಪೂರೈಸಲು ಬಳಸಲಾಗುತ್ತದೆ.'
    },
    supportedCropCategories: ['cereals', 'millets', 'vegetables', 'oilseeds', 'commercial', 'fruits', 'spices'],
    conditionalCropCategories: ['pulses'],
    restrictedCropsNote: {
      en: 'ONLY for foliar spraying on standing crop foliage! Do NOT replace basal nitrogen or basal DAP completely — follow ICAR/KVK split guidelines.',
      kn: 'ಬೆಳೆದ ಎಲೆಗಳ ಮೇಲೆ ಸಿಂಪಡಿಸಲು ಮಾತ್ರ! ಬಿತ್ತನೆ ಸಮಯದ ಬುಡ ಗೊಬ್ಬರವನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ಬದಲಾಯಿಸುವುದಿಲ್ಲ.'
    },
    growthStageRecommendations: {
      en: '1st spray at active tillering/branching (30–35 DAS); 2nd spray 20–25 days later / pre-flowering.',
      kn: 'ಮೊದಲ ಸಿಂಪಡಣೆ 30–35 ದಿನಗಳಲ್ಲಿ; ಎರಡನೇ ಸಿಂಪಡಣೆ 20–25 ದಿನಗಳ ನಂತರ / ಹೂವು ಬಿಡುವ ಮುನ್ನ.'
    },
    applicationMethods: ['foliar_application'],
    restrictions: {
      en: 'Do NOT apply to bare soil before germination. Shake bottle well; spray in morning/evening hours avoiding rain within 12 hours.',
      kn: 'ಬರಿ ಮಣ್ಣಿಗೆ ಹಾಕಬೇಡಿ. ಬಾಟಲಿಯನ್ನು ಚೆನ್ನಾಗಿ ಕುಲುಕಿ ಬೆಳಿಗ್ಗೆ/ಸಂಜೆ ಸಿಂಪಡಿಸಿ.'
    },
    storageGuidance: { en: 'Store in cool dry place away from direct sunlight; protect from freezing.', kn: 'ಬಿಸಿಲಿನಿಂದ ದೂರವಿರುವ ತಂಪಾದ ಜಾಗದಲ್ಲಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear gloves and mask during foliar spraying; shake well before dilution.', kn: 'ಸಿಂಪಡಿಸುವಾಗ ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ.' },
    sourceReferences: ['FCO 1985 (Nano Nitrogen Notification)', 'ICAR / IFFCO Technical Guidelines']
  },
  {
    fertilizerId: 'nano_dap_liquid',
    name: { en: 'Nano DAP (Liquid 8% N + 16% P2O5)', kn: 'ನ್ಯಾನೋ ಡಿಎಪಿ (ದ್ರವ 8% N + 16% P2O5)' },
    commonAliases: ['nano dap', 'iffco nano dap', 'liquid nano dap'],
    chemicalName: 'Nano-structured Nitrogen & Phosphorus (8% N + 16% P2O5 w/v)',
    fertilizerCategory: 'specialty',
    grade: '8.0% N + 16.0% P2O5 (% w/v)',
    formulation: { en: 'Liquid Nano-Suspension (Bottle)', kn: 'ದ್ರವ ನ್ಯಾನೋ ಗೊಬ್ಬರ' },
    nutrientComposition: [
      { symbol: 'N', name: { en: 'Nitrogen (N)', kn: 'ಸಾರಜನಕ (N)' }, value: 8.0, unit: '% w/v (80 g/L)' },
      { symbol: 'P2O5', name: { en: 'Phosphate (as P2O5)', kn: 'ರಂಜಕ (P2O5)' }, value: 16.0, unit: '% w/v (160 g/L)' }
    ],
    primaryUses: {
      en: 'Liquid nano-nutrient for seed/seedling root treatment and early foliar supplementation to support root establishment and vegetative vigour.',
      kn: 'ಬೀಜ/ಸಸಿ ಬೇರು ಉಪಚಾರ ಮತ್ತು ಆರಂಭಿಕ ಎಲೆ ಸಿಂಪಡಣೆ ಮೂಲಕ ಬೇರು ಮತ್ತು ಬೆಳೆ ಬೆಳವಣಿಗೆಗೆ ನೆರವಾಗುತ್ತದೆ.'
    },
    supportedCropCategories: ['cereals', 'millets', 'pulses', 'oilseeds', 'vegetables', 'commercial', 'spices'],
    conditionalCropCategories: ['fruits'],
    restrictedCropsNote: {
      en: 'Different from granular DAP (18-46-0): used via seed treatment, seedling root dip, or foliar spray — NOT broadcast as dry soil granules.',
      kn: 'ಹರಳು DAP (18-46-0) ಗಿಂತ ಭಿನ್ನವಾಗಿದೆ; ಬೀಜೋಪಚಾರ ಅಥವಾ ಎಲೆ ಸಿಂಪಡಣೆಗೆ ಮಾತ್ರ ಬಳಸಿ.'
    },
    growthStageRecommendations: { en: 'Seed treatment / root dip at planting, plus foliar spray at 25–30 DAS if recommended.', kn: 'ಬಿತ್ತನೆ ಸಮಯದಲ್ಲಿ ಬೀಜೋಪಚಾರ ಮತ್ತು 25–30 ದಿನಗಳಲ್ಲಿ ಎಲೆ ಸಿಂಪಡಣೆ.' },
    applicationMethods: ['seed_inoculation', 'foliar_application'],
    restrictions: { en: 'Do not confuse with granular DAP soil application rates; follow official label.', kn: 'ಹರಳು DAP ಪ್ರಮಾಣದೊಂದಿಗೆ ಗೊಂದಲ ಮಾಡಿಕೊಳ್ಳಬೇಡಿ.' },
    storageGuidance: { en: 'Store in cool place away from direct sun.', kn: 'ನೆರಳಿನಲ್ಲಿ ತಂಪಾಗಿ ಇಡಿ.' },
    safetyPrecautions: { en: 'Wear gloves and mask; shake well before use.', kn: 'ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ.' },
    sourceReferences: ['FCO 1985 (Nano DAP Notification)', 'ICAR / IFFCO Technical Guidelines']
  }
];

module.exports = {
  FERTILIZER_CATEGORIES,
  FERTILIZER_RECORDS
};
