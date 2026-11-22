/**
 * AgroGuide Comprehensive Crop Protection, Pest & Disease Knowledge Database
 * Scientifically verified against ICAR, CIBRC (Central Insecticide Board), UAS Bangalore & Dharwad Package of Practices.
 * Covers 75+ Indian crops across all 9 agricultural categories.
 */

const cropsData = require('./crops');

// Canonical Problem Types
const PROBLEM_TYPES = [
  { id: 'all', name: { en: 'All Problems', kn: 'ಎಲ್ಲಾ ಸಮಸ್ಯೆಗಳು' }, emoji: '🔍' },
  { id: 'pest', name: { en: 'Insect Pests', kn: 'ಕೀಟ ಬಾಧೆ' }, emoji: '🐛' },
  { id: 'mite', name: { en: 'Mites & Nematodes', kn: 'ನುಸಿ & ನೆಮಟೋಡ್' }, emoji: '🕷️' },
  { id: 'disease', name: { en: 'Diseases (Fungal/Bacterial/Viral)', kn: 'ರೋಗಗಳು (ಶಿಲೀಂಧ್ರ/ಬ್ಯಾಕ್ಟೀರಿಯಾ/ವೈರಸ್)' }, emoji: '🍂' },
  { id: 'nutrient', name: { en: 'Nutrient Deficiencies', kn: 'ಪೋಷಕಾಂಶಗಳ ಕೊರತೆ' }, emoji: '🧪' },
  { id: 'weed', name: { en: 'Weed Infestations', kn: 'ಕಳೆ ಬಾಧೆ' }, emoji: '🌿' },
  { id: 'environmental', name: { en: 'Environmental & Water Stress', kn: 'ಪರಿಸರ / ನೀರಿನ ಒತ್ತಡ' }, emoji: '☀️' },
  { id: 'other', name: { en: 'Other / Unknown Issues', kn: 'ಇತರೆ / ಅಪರಿಚಿತ ಸಮಸ್ಯೆಗಳು' }, emoji: '❓' }
];

// Canonical Growth Stages
const GROWTH_STAGES = [
  { id: 'seedling', name: { en: 'Seedling / Nursery', kn: 'ಸಸಿ / ನರ್ಸರಿ ಹಂತ' }, emoji: '🌱' },
  { id: 'vegetative', name: { en: 'Vegetative Growth / Tillering', kn: 'ಕವಲೊಡೆಯುವಿಕೆ / ಬೆಳವಣಿಗೆ ಹಂತ' }, emoji: '🌿' },
  { id: 'flowering', name: { en: 'Flowering / Bloom', kn: 'ಹೂವಾಡುವ ಹಂತ' }, emoji: '🌸' },
  { id: 'fruiting', name: { en: 'Fruiting / Pod Formation / Boll Development', kn: 'ಕಾಯಿ / ಕಾಳು ಕಟ್ಟುವ ಹಂತ' }, emoji: '🍈' },
  { id: 'maturity', name: { en: 'Maturity / Ripening', kn: 'ಬಲಿಯುವ / ಹಣ್ಣಾಗುವ ಹಂತ' }, emoji: '🌾' },
  { id: 'harvest', name: { en: 'Harvest / Post-Harvest', kn: 'ಕೊಯ್ಲು ಹಂತ' }, emoji: '🧺' }
];

// Universal Abiotic & Nutritional Disorders available across all crops
const UNIVERSAL_DISORDERS = [
  {
    id: 'disorder_nitrogen_def',
    name: { en: 'Nitrogen (N) Deficiency', kn: 'ಸಾರಜನಕ ಕೊರತೆ' },
    type: 'nutrient',
    scientificName: 'Abiotic Nutrient Deficiency (Macronutrient N)',
    growthStages: ['seedling', 'vegetative', 'flowering'],
    symptoms: {
      en: 'Uniform chlorosis/yellowing starting from older lower leaves progressing upwards; stunted growth and thin stems.',
      kn: 'ಕೆಳಗಿನ ಹಳೆಯ ಎಲೆಗಳು ಸಂಪೂರ್ಣ ಹಳದಿಯಾಗುವುದು, ಗಿಡದ ಬೆಳವಣಿಗೆ ಕುಂಠಿತವಾಗಿ ಕಾಂಡ ತೆಳುವಾಗುವುದು.'
    },
    damageCharacteristics: {
      en: 'Reduced tillering, pale foliage, early maturity with drastically lower grain/fruit yields.',
      kn: 'ಕಡಿಮೆ ಕವಲುಗಳು, ತೆಳು ಹಸಿರು ಬಣ್ಣ, ಅವಧಿಗೆ ಮುನ್ನವೇ ಮಾಗುವಿಕೆ ಮತ್ತು ಇಳುವರಿ ಕುಸಿತ.'
    },
    likelyCauses: {
      en: 'Sandy light soils with high leaching, waterlogged anaerobic root zones, insufficient basal organic manure.',
      kn: 'ಮರಳು ಮಿಶ್ರಿತ ಮಣ್ಣು, ನೀರು ನಿಲ್ಲುವ ಗದ್ದೆಗಳು ಅಥವಾ ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರದ ಕೊರತೆ.'
    },
    severity: 'medium',
    season: { en: 'All seasons, especially post heavy rainfall spells', kn: 'ಎಲ್ಲಾ ಹಂಗಾಮುಗಳು, ವಿಶೇಷವಾಗಿ ಭಾರಿ ಮಳೆಯ ನಂತರ' },
    immediateAction: {
      en: 'Foliar spray of 1-2% Urea (10-20 g/L) or dissolved DAP for rapid uptake.',
      kn: 'ತಕ್ಷಣದ ಪರಿಹಾರಕ್ಕಾಗಿ ಶೇ.1-2 ರ ಯೂರಿಯಾ ದ್ರಾವಣವನ್ನು (10-20 ಗ್ರಾಂ/ಲೀಟರ್) ಸಿಂಪಡಿಸಿ.'
    },
    ipm: {
      cultural: { en: 'Incorporate 10 tonnes FYM/acre; practice split nitrogen application in 3 splits.', kn: 'ಎಕರೆಗೆ 10 ಟನ್ ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ ಸೇರಿಸಿ; ಯೂರಿಯಾವನ್ನು 3 ಕಂತುಗಳಲ್ಲಿ ನೀಡಿ.' },
      mechanical: { en: 'Weed out competing grasses and broadleaf weeds.', kn: 'ಕಳೆಗಳನ್ನು ನಿಯಮಿತವಾಗಿ ಕೀಳುವ ಮೂಲಕ ಸ್ಪರ್ಧೆ ತಡೆಯಿರಿ.' },
      biological: { en: 'Inoculate with Azotobacter / Azospirillum bio-fertilizers @ 2 kg/acre.', kn: 'ಅಜೋಟೋಬ್ಯಾಕ್ಟರ್ ಅಥವಾ ಅಜೋಸ್ಪೈರಿಲಂ ಜೈವಿಕ ಗೊಬ್ಬರ ನೀಡಿ.' },
      organic: { en: 'Apply Jeevamrutha (200 L/acre) or enriched vermicompost top dressing.', kn: 'ಜೀವಾಮೃತ (200 ಲೀಟರ್/ಎಕರೆ) ಅಥವಾ ಎರೆಹುಳು ಗೊಬ್ಬರ ನೀಡಿ.' },
      chemical: { en: 'Apply soil test recommended Urea/CAN in moist soil condition.', kn: 'ಮಣ್ಣು ಪರೀಕ್ಷೆ ಆಧಾರಿತ ಯೂರಿಯಾ ಗೊಬ್ಬರವನ್ನು ತೇವಾಂಶವಿದ್ದಾಗ ನೀಡಿ.' },
      threshold: { en: 'SPAD chlorophyll reading < 35 or visible leaf pale chlorosis.', kn: 'ಎಲೆಗಳಲ್ಲಿ ಹಸಿರು ಕೊರತೆ ಕಂಡುಬಂದ ತಕ್ಷಣ.' }
    },
    verifiedPesticides: [],
    source: 'ICAR-Indian Institute of Soil Science / UAS Bangalore Soil Fertility Guide',
    verifiedDate: '2026'
  },
  {
    id: 'disorder_zinc_def',
    name: { en: 'Zinc (Zn) Micronutrient Deficiency (Khaira)', kn: 'ಸತುವು (ಜಿಂಕ್) ಕೊರತೆ' },
    type: 'nutrient',
    scientificName: 'Micronutrient Deficiency (Zn)',
    growthStages: ['seedling', 'vegetative'],
    symptoms: {
      en: 'Bronze or reddish-brown blotches on third/fourth leaves; bleached midribs ("white bud" in maize); rosetting of leaves.',
      kn: 'ಎಲೆಗಳ ಮಧ್ಯ ನರ ಬಿಳಿಯಾಗುವುದು ಮತ್ತು ಎಲೆಗಳ ಮೇಲೆ ತಾಮ್ರ ಅಥವಾ ಕೆಂಪು-ಕಂದು ಬಣ್ಣದ ಚುಕ್ಕೆಗಳು ಕಾಣಿಸಿಕೊಳ್ಳುವುದು.'
    },
    damageCharacteristics: {
      en: 'Interveinal bleaching, shortened internodes resulting in bush-like stunted appearance.',
      kn: 'ಕಣ್ಣು ಕವಲುಗಳ ಬೆಳವಣಿಗೆ ನಿಂತು ಗಿಡ ಗಿಡ್ಡವಾಗಿ ಪೊದೆಯಂತಾಗುವುದು.'
    },
    likelyCauses: {
      en: 'High soil pH (>7.5), intensive cropping with excessive phosphorus fertilizers tying up soil zinc.',
      kn: 'ಅತಿಯಾದ ಸುಣ್ಣ ಅಥವಾ ರಂಜಕದ (DAP) ಅತಿಯಾದ ಬಳಕೆಯಿಂದ ಸತುವು ಲಭ್ಯವಾಗದಿರುವುದು.'
    },
    severity: 'medium',
    season: { en: 'Kharif and Rabi in alkaline or calcareous soils', kn: 'ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು' },
    immediateAction: {
      en: 'Foliar spray of 0.5% Zinc Sulphate heptahydrate (5 g/L) + 0.25% slaked lime (2.5 g/L).',
      kn: '5 ಗ್ರಾಂ ಜಿಂಕ್ ಸಲ್ಫೇಟ್ ಮತ್ತು 2.5 ಗ್ರಾಂ ಸುಣ್ಣದ ತಿಳಿನೀರನ್ನು ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.'
    },
    ipm: {
      cultural: { en: 'Soil application of 10-15 kg Zinc Sulphate per acre during final land preparation.', kn: 'ಕೊನೆಯ ಉಳುಮೆಯ ಸಮಯದಲ್ಲಿ ಎಕರೆಗೆ 10-15 ಕೆಜಿ ಜಿಂಕ್ ಸಲ್ಫೇಟ್ ಮಣ್ಣಿಗೆ ಸೇರಿಸಿ.' },
      mechanical: { en: 'Avoid mixing Zinc Sulphate directly with Phosphatic fertilizers (DAP).', kn: 'ಜಿಂಕ್ ಮತ್ತು ಡಿಎಪಿಯನ್ನು ಎಂದಿಗೂ ಒಟ್ಟಿಗೆ ಬೆರೆಸಿ ಹಾಕಬೇಡಿ.' },
      biological: { en: 'Apply Zinc Solubilizing Bacteria (ZSB) bio-inoculant @ 2 kg/acre.', kn: 'ಜಿಂಕ್ ಕರಗಿಸುವ ಜೀವಾಣುಗಳನ್ನು (ZSB) ಬಳಸಿ.' },
      organic: { en: 'Enriched compost with zinc application ensures gradual chelated availability.', kn: 'ಕಾಂಪೋಸ್ಟ್ ಗೊಬ್ಬರದೊಂದಿಗೆ ಬೆರೆಸಿ ನೀಡಿ.' },
      chemical: { en: 'Chelated Zinc (Zn-EDTA 12%) foliar spray @ 1 g/L for rapid symptom recovery.', kn: 'ಜಿಂಕ್ ಇಡಿಟಿಎ (Zn-EDTA 12%) 1 ಗ್ರಾಂ/ಲೀಟರ್ ಸಿಂಪಡಿಸಿ.' },
      threshold: { en: 'Soil DTPA-extractable Zinc < 0.6 ppm or visible midrib bleaching.', kn: 'ಮಣ್ಣಿನಲ್ಲಿ ಜಿಂಕ್ ಪ್ರಮಾಣ 0.6 ಪಿಪಿಎಂ ಗಿಂತ ಕಡಿಮೆಯಿದ್ದಾಗ.' }
    },
    verifiedPesticides: [],
    source: 'ICAR Package of Practices / Directorate of Micronutrient Research',
    verifiedDate: '2026'
  },
  {
    id: 'disorder_waterlogging',
    name: { en: 'Waterlogging & Root Asphyxiation Stress', kn: 'ಜೌಗು ಮತ್ತು ಬೇರು ಉಸಿರುಗಟ್ಟುವಿಕೆ ಸಮಸ್ಯೆ' },
    type: 'environmental',
    scientificName: 'Soil Anoxia / Hypoxia Root Stress',
    growthStages: ['seedling', 'vegetative', 'flowering', 'fruiting'],
    symptoms: {
      en: 'Drooping/wilting of healthy green leaves despite wet soil; yellowing of lower foliage; root blackening and decay.',
      kn: 'ಮಣ್ಣಿನಲ್ಲಿ ನೀರಿದ್ದರೂ ಗಿಡ ಬಾಡುವುದು, ಎಲೆಗಳು ಹಳದಿಯಾಗುವುದು ಮತ್ತು ಬೇರುಗಳು ಕಪ್ಪಾಗಿ ಕೊಳೆಯುವುದು.'
    },
    damageCharacteristics: {
      en: 'Lack of oxygen in root zone halts nutrient uptake; ethylene buildup causes leaf epinasty and premature flower/fruit drop.',
      kn: 'ಬೇರುಗಳಿಗೆ ಆಮ್ಲಜನಕ ಸಿಗದೆ ಪೋಷಕಾಂಶ ಹೀರುವಿಕೆ ನಿಲ್ಲುವುದು ಮತ್ತು ಹೂ-ಪಿಂಚು ಉದುರುವುದು.'
    },
    likelyCauses: {
      en: 'Inadequate drainage, heavy clay soils, continuous excessive irrigation or flash unseasonal floods.',
      kn: 'ಬಸಿಗಾಲುವೆ ಇಲ್ಲದಿರುವುದು, ಜೇಡಿ ಮಣ್ಣಿನಲ್ಲಿ ನೀರು ನಿಲ್ಲುವುದು ಅಥವಾ ಅತಿಯಾದ ಮಳೆ.'
    },
    severity: 'high',
    season: { en: 'Monsoon season / Heavy rain spells', kn: 'ಮುಂಗಾರು ಮಳೆಗಾಲ' },
    immediateAction: {
      en: 'Immediately dig trenches/drainage channels to remove stagnant surface water within 24 hours.',
      kn: 'ತಕ್ಷಣ ಬಸಿಗಾಲುವೆಗಳನ್ನು ತೋಡಿ 24 ಗಂಟೆಗಳ ಒಳಗೆ ನಿಂತ ನೀರನ್ನು ಹೊರಹಾಕಿ.'
    },
    ipm: {
      cultural: { en: 'Raise planting beds or practice broad bed and furrow (BBF) in clay soils.', kn: 'ಏರುಮಡಿ ಪದ್ಧತಿ ಅಥವಾ ಸಾಲು ಬಸಿಗಾಲುವೆಗಳನ್ನು ನಿರ್ಮಿಸಿ.' },
      mechanical: { en: 'Open cross-channels at every 20-30 meters along the slope.', kn: 'ಹೊಲದ ಇಳಿಜಾರಿಗೆ ತಕ್ಕಂತೆ ಬಸಿ ಕಾಲುವೆ ತೆರೆಯಿರಿ.' },
      biological: { en: 'Drench root zone with Trichoderma harzianum (5 g/L) post drainage to prevent Phytophthora/Pythium rot.', kn: 'ನೀರು ಸರಿದ ನಂತರ ಬೇರು ಕೊಳೆತ ತಡೆಯಲು ಟ್ರೈಕೋಡರ್ಮಾ ದ್ರಾವಣವನ್ನು ಬುಡಕ್ಕೆ ಸುರಿಯಿರಿ.' },
      organic: { en: 'Apply fermented sea-weed extract foliar spray @ 2 ml/L after drainage to revive root vigor.', kn: 'ಬೇರುಗಳ ಚೇತರಿಕೆಗೆ ಸಮುದ್ರ ಪಾಚಿ ಕಷಾಯ ಸಿಂಪಡಿಸಿ.' },
      chemical: { en: 'Copper Oxychloride 50% WP @ 2.5 g/L root drench if damping-off or root rot begins.', kn: 'ಶಿಲೀಂಧ್ರ ಕೊಳೆತ ತಡೆಯಲು ಕಾಪರ್ ಆಕ್ಸಿಕ್ಲೋರೈಡ್ 2.5 ಗ್ರಾಂ/ಲೀ ಬುಡಕ್ಕೆ ಸುರಿಯಿರಿ.' },
      threshold: { en: 'Standing water exceeding 12 hours.', kn: '12 ಗಂಟೆಗಳಿಗಿಂತ ಹೆಚ್ಚು ಕಾಲ ನೀರು ನಿಂತಾಗ.' }
    },
    verifiedPesticides: [],
    source: 'ICAR Central Soil Salinity and Drainage Institute',
    verifiedDate: '2026'
  }
];

module.exports = {
  PROBLEM_TYPES,
  GROWTH_STAGES,
  UNIVERSAL_DISORDERS
};
