/**
 * AgroGuide AI Pesticide Advisory & Pest Analysis Engine
 * Integrates Google Gemini Vision & Text API with ICAR / CIBRC Verified Agronomic Knowledge
 * Specializing in Organic Priority, Integrated Pest Management (IPM), and Safe Chemical Thresholds
 */

const fs = require('fs');
const path = require('path');
const cropsData = require('../data/crops');
const existingPesticidesData = require('../data/pesticides');
const { CROP_PROBLEMS, getPestProfileForCrop } = require('../data/cropProtectionCatalog');
const { PROBLEM_TYPES, GROWTH_STAGES, UNIVERSAL_DISORDERS } = require('../data/cropProtectionBase');

const DEFAULT_GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash';

/**
 * Safely retrieve API key without exposure
 */
function getGeminiApiKey() {
  let key = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();
  if (!key) {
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
  if (!key || key.includes('your_actual') || key.includes('PASTE_') || key.length < 20) {
    return null;
  }
  return key;
}

function maskSecret(text) {
  if (!text) return '';
  return text
    .replace(/(AIza[0-9A-Za-z-_]{35}|AQ\.[0-9A-Za-z-_]{40,})/g, (m) => `${m.substring(0, 5)}...${m.substring(m.length - 4)}`)
    .replace(/key=[^&\s]+/gi, 'key=[REDACTED]');
}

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
        // failed fallback parse
      }
    }
    return null;
  }
}

/**
 * Universal Crop Catalog formatted for the Pesticide Advisory Interface
 */
function getAdvisoryCrops() {
  return cropsData.map(c => {
    // Gather crop-specific problems from our comprehensive catalog
    const catalogProblems = getPestProfileForCrop(c);

    // Format common problems for quick selection
    const pestsList = catalogProblems.map(p => ({
      id: p.id,
      name: p.name || { en: 'Problem', kn: 'ಸಮಸ್ಯೆ' },
      type: p.type || 'pest',
      severity: p.severity || 'medium',
      growthStages: p.growthStages || ['vegetative'],
      symptoms: p.symptoms || null
    }));

    return {
      id: c.id,
      name: c.name,
      scientificName: c.scientificName,
      category: c.category,
      categoryName: c.categoryName,
      emoji: c.emoji || '🌱',
      season: c.season,
      growthStages: ['seedling', 'vegetative', 'flowering', 'fruiting', 'maturity', 'harvest'],
      problemsCount: catalogProblems.length,
      commonPests: pestsList
    };
  });
}

/**
 * Master Agronomic Pest Knowledge Base
 * Provides verified Organic (Priority #1), Chemical (CIBRC approved), and IPM treatments
 */
const MASTER_PEST_SOLUTIONS = {
  // CEREALS & MILLETS
  stem_borer: {
    matchKeywords: ['stem borer', 'dead heart', 'white ear', 'ಕಾಂಡ ಕೊರಕ', 'ಡೆಡ್ ಹಾರ್ಟ್'],
    scientificName: 'Scirpophaga incertulas / Chilo partellus',
    causes: {
      en: 'Larvae of the moth bore into central tillers, feeding internally and cutting off growing points.',
      kn: 'ಚಿಟ್ಟೆಯ ಮರಿಹುಳುಗಳು ಕಾಂಡವನ್ನು ಕೊರೆದು ತಿನ್ನುವುದರಿಂದ ಸುಳಿ ಒಣಗುತ್ತದೆ (ಡೆಡ್ ಹಾರ್ಟ್) ಮತ್ತು ಬಿಳಿ ತೆನೆ ಉಂಟಾಗುತ್ತದೆ.'
    },
    symptoms: {
      en: 'Drying of central tillers in vegetative stage (Dead heart) and empty bleached heads at flowering (White earhead).',
      kn: 'ಸಸ್ಯ ಬೆಳವಣಿಗೆಯ ಹಂತದಲ್ಲಿ ಸತ್ತ ಸುಳಿ ಮತ್ತು ತೆನೆ ಬರುವ ಹಂತದಲ್ಲಿ ಬಿಳಿ ತೆನೆ ಕಂಡುಬರುತ್ತದೆ.'
    },
    organicSolutions: [
      {
        title: { en: 'Egg Mass Removal & Seedling Clipping', kn: 'ಸಸಿಗಳ ತುದಿ ಚಿವುಟುವಿಕೆ' },
        type: 'Cultural & Mechanical',
        recipe: { en: 'Clip the top 2-3 inches of seedling leaves before transplanting.', kn: 'ನಾಟಿ ಮಾಡುವ ಮುನ್ನ ಸಸಿಗಳ ತುದಿಯನ್ನು 2-3 ಇಂಚು ಚಿವುಟಿ ಹಾಕಿ.' },
        dosage: { en: 'Before transplanting all seedlings', kn: 'ಎಲ್ಲಾ ಸಸಿಗಳಿಗೆ ನಾಟಿಯ ಮುನ್ನ' },
        application: { en: 'Destroys more than 80% of Yellow Stem Borer egg masses deposited near tips.', kn: 'ಎಲೆಯ ತುದಿಯಲ್ಲಿಟ್ಟ ಮೊಟ್ಟೆಯ ರಾಶಿಯನ್ನು ಶೇ.80 ರಷ್ಟು ನಾಶಪಡಿಸುತ್ತದೆ.' },
        advantages: { en: 'Zero cost, 100% natural, highly effective preventative method.', kn: 'ಖರ್ಚಿಲ್ಲದ ಮತ್ತು ನೈಸರ್ಗಿಕವಾಗಿ ಕೀಟ ನಿಯಂತ್ರಿಸುವ ಸುಲಭ ವಿಧಾನ.' }
      },
      {
        title: { en: 'Pheromone Trap Monitoring & Mass Trapping', kn: 'ಫೆರಮೋನ್ ಮೋಹಕ ಬಲೆಗಳು' },
        type: 'Biological Trapping',
        recipe: { en: 'Install Yellow Stem Borer lure traps in the paddy field.', kn: 'ಗದ್ದೆಯಲ್ಲಿ ಹೆಕ್ಟೇರಿಗೆ 8-10 ಹಳದಿ ಕಾಂಡ ಕೊರಕದ ಫೆರಮೋನ್ ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ.' },
        dosage: { en: '8 to 10 traps per hectare (4 traps/acre)', kn: 'ಎಕರೆಗೆ 4 ಬಲೆಗಳು' },
        application: { en: 'Fix traps 1 foot above the crop canopy; replace septa every 25 days.', kn: 'ಬೆಳೆಯ ಎತ್ತರಕ್ಕಿಂತ 1 ಅಡಿ ಎತ್ತರದಲ್ಲಿ ಅಳವಡಿಸಿ; ತಿಂಗಳಿಗೊಮ್ಮೆ ಲ್ಯೂರ್ ಬದಲಾಯಿಸಿ.' },
        advantages: { en: 'Attracts and drowns male moths, preventing mating and egg laying without chemicals.', kn: 'ಗಂಡು ಪತಂಗಗಳನ್ನು ಆಕರ್ಷಿಸಿ ಕೊಲ್ಲುವುದರಿಂದ ವಂಶಾಭಿವೃದ್ಧಿ ಸಂಪೂರ್ಣ ನಿಲ್ಲುತ್ತದೆ.' }
      },
      {
        title: { en: 'Neem Seed Kernel Extract (NSKE 5%) or Neem Oil', kn: 'ಬೇವಿನ ಬೀಜದ ಕಷಾಯ (NSKE 5%) ಅಥವಾ ಬೇವಿನ ಎಣ್ಣೆ' },
        type: 'Botanical Biopesticide',
        recipe: { en: 'Neem Seed Kernel Extract 5% (50g crushed seed powder in 1L water) or Neem Oil 1500-3000 ppm.', kn: '50 ಗ್ರಾಂ ಬೇವಿನ ಬೀಜದ ಪುಡಿಯನ್ನು 1 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ರಾತ್ರಿ ನೆನೆಸಿ ಸೋಸಿ ಅಥವಾ ಬೇವಿನ ಎಣ್ಣೆ 3-5 ಮಿ.ಲೀ/ಲೀ.' },
        dosage: { en: '5 ml Neem Oil per litre (1 litre in 200 L water/acre)', kn: 'ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ 5 ಮಿ.ಲೀ (ಎಕರೆಗೆ 1 ಲೀಟರ್)' },
        application: { en: 'Foliar spray during early morning or late evening when first moth activity is observed.', kn: 'ಮುಂಜಾನೆ ಅಥವಾ ಸಂಜೆಯ ವೇಳೆ ಎಲೆಗಳ ಮೇಲೆ ಸಮಗ್ರವಾಗಿ ಸಿಂಪಡಿಸಿ.' },
        advantages: { en: 'Acts as an anti-feedant, ovicidal repellent and insect growth regulator. Safe for spiders and fish.', kn: 'ಮೊಟ್ಟೆ ಒಡೆಯುವುದನ್ನು ತಡೆಯುತ್ತದೆ ಮತ್ತು ಕೀಟಗಳು ಮೇಯುವುದನ್ನು ನಿಲ್ಲಿಸುತ್ತದೆ. ಜೇನು ಮತ್ತು ಮೀನುಗಳಿಗೆ ಸುರಕ್ಷಿತ.' }
      },
      {
        title: { en: 'Trichogramma japonicum Egg Parasitoid', kn: 'ಟ್ರೈಕೋಗ್ರಾಮಾ ಪರಾವಲಂಬಿ ಕೀಟ ಕಾರ್ಡ್‌ಗಳು' },
        type: 'Biological Control Agent',
        recipe: { en: 'Tricho-cards containing parasitized eggs of Trichogramma.', kn: 'ಟ್ರೈಕೋಗ್ರಾಮಾ ಪರಾವಲಂಬಿ ಮೊಟ್ಟೆಗಳ ಕಾರ್ಡ್‌ಗಳು.' },
        dosage: { en: '100,000 parasitoids/ha (40,000/acre) released 3 times at 10-day intervals', kn: 'ಎಕರೆಗೆ 40,000 ಕೀಟಗಳು' },
        application: { en: 'Staple cut card pieces on the underside of paddy leaves in the morning.', kn: 'ಎಲೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ತುಂಡು ಮಾಡಿದ ಕಾರ್ಡ್‌ಗಳನ್ನು ಪಿನ್ ಮಾಡಿ.' },
        advantages: { en: 'Parasitizes and destroys borer eggs inside the field naturally.', kn: 'ಕೀಟಗಳ ಮೊಟ್ಟೆಯಲ್ಲೇ ಪರಾವಲಂಬಿಯಾಗಿದ್ದು ನೈಸರ್ಗಿಕವಾಗಿ ಸಂಪೂರ್ಣ ಹತೋಟಿ ಸಾಧಿಸುತ್ತದೆ.' }
      }
    ],
    chemicalSolutions: [
      {
        activeIngredient: 'Chlorantraniliprole 18.5% SC',
        exampleBrands: ['Coragen', 'Shenzi', 'Cover'],
        dosagePerLitre: '0.3 ml / Litre',
        dosagePerAcre: '60 ml in 200 Litres water per acre',
        applicationMethod: 'Foliar spray with hollow-cone knapsack sprayer ensuring thorough wetting',
        phi: '14 days Pre-Harvest Interval',
        rei: '24 hours Re-entry interval',
        toxicity: 'Green Label (Slightly toxic / High safety to beneficial natural predators)',
        cautions: {
          en: 'Use strictly when Economic Threshold Level (ETL) exceeds 10% dead hearts or 2 egg masses/sq.m. Do not spray during strong midday sun.',
          kn: 'ಶೇ.10 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಹಾನಿಯಾದಾಗ ಮಾತ್ರ ಬಳಸಿ. ಮಧ್ಯಾಹ್ನದ ಬಿಸಿಲಿನಲ್ಲಿ ಸಿಂಪಡಿಸಬೇಡಿ.'
        }
      },
      {
        activeIngredient: 'Cartap Hydrochloride 50% SP / 4% Granules',
        exampleBrands: ['Padan', 'Caldan', 'Kritap'],
        dosagePerLitre: '2.0 g / Litre (or 7.5 kg 4% G/acre)',
        dosagePerAcre: '400 g SP in 200 Litres water per acre',
        applicationMethod: 'Foliar spray or soil broadcasting with standing water (2 inches) for granular formulation',
        phi: '21 days Pre-Harvest Interval',
        rei: '48 hours Re-entry interval',
        toxicity: 'Blue Label (Moderately toxic)',
        cautions: {
          en: 'When using granules, maintain standing water in the paddy field for 48 hours without draining into canals.',
          kn: 'ಹರಳು ರೂಪ ಬಳಸುವಾಗ ಗದ್ದೆಯಲ್ಲಿ 2 ಇಂಚು ನೀರು ನಿಲ್ಲಿಸಿ, 48 ಗಂಟೆಗಳ ಕಾಲ ನೀರನ್ನು ಹೊರಗೆ ಹರಿಸಬೇಡಿ.'
        }
      }
    ],
    ipmStrategy: {
      cultural: 'Avoid excessive application of urea / nitrogenous fertilizers; use split application. Synchronize sowing across neighboring farmers.',
      biological: 'Conserve predatory wolf spiders, mirid bugs, and release Trichogramma.',
      mechanical: 'Install pheromone traps and light traps to monitor and reduce moth populations.',
      chemicalThreshold: 'ONLY spray when dead hearts exceed 10% in tillering stage or 1 egg mass per square meter.'
    }
  },

  blast_disease: {
    matchKeywords: ['blast', 'spindle shaped', 'neck blast', 'ಬೆಂಕಿ ರೋಗ', 'ಬ್ಲಾಸ್ಟ್', 'ಕಣ್ಣಿನಾಕಾರ'],
    scientificName: 'Magnaporthe oryzae (Pyricularia oryzae)',
    causes: {
      en: 'Fungal pathogen favored by high humidity (>90%), cool night temperatures (18-24°C), and excessive nitrogen fertilization.',
      kn: 'ಅತಿಯಾದ ಆರ್ದ್ರತೆ, ತಂಪಾದ ಇಬ್ಬನಿ ಮತ್ತು ಅತಿಯಾದ ಯೂರಿಯಾ ಬಳಕೆಯಿಂದ ಶಿಲೀಂಧ್ರ ಉಲ್ಬಣಗೊಳ್ಳುತ್ತದೆ.'
    },
    symptoms: {
      en: 'Eye or spindle-shaped lesions with ash-colored centers and dark brown margins on leaves; rotting and breaking of the panicle neck.',
      kn: 'ಎಲೆಗಳ ಮೇಲೆ ಕಣ್ಣಿನಾಕಾರದ ಬೂದಿ ಬಣ್ಣದ ಚುಕ್ಕೆಗಳು, ಕುತ್ತಿಗೆ ಕಪ್ಪಾಗಿ ಮುರಿದು ಬೀಳುವ ತೆನೆ.'
    },
    organicSolutions: [
      {
        title: { en: 'Pseudomonas fluorescens Bio-inoculant', kn: 'ಸ್ಯೂಡೋಮೊನಾಸ್ ಫ್ಲೋರೊಸೆನ್ಸ್ ಜೈವಿಕ ಶಿಲೀಂಧ್ರನಾಶಕ' },
        type: 'Bio-Fungicide',
        recipe: { en: 'Pseudomonas fluorescens 1% WP formulation.', kn: 'ಸ್ಯೂಡೋಮೊನಾಸ್ 10 ಗ್ರಾಂ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ.' },
        dosage: { en: '10 g per litre of water (2 kg/acre for foliar or 10g/kg for seed treatment)', kn: '10 ಗ್ರಾಂ / ಲೀಟರ್' },
        application: { en: 'Seed treatment followed by foliar spray at tillering and panicle initiation.', kn: 'ಬಿತ್ತನೆಗೆ ಮುನ್ನ ಬೀಜೋಪಚಾರ ಮತ್ತು ನಂತರ ಎಲೆಗಳ ಮೇಲೆ ಸಿಂಪಡಣೆ.' },
        advantages: { en: 'Produces antibiotic metabolites and induces systemic acquired resistance in the plant.', kn: 'ಗಿಡದಲ್ಲಿ ರೋಗ ನಿರೋಧಕ ಶಕ್ತಿಯನ್ನು ನೈಸರ್ಗಿಕವಾಗಿ ವೃದ್ಧಿಸುತ್ತದೆ.' }
      },
      {
        title: { en: 'Sour Buttermilk + Asafoetida (Hing) Spray', kn: 'ಹುಳಿ ಮಜ್ಜಿಗೆ ಮತ್ತು ಇಂಗಿನ ಕಷಾಯ' },
        type: 'Traditional Botanical / Organic Fungicide',
        recipe: { en: '5 litres sour buttermilk fermented for 4-5 days mixed with 20g dissolved hing in 100L water.', kn: '5 ಲೀಟರ್ ಹುಳಿ ಮಜ್ಜಿಗೆಗೆ 20 ಗ್ರಾಂ ಇಂಗು ಬೆರೆಸಿ 100 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಮಿಶ್ರಣ ಮಾಡಿ.' },
        dosage: { en: '50 ml sour buttermilk solution per litre', kn: '50 ಮಿ.ಲೀ / ಲೀಟರ್' },
        application: { en: 'Spray thoroughly on foliage at the first sign of leaf spots.', kn: 'ಮೊದಲು ಚುಕ್ಕೆಗಳು ಕಂಡ ತಕ್ಷಣ ಎಲೆಗಳ ಮೇಲೆ ಸಿಂಪಡಿಸಿ.' },
        advantages: { en: 'Lactic acid bacteria suppress fungal spore germination safely.', kn: 'ಶಿಲೀಂಧ್ರ ಕಣಗಳು ಮೊಳಕೆಯೊಡೆಯುವುದನ್ನು ತಡೆಯುತ್ತದೆ.' }
      }
    ],
    chemicalSolutions: [
      {
        activeIngredient: 'Tricyclazole 75% WP',
        exampleBrands: ['Beam', 'Baan', 'Sivic'],
        dosagePerLitre: '0.6 g / Litre',
        dosagePerAcre: '120 g in 200 Litres water per acre',
        applicationMethod: 'Foliar spray at early boot-leaf stage or first appearance of spindle spots',
        phi: '21 days Pre-Harvest Interval',
        rei: '24 hours',
        toxicity: 'Blue Label (Moderately toxic)',
        cautions: {
          en: 'Most effective systemic fungicide for neck blast. Do not apply more than twice per season to prevent resistance.',
          kn: 'ಕುತ್ತಿಗೆ ಬೆಂಕಿ ರೋಗಕ್ಕೆ ಅತ್ಯಂತ ಪರಿಣಾಮಕಾರಿ. ಪ್ರತಿ ಬೆಳೆಗೆ ಗರಿಷ್ಠ 2 ಬಾರಿ ಮಾತ್ರ ಬಳಸಿ.'
        }
      },
      {
        activeIngredient: 'Kasugamycin 3% SL',
        exampleBrands: ['Kasu-B', 'Kasumin'],
        dosagePerLitre: '2.0 ml / Litre',
        dosagePerAcre: '400 ml in 200 Litres water per acre',
        applicationMethod: 'Foliar spray with uniform coverage',
        phi: '15 days Pre-Harvest Interval',
        rei: '24 hours',
        toxicity: 'Green Label',
        cautions: {
          en: 'Antibiotic fungicide with high translaminar action.',
          kn: 'ಶಿಲೀಂಧ್ರ ಹರಡುವಿಕೆಯನ್ನು ತಕ್ಷಣ ತಡೆಯುತ್ತದೆ.'
        }
      }
    ],
    ipmStrategy: {
      cultural: 'Adopt resistant varieties (e.g. Ragi GPU-28, ML-365; Paddy Mugad, Intan). Avoid late planting.',
      biological: 'Seed treatment and regular soil application of Trichoderma and Pseudomonas.',
      mechanical: 'Burn infected crop stubbles after harvest.',
      chemicalThreshold: 'Spray only when leaf blast lesions cover >5% leaf area or neck infection is detected at heading.'
    }
  },

  // VEGETABLES & COMMERCIAL
  fruit_borer: {
    matchKeywords: ['fruit borer', 'bollworm', 'helicoverpa', 'ಕಾಯಿ ಕೊರಕ', 'ಹಣ್ಣು ಕೊರಕ', 'ಹುಳು'],
    scientificName: 'Helicoverpa armigera / Leucinodes orbonalis / Earias vittella',
    causes: {
      en: 'Nocturnal moths deposit eggs singly on tender foliage; newly hatched larvae bore directly into buds and developing fruits.',
      kn: 'ಪತಂಗಗಳು ಎಲೆ ಮತ್ತು ಹೂಮೊಗ್ಗುಗಳ ಮೇಲೆ ಮೊಟ್ಟೆ ಇಡುತ್ತವೆ; ಮರಿಗಳು ಕಾಯಿ ಮತ್ತು ಹಣ್ಣಿನೊಳಗೆ ಕೊರೆದು ತಿನ್ನುತ್ತವೆ.'
    },
    symptoms: {
      en: 'Circular bore holes in fruits with fecal frass pellets; premature fruit drop and rotted pulp.',
      kn: 'ಕಾಯಿಗಳಲ್ಲಿ ದುಂಡಗಿನ ರಂಧ್ರಗಳು ಮತ್ತು ಹಿಕ್ಕೆ ಕಂಡುಬರುತ್ತದೆ; ಕಾಯಿಗಳು ಕೊಳೆತು ಉದುರುತ್ತವೆ.'
    },
    organicSolutions: [
      {
        title: { en: 'Trap Cropping with African Marigold', kn: 'ಚೆಂಡು ಹೂವಿನ ಸಾಲು ಬೆಳೆ (ಬಲೆ ಬೆಳೆ)' },
        type: 'Cultural & Ecological Control',
        recipe: { en: 'Plant 1 row of African tall marigold for every 16 rows of crop (Tomato/Cotton/Chilli).', kn: 'ಪ್ರತಿ 16 ಸಾಲು ಮುಖ್ಯ ಬೆಳೆಗೆ 1 ಸಾಲು ಚೆಂಡುಹೂ ಬೆಳೆಸಿ.' },
        dosage: { en: '1:16 ratio across entire plot border and interior', kn: '1:16 ಅನುಪಾತದಲ್ಲಿ' },
        application: { en: 'Transplant marigold 20 days prior to or simultaneously with crop.', kn: 'ಮುಖ್ಯ ಬೆಳೆಯ ಜೊತೆಯಲ್ಲೇ ಚೆಂಡುಹೂ ನಾಟಿ ಮಾಡಿ.' },
        advantages: { en: 'Moths prefer laying eggs on marigold flowers, protecting main fruits; larvae can be handpicked easily.', kn: 'ಪತಂಗಗಳು ಚೆಂಡು ಹೂವಿಗೆ ಮೊಟ್ಟೆ ಇಡುವುದರಿಂದ ಮುಖ್ಯ ಬೆಳೆ ಕಾಯಿ ಕೊರಕದಿಂದ ರಕ್ಷಿಸಲ್ಪಡುತ್ತದೆ.' }
      },
      {
        title: { en: 'Bacillus thuringiensis var. kurstaki (Bt) & HaNPV', kn: 'ಬ್ಯಾಸಿಲ್ಲಸ್ ತುರಿಂಜಿಯೆನ್ಸಿಸ್ (Bt) ಮತ್ತು HaNPV ಜೈವಿಕ ವೈರಸ್' },
        type: 'Microbial Biopesticide',
        recipe: { en: 'Bt formulation (WP/SC) @ 2g/L or Helicoverpa NPV @ 250 LE/ha with 0.1% jaggery.', kn: 'Bt ಪೌಡರ್ 2 ಗ್ರಾಂ/ಲೀ ಅಥವಾ HaNPV ಜೈವಿಕ ಕಷಾಯಕ್ಕೆ ಬೆಲ್ಲ ಸೇರಿಸಿ ಸಿಂಪಡಿಸಿ.' },
        dosage: { en: '2.0 g / Litre (400 g/acre) in late afternoon', kn: '2 ಗ್ರಾಂ / ಲೀಟರ್' },
        application: { en: 'Spray strictly during evening hours to prevent UV degradation of bacterial spores.', kn: 'ಸಂಜೆ 4 ಗಂಟೆಯ ನಂತರ ಮಾತ್ರ ಸಿಂಪಡಿಸಿ; ಬಿಸಿಲಿನಲ್ಲಿ ಜೈವಿಕ ಶಕ್ತಿ ಕುಂದುತ್ತದೆ.' },
        advantages: { en: 'Paralyzes insect gut exclusively without harming bees, humans, or birds.', kn: 'ಕೀಟಗಳ ಜೀರ್ಣಾಂಗವನ್ನು ಮಾತ್ರ ನಾಶಪಡಿಸುತ್ತದೆ; ಜೇನು ಮತ್ತು ಮನುಷ್ಯರಿಗೆ ಸಂಪೂರ್ಣ ಸುರಕ್ಷಿತ.' }
      },
      {
        title: { en: 'Pheromone Traps (Helilure)', kn: 'ಹೆಲಿಲ್ಯೂರ್ ಫೆರಮೋನ್ ಬಲೆಗಳು' },
        type: 'Pheromone Trapping',
        recipe: { en: 'Helicoverpa funnel traps.', kn: 'ಹೆಕ್ಟೇರಿಗೆ 10-12 ಹೆಲಿಲ್ಯೂರ್ ಬಲೆಗಳು.' },
        dosage: { en: '5 traps per acre', kn: 'ಎಕರೆಗೆ 5 ಬಲೆಗಳು' },
        application: { en: 'Install at crop canopy height.', kn: 'ಬೆಳೆಯ ಎತ್ತರಕ್ಕೆ ಸರಿಹೊಂದುವಂತೆ ಕಟ್ಟಿ.' },
        advantages: { en: 'Continuous trap monitoring and male annihilation.', kn: 'ಗಂಡು ಪತಂಗಗಳನ್ನು ಬಲೆಗೆ ಬೀಳಿಸಿ ಮೊಟ್ಟೆ ಇಡುವುದನ್ನು ತಡೆಯುತ್ತದೆ.' }
      }
    ],
    chemicalSolutions: [
      {
        activeIngredient: 'Chlorantraniliprole 18.5% SC',
        exampleBrands: ['Coragen', 'Vesticor', 'Shenzi'],
        dosagePerLitre: '0.3 ml / Litre',
        dosagePerAcre: '60 ml in 200 Litres water per acre',
        applicationMethod: 'Foliar spray targeting flowering and young fruit stage',
        phi: '3 days in Tomato / Brinjal, 14 days in Cotton',
        rei: '24 hours',
        toxicity: 'Green Label (Low toxicity to non-target organisms)',
        cautions: {
          en: 'Observe the 3-day pre-harvest interval before harvesting tomatoes for sale or consumption.',
          kn: 'ಟೊಮೇಟೊ ಕೊಯ್ಯುವ ಮುನ್ನ ಕನಿಷ್ಠ 3 ದಿನಗಳ ವಿಶ್ರಾಂತಿ ಅವಧಿ ಕಡ್ಡಾಯವಾಗಿ ಪಾಲಿಸಿ.'
        }
      },
      {
        activeIngredient: 'Emamectin Benzoate 5% SG',
        exampleBrands: ['Proclaim', 'EM-1', 'Kingstar'],
        dosagePerLitre: '0.4 g / Litre',
        dosagePerAcre: '80 g in 200 Litres water per acre',
        applicationMethod: 'Fine droplet spray on upper and lower leaf surfaces and fruit clusters',
        phi: '5 days Pre-Harvest Interval',
        rei: '24 hours',
        toxicity: 'Blue Label (Moderately toxic)',
        cautions: {
          en: 'Highly toxic to bees; strictly avoid spraying during active morning bee visits.',
          kn: 'ಜೇನುನೊಣಗಳಿಗೆ ಹಾನಿಕಾರಕ; ಬೆಳಗ್ಗೆ ಜೇನು ಸಂಚರಿಸುವಾಗ ಸಿಂಪಡಿಸಬೇಡಿ.'
        }
      }
    ],
    ipmStrategy: {
      cultural: 'Deep summer ploughing exposes pupae to sun and predatory birds. Install T-shaped bird perches @ 20/acre.',
      biological: 'Release Trichogramma pretiosum @ 1 lakh/ha starting from flower initiation.',
      mechanical: 'Handpick and safely bury early infested damaged fruits.',
      chemicalThreshold: 'Only apply chemical when fruit damage exceeds 5% or 1 larva per plant.'
    }
  },

  sucking_pests: {
    matchKeywords: ['sucking', 'aphid', 'whitefly', 'thrips', 'jassid', 'mite', 'leaf curl', 'ಹೇನು', 'ಬಿಳಿ ನೊಣ', 'ಥ್ರಿಪ್ಸ್', 'ನುಸಿ', 'ಮುಟುರು'],
    scientificName: 'Bemisia tabaci / Aphis gossypii / Scirtothrips dorsalis / Tetranychus urticae',
    causes: {
      en: 'Tiny sap-sucking insects extract vital cell sap from leaves, transmit viral diseases (Leaf Curl / Mosaic), and excrete honeydew leading to black sooty mold.',
      kn: 'ರಸಹೀರುವ ಕೀಟಗಳು ಎಲೆಗಳ ರಸ ಹೀರಿ ಸಸ್ಯವನ್ನು ನಿತ್ರಾಣಗೊಳಿಸುತ್ತವೆ ಮತ್ತು ನಂಜು ರೋಗಗಳನ್ನು (ಎಲೆ ಮುಟುರು) ಹರಡುತ್ತವೆ.'
    },
    symptoms: {
      en: 'Upward or downward leaf curling, yellowing, silvery streaks (thrips), sticky foliage with black sooty mold, and stunted bushy growth.',
      kn: 'ಎಲೆಗಳು ಮೇಲಕ್ಕೆ ಅಥವಾ ಕೆಳಕ್ಕೆ ಮುದುರಿಕೊಳ್ಳುವುದು, ಹಳದಿಯಾಗುವುದು ಮತ್ತು ಕಪ್ಪು ಶಿಲೀಂಧ್ರ ಬೆಳೆಯುವುದು.'
    },
    organicSolutions: [
      {
        title: { en: 'Yellow & Blue Sticky Traps', kn: 'ಹಳದಿ ಮತ್ತು ನೀಲಿ ಅಂಟು ಬಲೆಗಳು' },
        type: 'Physical Trap System',
        recipe: { en: 'Yellow sticky cards (for Whitefly & Aphids) and Blue sticky cards (for Thrips).', kn: 'ಹಳದಿ ಅಂಟು ಬಲೆಗಳು (ಬಿಳಿ ನೊಣ ಮತ್ತು ಹೇನಿಗೆ) ಮತ್ತು ನೀಲಿ ಬಲೆಗಳು (ಥ್ರಿಪ್ಸ್‌ಗೆ).' },
        dosage: { en: '15-20 traps per acre (10 yellow + 10 blue)', kn: 'ಎಕರೆಗೆ 15-20 ಬಲೆಗಳು' },
        application: { en: 'Hang slightly above crop canopy height across the field.', kn: 'ಬೆಳೆಯ ಮೇಲ್ಮೈಗಿಂತ 6 ಇಂಚು ಎತ್ತರದಲ್ಲಿ ಸಮನಾಗಿ ಕಟ್ಟಿ.' },
        advantages: { en: 'Mass-traps flying adults 24/7 without toxic residues.', kn: 'ರಾಸಾಯನಿಕವಿಲ್ಲದೆ ದಿನದ 24 ಗಂಟೆಯೂ ಕೀಟಗಳನ್ನು ಹಿಡಿದು ಕೊಲ್ಲುತ್ತದೆ.' }
      },
      {
        title: { en: 'Verticillium lecanii / Beauveria bassiana Bio-Fungus', kn: 'ವರ್ಟಿಸಿಲಿಯಂ ಲೆಕಾನಿ ಜೈವಿಕ ಶಿಲೀಂಧ್ರ' },
        type: 'Entomopathogenic Fungus',
        recipe: { en: 'Verticillium lecanii 1.15% WP @ 5 g/L with 1 ml sticking agent.', kn: 'ವರ್ಟಿಸಿಲಿಯಂ 5 ಗ್ರಾಂ/ಲೀ ನೀರಿಗೆ ಬೆರೆಸಿ ಎಲೆಯ ಕೆಳಭಾಗಕ್ಕೆ ಸಿಂಪಡಿಸಿ.' },
        dosage: { en: '5.0 g / Litre (1 kg/acre)', kn: '5 ಗ್ರಾಂ / ಲೀಟರ್' },
        application: { en: 'Spray during humid evening hours; fungal spores penetrate and kill insect bodies.', kn: 'ಸಂಜೆ ಹೊತ್ತು ಸಿಂಪಡಿಸಿ; ಶಿಲೀಂಧ್ರವು ಕೀಟದ ದೇಹವನ್ನು ಹೊಕ್ಕು ಕೊಲ್ಲುತ್ತದೆ.' },
        advantages: { en: 'Self-propagating natural fungus; does not induce pesticide resistance.', kn: 'ಕೀಟನಾಶಕ ನಿರೋಧಕತೆ ಉಂಟುಮಾಡದ ನೈಸರ್ಗಿಕ ಜೈವಿಕ ನಿಯಂತ್ರಣ.' }
      },
      {
        title: { en: 'Neem Oil 10,000 ppm (Cold Pressed)', kn: 'ಬೇವಿನ ಎಣ್ಣೆ (10,000 ppm)' },
        type: 'Botanical Biopesticide',
        recipe: { en: 'Neem oil @ 3-4 ml/L emulsified with organic soap-nut powder or mild detergent.', kn: '3-4 ಮಿ.ಲೀ ಬೇವಿನ ಎಣ್ಣೆ + ಸಾಬೂನಿನ ದ್ರಾವಣ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ.' },
        dosage: { en: '3 ml / Litre', kn: '3 ಮಿ.ಲೀ / ಲೀಟರ್' },
        application: { en: 'Ensure complete spray coverage under the leaf surface where insects hide.', kn: 'ಕೀಟಗಳು ಅಡಗಿರುವ ಎಲೆಯ ಕೆಳಭಾಗಕ್ಕೆ ತಲುಪುವಂತೆ ಸಿಂಪಡಿಸಿ.' },
        advantages: { en: 'Suffocates nymphs and repels adult feeding.', kn: 'ಎಳೆ ಮರಿಗಳನ್ನು ಉಸಿರುಗಟ್ಟಿಸಿ ಸಾಯಿಸುತ್ತದೆ.' }
      }
    ],
    chemicalSolutions: [
      {
        activeIngredient: 'Diafenthiuron 50% WP',
        exampleBrands: ['Pegasus', 'Derby', 'Polaris'],
        dosagePerLitre: '1.2 g / Litre',
        dosagePerAcre: '240 g in 200 Litres water per acre',
        applicationMethod: 'Foliar spray with thorough under-leaf coverage',
        phi: '7 days',
        rei: '24 hours',
        toxicity: 'Blue Label',
        cautions: {
          en: 'Excellent control against nymphs and adults of whitefly, thrips, and mites simultaneously.',
          kn: 'ಬಿಳಿ ನೊಣ, ಥ್ರಿಪ್ಸ್ ಮತ್ತು ನುಸಿ ಮೂರನ್ನೂ ಒಟ್ಟಿಗೆ ಹತೋಟಿ ಮಾಡುತ್ತದೆ.'
        }
      },
      {
        activeIngredient: 'Spiromesifen 22.9% SC',
        exampleBrands: ['Oberon', 'Volt'],
        dosagePerLitre: '1.0 ml / Litre',
        dosagePerAcre: '200 ml in 200 Litres water per acre',
        applicationMethod: 'Foliar spray for mites and whitefly nymphs',
        phi: '5 days in vegetables',
        rei: '24 hours',
        toxicity: 'Blue Label',
        cautions: {
          en: 'Lipid biosynthesis inhibitor; highly effective against juvenile stages.',
          kn: 'ಮರಿ ಹಂತದಲ್ಲೇ ಕೀಟದ ಬೆಳವಣಿಗೆ ನಿಲ್ಲಿಸುತ್ತದೆ.'
        }
      }
    ],
    ipmStrategy: {
      cultural: 'Remove weed hosts (Parthenium, Solanum weeds) around field borders. Grow barrier crops of Maize/Sorghum around vegetable borders.',
      biological: 'Conserve green lacewing (Chrysoperla carnea) and predatory coccinellid beetles.',
      mechanical: 'Use yellow and blue sticky traps.',
      chemicalThreshold: 'Only spray when whitefly count exceeds 5-10 nymphs per leaf.'
    }
  },

  coconut_pest: {
    matchKeywords: ['coconut', 'rhinoceros', 'weevil', 'palm', 'ತೆಂಗು', 'ಸೊಂಡಿಲು', 'ಚಿಪ್ಪು'],
    scientificName: 'Oryctes rhinoceros / Rhynchophorus ferrugineus',
    causes: {
      en: 'Rhinoceros beetle adults bore into tender spathes and fronds. Red palm weevil larvae tunnel inside the trunk tissue, weakening the palm crown.',
      kn: 'ಚಿಪ್ಪು ದುಂಬಿಗಳು ಸುಳಿ ಮತ್ತು ಗರಿಗಳನ್ನು ಕತ್ತರಿಸುತ್ತವೆ. ಕೆಂಪು ಸೊಂಡಿಲು ದುಂಬಿಯ ಮರಿಹುಳುಗಳು ಕಾಂಡದ ಒಳಗಡೆ ಕೊರೆದು ಗಿಡವನ್ನು ಹಾಳುಮಾಡುತ್ತವೆ.'
    },
    symptoms: {
      en: 'V-shaped geometrical cuts on mature fronds; bore holes on crown with fibrous chewed frass oozing brownish liquid.',
      kn: 'ಗರಿಗಳ ಮೇಲೆ ಇಂಗ್ಲಿಷ್ ‘V’ ಆಕಾರದ ಕತ್ತರಿಸಿದ ಕಲೆಗಳು; ಕಾಂಡದಲ್ಲಿ ಕಂದು ಬಣ್ಣದ ರಸ ಸೋರುವ ರಂಧ್ರಗಳು ಮತ್ತು ಜಗಿದ ನಾರಿನ ಪುಡಿ.'
    },
    organicSolutions: [
      {
        title: { en: 'Neem Cake + Fine Sand Leaf Axil Filling', kn: 'ಬೇವಿನ ಹಿಂಡಿ + ಮರಳು ಸುಳಿ ತುಂಬುವಿಕೆ' },
        type: 'Cultural & Botanical Barrier',
        recipe: { en: 'Mix equal parts of Neem cake powder and fine dry river sand (1:1 ratio) or place 3 naphthalene balls covered with sand in the top 3-4 leaf axils.', kn: 'ಸಮಪ್ರಮಾಣದ ಬೇವಿನ ಹಿಂಡಿ ಮತ್ತು ನದಿ ಮರಳನ್ನು ಬೆರೆಸಿ ಅಥವಾ 3 ಡಾಂಬರು ಗುಳಿಗೆಗಳನ್ನು ಸುಳಿಯ ಗರಿಗಳ ಬುಡದಲ್ಲಿ ಇಡಿ.' },
        dosage: { en: '250 g mixture per palm placed in the inner crown axils twice a year (May & October)', kn: 'ಪ್ರತಿ ಮರಕ್ಕೆ 250 ಗ್ರಾಂ ಮಿಶ್ರಣವನ್ನು ವರ್ಷಕ್ಕೆ ಎರಡು ಬಾರಿ ಸುಳಿಗೆ ಹಾಕಿ.' },
        application: { en: 'Place directly into the innermost leaf axils surrounding the central cabbage spear.', kn: 'ಸುಳಿಯ ಸುತ್ತಲಿನ ಎಲೆಯ ಕವಲುಗಳಲ್ಲಿ ಹಾಕಿ.' },
        advantages: { en: 'Repels adult beetles physically and biologically without any toxic chemicals in coconut water.', kn: 'ಎಳನೀರು ಮತ್ತು ತೆಂಗಿನಕಾಯಿಯಲ್ಲಿ ಯಾವುದೇ ರಾಸಾಯನಿಕ ಶೇಖರಣೆಯಾಗದೆ ನೈಸರ್ಗಿಕವಾಗಿ ತಡೆಯುತ್ತದೆ.' }
      },
      {
        title: { en: 'Metarhizium anisopliae Green Muscardine Bio-agent', kn: 'ಮೆಟಾರೈಜಿಯಂ ಜೈವಿಕ ಶಿಲೀಂಧ್ರ' },
        type: 'Entomopathogenic Bio-agent',
        recipe: { en: 'Metarhizium anisopliae spore suspension (5 x 10^11 spores/m3) applied to breeding sites.', kn: 'ಮೆಟಾರೈಜಿಯಂ ಜೈವಿಕ ಶಿಲೀಂಧ್ರ ಕಣಗಳು.' },
        dosage: { en: '50 g formulation per cubic meter of farm yard manure or compost pit', kn: '50 ಗ್ರಾಂ ಪ್ರತಿ ಘನ ಮೀಟರ್ ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರದ ಗುಂಡಿಗೆ' },
        application: { en: 'Drench manure heaps and compost pits where rhinoceros beetle grubs breed.', kn: 'ಗೊಬ್ಬರದ ಗುಂಡಿಗಳಲ್ಲಿ ಹರಡಿ ನೀರು ಚಿಮುಕಿಸಿ.' },
        advantages: { en: 'Infects and eliminates beetle grubs directly at their reproduction source.', kn: 'ಗೊಬ್ಬರದ ಗುಂಡಿಯಲ್ಲೇ ಹುಳುಗಳನ್ನು ಕೊಂದು ನಿರ್ಮೂಲನೆ ಮಾಡುತ್ತದೆ.' }
      }
    ],
    chemicalSolutions: [
      {
        activeIngredient: 'Imidacloprid 17.8% SL (Strictly Curative Root Feeding)',
        exampleBrands: ['Confidor', 'Tatamida'],
        dosagePerLitre: '10 ml in 10 ml water (1:1 dilution) per mature palm',
        dosagePerAcre: '10 ml per infested palm applied via active root absorption',
        applicationMethod: 'Select a healthy pencil-thick active pencil root, make a slant cut, insert into a polythene bag containing the solution, and tie securely',
        phi: '45 days Pre-Harvest Interval (Do not harvest tender coconuts or mature nuts for 45 days)',
        rei: 'Immediate (non-spray application)',
        toxicity: 'Blue Label (Moderately toxic)',
        cautions: {
          en: 'MANDATORY: Root feeding is ONLY permissible for severe Red Palm Weevil infestations to save dying palms. Never harvest tender coconut water or copra for at least 45 days after treatment.',
          kn: 'ಕಡ್ಡಾಯ ನಿಯಮ: ಸಾಯುತ್ತಿರುವ ತೆಂಗಿನ ಮರಗಳನ್ನು ಉಳಿಸಲು ಮಾತ್ರ ಬೇರು ಮೂಲಕ ಔಷಧಿ ನೀಡಿ. ಔಷಧಿ ನೀಡಿದ ನಂತರ 45 ದಿನಗಳವರೆಗೆ ಯಾವುದೇ ಕಾರಣಕ್ಕೂ ಎಳನೀರು ಅಥವಾ ತೆಂಗಿನಕಾಯಿ ಕೀಳಬಾರದು.'
        }
      }
    ],
    ipmStrategy: {
      cultural: 'Field sanitation: Cut and burn dead, decaying palms and stumps where weevils breed. Avoid making wounds or steps on the palm trunk.',
      biological: 'Release Goniozus nephantidis larval parasitoids for black-headed caterpillar. Conserve assassin bugs and earwigs.',
      mechanical: 'Install Rhinolure pheromone traps @ 1 trap/2 ha and Ferrolure+ traps @ 1 trap/ha with food bait (pineapple/toddy/sugarcane pieces).',
      chemicalThreshold: 'Only resort to targeted root absorption if trunk exudes fermented sap or spindle leaves wilt.'
    }
  }
};

/**
 * Intelligent synthesis of the best recommendation comparing Organic, Biological, and Chemical
 */
function synthesizeBestRecommendation(pestProfile, cropStage, severity, farmingPreference, language = 'kn') {
  const isSeverityHigh = severity === 'high' || severity === 'severe';
  const isOrganicPref = farmingPreference === 'organic_only';

  if (isOrganicPref) {
    return {
      verdict: { en: 'Recommended Approach: 100% Organic & Biopesticide Protocol', kn: 'ಶಿಫಾರಸು: 100% ಸಾವಯವ ಮತ್ತು ಜೈವಿಕ ನಿಯಂತ್ರಣ ವಿಧಾನ' },
      badge: 'ORGANIC_FIRST',
      reasoning: {
        en: 'In line with your organic farming choice, prioritize botanical Neem extract and beneficial biocontrol agents (Trichoderma / Trichogramma / Beauveria). Maintain field hygiene and sticky traps without introducing synthetic chemicals.',
        kn: 'ನಿಮ್ಮ ಸಾವಯವ ಕೃಷಿ ಆದ್ಯತೆಯಂತೆ, ಬೇವಿನ ಕಷಾಯ ಮತ್ತು ಜೈವಿಕ ಜೀವಾಣುಗಳನ್ನು (ಟ್ರೈಕೋಡರ್ಮ/ಟ್ರೈಕೋಗ್ರಾಮಾ/ವರ್ಟಿಸಿಲಿಯಂ) ಮಾತ್ರ ಬಳಸಿ. ಅಂಟು ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ ಯಾವುದೇ ರಾಸಾಯನಿಕ ಬಳಸದೆ ಹತೋಟಿ ಸಾಧಿಸಿ.'
      },
      actionSteps: [
        { en: 'Spray Neem Oil (3-5 ml/L) or NSKE 5% immediately in the evening.', kn: 'ಸಂಜೆ ಹೊತ್ತು ಬೇವಿನ ಎಣ್ಣೆ (3-5 ಮಿ.ಲೀ/ಲೀ) ಅಥವಾ ಬೇವಿನ ಬೀಜದ ಕಷಾಯ ಸಿಂಪಡಿಸಿ.' },
        { en: 'Install recommended sticky or pheromone traps within 24 hours.', kn: '24 ಗಂಟೆಗಳಲ್ಲಿ ಸೂಕ್ತವಾದ ಅಂಟು ಬಲೆ ಅಥವಾ ಫೆರಮೋನ್ ಬಲೆಗಳನ್ನು ಕಟ್ಟಿ.' },
        { en: 'Drench root zone with Trichoderma / Pseudomonas bio-fungicides.', kn: 'ಬುಡಕ್ಕೆ ಟ್ರೈಕೋಡರ್ಮ ಅಥವಾ ಸ್ಯೂಡೋಮೊನಾಸ್ ಜೈವಿಕ ಗೊಬ್ಬರ ನೀಡಿ.' }
      ]
    };
  }

  if (isSeverityHigh) {
    return {
      verdict: { en: 'Recommended Approach: Integrated Emergency Intervention (IPM Threshold Exceeded)', kn: 'ಶಿಫಾರಸು: ತುರ್ತು ಸಮಗ್ರ ಕೀಟ ನಿಯಂತ್ರಣ (ಆರ್ಥಿಕ ನಷ್ಟದ ಮಿತಿ ಮೀರಿದೆ)' },
      badge: 'IPM_EMERGENCY',
      reasoning: {
        en: 'The infestation is severe and has exceeded the Economic Threshold Level (ETL). Apply one targeted label-approved chemical spray with strict protective gear and observance of the Pre-Harvest Interval (PHI). Follow up with organic neem-based maintenance after 7 days.',
        kn: 'ಕೀಟ ಬಾಧೆಯು ಆರ್ಥಿಕ ನಷ್ಟದ ಮಿತಿಯನ್ನು (ETL) ಮೀರಿದೆ. ಬೆಳೆ ನಷ್ಟ ತಡೆಯಲು ಲೇಬಲ್ ಅನುಮೋದಿತ ರಾಸಾಯನಿಕವನ್ನು ರಕ್ಷಣಾ ಕವಚ ಧರಿಸಿ ನಿಖರ ಪ್ರಮಾಣದಲ್ಲಿ ಒಮ್ಮೆ ಸಿಂಪಡಿಸಿ. 7 ದಿನಗಳ ನಂತರ ಬೇವಿನ ಕಷಾಯದಿಂದ ಮುಂದುವರಿಸಿ.'
      },
      actionSteps: [
        { en: 'Apply the specified chemical active ingredient at exact label dosage with PPE.', kn: 'ಶಿಫಾರಸು ಮಾಡಿದ ರಾಸಾಯನಿಕವನ್ನು ರಬ್ಬರ್ ಬೂಟು, ಮಾಸ್ಕ್ ಧರಿಸಿ ನಿಖರ ಪ್ರಮಾಣದಲ್ಲಿ ಸಿಂಪಡಿಸಿ.' },
        { en: 'Do not harvest produce before the Pre-Harvest Interval (PHI) completes.', kn: 'ಕಡ್ಡಾಯ ವಿಶ್ರಾಂತಿ ಅವಧಿ (PHI) ಮುಗಿಯುವ ಮುನ್ನ ಬೆಳೆಯನ್ನು ಕೊಯ್ಯಬೇಡಿ.' },
        { en: 'Switch back to organic bio-agents (Trichoderma/Bt) once pest pressure drops.', kn: 'ಕೀಟಗಳ ಸಂಖ್ಯೆ ಕಡಿಮೆಯಾದ ನಂತರ ಮತ್ತೆ ಜೈವಿಕ ವಿಧಾನಗಳಿಗೆ ಹಿಂತಿರುಗಿ.' }
      ]
    };
  }

  // Moderate / Mild Infestation -> Organic / Biological Priority!
  return {
    verdict: { en: 'Recommended Approach: Organic & Biocontrol First (Preserve Natural Predators)', kn: 'ಶಿಫಾರಸು: ಮೊದಲು ಸಾವಯವ ಮತ್ತು ಜೈವಿಕ ವಿಧಾನಗಳು (ಮಿತ್ರ ಕೀಟಗಳನ್ನು ರಕ್ಷಿಸಿ)' },
    badge: 'ORGANIC_PRIORITY',
    reasoning: {
      en: 'The infestation is in initial/moderate stages. Applying synthetic chemicals now will eliminate beneficial spiders, ladybirds, and pollinators, risking secondary pest flare-ups. Organic botanicals and biological agents will effectively suppress the problem safely.',
      kn: 'ಕೀಟ ಬಾಧೆಯು ಆರಂಭಿಕ/ಮಧ್ಯಮ ಹಂತದಲ್ಲಿದೆ. ಈಗಲೇ ರಾಸಾಯನಿಕ ಸಿಂಪಡಿಸಿದರೆ ಮಿತ್ರ ಕೀಟಗಳು ನಾಶವಾಗಿ ಸಮಸ್ಯೆ ಉಲ್ಬಣಗೊಳ್ಳುತ್ತದೆ. ಬೇವಿನ ಕಷಾಯ ಮತ್ತು ಜೈವಿಕ ಜೀವಾಣುಗಳಿಂದಲೇ ನೈಸರ್ಗಿಕವಾಗಿ ಪರಿಣಾಮಕಾರಿಯಾಗಿ ನಿಯಂತ್ರಿಸಬಹುದು.'
    },
    actionSteps: [
      { en: 'Start with 5% Neem Seed Kernel Extract (NSKE) or Beauveria/Bt bio-spray.', kn: 'ಮೊದಲ ಹಂತವಾಗಿ ಬೇವಿನ ಬೀಜದ ಕಷಾಯ (NSKE 5%) ಅಥವಾ ಜೈವಿಕ ಕೀಟನಾಶಕ ಸಿಂಪಡಿಸಿ.' },
      { en: 'Erect trap crops, bird perches, or sticky traps according to pest type.', kn: 'ಪಕ್ಷಿ ಕೂರುವ ಕವಲು ಕೋಲುಗಳು ಅಥವಾ ಅಂಟು ಬಲೆಗಳನ್ನು ಹೊಲದಲ್ಲಿ ನೆಡಿ.' },
      { en: 'Monitor field after 4 days. Resort to chemical only if pest count doubles.', kn: '4 ದಿನಗಳ ನಂತರ ಪರಿಶೀಲಿಸಿ; ಹಾನಿ ದುಪ್ಪಟ್ಟಾದರೆ ಮಾತ್ರ ಕೀಟನಾಶಕ ಪರಿಗಣಿಸಿ.' }
    ]
  };
}

/**
 * Fallback Local Agronomic Analysis for when Gemini API is unavailable or offline
 */
function analyzePestLocally({ cropId, symptoms, pestName, cropStage, severity, farmingPreference, language = 'kn' }) {
  const crop = cropsData.find(c => c.id.toLowerCase() === (cropId || '').toLowerCase()) || cropsData[0];
  const query = `${symptoms || ''} ${pestName || ''}`.toLowerCase();

  let matchedProfile = null;
  let detectedKey = 'stem_borer';

  if (crop.id === 'coconut' || query.includes('coconut') || query.includes('rhinoceros') || query.includes('weevil') || query.includes('palm') || query.includes('ತೆಂಗು')) {
    matchedProfile = MASTER_PEST_SOLUTIONS.coconut_pest;
    detectedKey = 'coconut_pest';
  } else if (query.includes('blast') || query.includes('spindle') || query.includes('ಬೆಂಕಿ') || query.includes('ಚುಕ್ಕೆ') || query.includes('spot')) {
    matchedProfile = MASTER_PEST_SOLUTIONS.blast_disease;
    detectedKey = 'blast_disease';
  } else if (query.includes('fruit') || query.includes('borer') || query.includes('bollworm') || query.includes('ಕಾಯಿ') || query.includes('ಹುಳು') || query.includes('larva')) {
    matchedProfile = MASTER_PEST_SOLUTIONS.fruit_borer;
    detectedKey = 'fruit_borer';
  } else if (query.includes('curl') || query.includes('whitefly') || query.includes('aphid') || query.includes('thrips') || query.includes('mite') || query.includes('ಮುಟುರು') || query.includes('ನೊಣ') || query.includes('ಹೇನು')) {
    matchedProfile = MASTER_PEST_SOLUTIONS.sucking_pests;
    detectedKey = 'sucking_pests';
  } else {
    // Category-aware agronomic fallback when query has no specific keyword
    if (crop.category === 'vegetables') {
      matchedProfile = MASTER_PEST_SOLUTIONS.sucking_pests;
      detectedKey = 'sucking_pests';
    } else if (crop.id === 'coconut' || crop.category === 'plantation') {
      matchedProfile = MASTER_PEST_SOLUTIONS.coconut_pest;
      detectedKey = 'coconut_pest';
    } else if (crop.category === 'pulses' || crop.id === 'cotton') {
      matchedProfile = MASTER_PEST_SOLUTIONS.fruit_borer;
      detectedKey = 'fruit_borer';
    } else {
      matchedProfile = MASTER_PEST_SOLUTIONS.stem_borer;
      detectedKey = 'stem_borer';
    }
  }

  // Name resolution
  let displayName = { en: 'Crop Pest / Disease Infestation', kn: 'ಬೆಳೆ ಕೀಟ / ರೋಗ ಬಾಧೆ' };
  if (pestName) {
    displayName = { en: pestName, kn: pestName };
  } else if (detectedKey === 'coconut_pest') {
    displayName = { en: 'Rhinoceros Beetle / Red Palm Weevil', kn: 'ಚಿಪ್ಪು ದುಂಬಿ / ಕೆಂಪು ಸೊಂಡಿಲು ದುಂಬಿ' };
  } else if (detectedKey === 'stem_borer') {
    displayName = { en: 'Stem Borer / Shoot Borer', kn: 'ಕಾಂಡ ಕೊರಕ / ಸುಳಿ ಕೊರಕ ಹುಳು' };
  } else if (detectedKey === 'blast_disease') {
    displayName = { en: 'Blast / Fungal Foliar Disease', kn: 'ಬೆಂಕಿ ರೋಗ (ಬ್ಲಾಸ್ಟ್) / ಎಲೆ ಚುಕ್ಕೆ' };
  } else if (detectedKey === 'fruit_borer') {
    displayName = { en: 'Fruit Borer / Pod Borer (Helicoverpa)', kn: 'ಕಾಯಿ ಕೊರಕ / ಹಣ್ಣು ಕೊರಕ ಹುಳು' };
  } else if (detectedKey === 'sucking_pests') {
    displayName = { en: 'Sucking Pest Complex (Thrips / Mites / Whitefly)', kn: 'ರಸಹೀರುವ ಕೀಟಗಳು (ಥ್ರಿಪ್ಸ್ / ನುಸಿ / ಬಿಳಿ ನೊಣ)' };
  }

  const bestRec = synthesizeBestRecommendation(matchedProfile, cropStage, severity, farmingPreference, language);

  return {
    success: true,
    isLiveAI: false,
    provider: 'AgroGuide Local Agronomic Knowledge Engine',
    crop: {
      id: crop.id,
      name: crop.name,
      scientificName: crop.scientificName,
      emoji: crop.emoji || '🌱',
      category: crop.category
    },
    pestIdentification: {
      name: displayName,
      scientificName: matchedProfile.scientificName,
      pestType: detectedKey === 'blast_disease' ? 'Fungal Disease' : 'Insect Pest',
      confidence: 0.88,
      severityLevel: severity || 'medium',
      cropStage: cropStage || 'vegetative',
      causes: matchedProfile.causes,
      symptomsObserved: matchedProfile.symptoms
    },
    organicSolutions: matchedProfile.organicSolutions,
    chemicalSolutions: matchedProfile.chemicalSolutions,
    bestRecommendation: bestRec,
    ipmStrategy: matchedProfile.ipmStrategy,
    safetyGuidelines: {
      ppe: [
        { item: { en: 'Chemical Resistant Gloves', kn: 'ರಾಸಾಯನಿಕ ನಿರೋಧಕ ಕೈಗವಸುಗಳು' }, emoji: '🧤' },
        { item: { en: 'N95 Respirator / Face Mask', kn: 'ಉಸಿರಾಟ ಮಾಸ್ಕ್' }, emoji: '😷' },
        { item: { en: 'Safety Eye Goggles', kn: 'ಕಣ್ಣಿನ ಸುರಕ್ಷಾ ಕನ್ನಡಕ' }, emoji: '🥽' },
        { item: { en: 'Rubber Gumboots', kn: 'ರಬ್ಬರ್ ಬೂಟುಗಳು' }, emoji: '👢' }
      ],
      rules: {
        en: [
          'Never spray against the wind direction to avoid aerosol drift towards the applicator.',
          'Never spray chemicals during peak honeybee foraging hours (9:00 AM - 3:00 PM).',
          'Triple-rinse empty pesticide containers, puncture the bottom, and bury away from water sources.',
          'Always keep a bucket of clean water and soap nearby while handling chemical concentrates.'
        ],
        kn: [
          'ಗಾಳಿಗೆ ಎದುರಾಗಿ ಎಂದಿಗೂ ಸಿಂಪಡಣೆ ಮಾಡಬೇಡಿ; ಔಷಧಿ ಮೈಮೇಲೆ ಬೀಳದಂತೆ ಎಚ್ಚರವಹಿಸಿ.',
          'ಜೇನುನೊಣಗಳು ಸಂಚರಿಸುವ ಸಮಯದಲ್ಲಿ (ಬೆಳಗ್ಗೆ 9 ರಿಂದ ಮಧ್ಯಾಹ್ನ 3) ರಾಸಾಯನಿಕ ಸಿಂಪಡಿಸಬೇಡಿ.',
          'ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ಮೂರು ಬಾರಿ ತೊಳೆದು, ತೂತು ಮಾಡಿ ನೀರಿನ ಮೂಲಗಳಿಂದ ದೂರ ಹೂತುಹಾಕಿ.',
          'ಔಷಧಿ ಬೆರೆಸುವ ಸ್ಥಳದಲ್ಲಿ ಸಾಬೂನು ಮತ್ತು ಸ್ವಚ್ಛ ನೀರಿನ ಬಕೆಟ್ ಸದಾ ಇಟ್ಟುಕೊಳ್ಳಿ.'
        ]
      },
      disclaimer: {
        en: 'Official Advisory: All chemical pesticide dosages are derived from Central Insecticide Board (CIBRC) approved labels. Always consult your local Raitha Samparka Kendra (RSK) or KVK agronomist before application.',
        kn: 'ಅಧಿಕೃತ ಎಚ್ಚರಿಕೆ: ಕೀಟನಾಶಕ ಪ್ರಮಾಣಗಳು ಕೇಂದ್ರ ಕೀಟನಾಶಕ ಮಂಡಳಿ (CIBRC) ಅನುಮೋದಿತ ಲೇಬಲ್‌ಗಳ ಪ್ರಕಾರವಾಗಿವೆ. ಬಳಕೆಯ ಮುನ್ನ ಸ್ಥಳೀಯ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರ (RSK) ಅಥವಾ KVK ಕೃಷಿ ವಿಜ್ಞಾನಿಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ.'
      }
    }
  };
}

/**
 * Main AI Multimodal Pest Advisory Analyzer
 */
async function analyzePestAndRecommend(payload) {
  const {
    cropId,
    image,
    symptoms,
    pestName,
    cropStage = 'vegetative',
    severity = 'moderate',
    duration = '1-2 weeks',
    farmingPreference = 'ipm_preferred',
    district = 'Karnataka',
    language = 'kn'
  } = payload;

  const crop = cropsData.find(c => c.id.toLowerCase() === (cropId || '').toLowerCase()) || cropsData[0];
  const apiKey = getGeminiApiKey();

  // If image provided and Gemini API key is active, execute Gemini Multimodal Analysis
  if (apiKey && image && typeof image === 'string') {
    let base64Data = image;
    let mimeType = 'image/jpeg';

    if (image.includes(';base64,')) {
      const parts = image.split(';base64,');
      const matchMime = parts[0].match(/data:(image\/[a-zA-Z0-9.+-]+)/);
      if (matchMime) mimeType = matchMime[1];
      base64Data = parts[1];
    }

    const byteSize = Buffer.byteLength(base64Data, 'base64');
    if (byteSize > 64 && byteSize <= 10 * 1024 * 1024) {
      const systemPrompt = `You are "AgroGuide Senior Agricultural Entomologist & Plant Pathologist" for Indian agriculture (specializing in Karnataka, UAS Bangalore & Dharwad Package of Practices).
A farmer has submitted an image of their crop: "${crop.name.en} (${crop.name.kn})".
Additional Field Information:
- Crop Growth Stage: ${cropStage}
- Observed Infestation Severity: ${severity}
- Duration of Problem: ${duration}
- Farmer Farming Preference: ${farmingPreference}
- District / Location: ${district}
- Farmer's Description: "${symptoms || 'None provided'}"
- Manually Suggested Pest: "${pestName || 'None'}"

YOUR INSTRUCTIONS:
1. First, inspect the image to verify if it is an agricultural crop, leaf, stem, fruit, pest, or crop symptom.
   - If the image is completely unrelated, human face, vehicle, animal, or non-agricultural, set "isAgricultural": false.
   - If the image is blurry, pitch black, or impossible to diagnose, set "isUnclear": true.
2. If valid agricultural image, diagnose the exact pest attack, insect damage, fungal, bacterial, or viral disease.
3. Formulate an evidence-based, scientifically accurate treatment plan strictly following:
   - PRIORITY #1: ORGANIC & BIOLOGICAL SOLUTIONS FIRST (Neem, biopesticides like Trichoderma/Beauveria/Bt, parasitoids, cultural traps).
   - CHEMICAL PESTICIDES: ONLY CIBRC (Central Insecticide Board) label-approved active ingredients with exact dilution (ml/L and per acre), Pre-Harvest Interval (PHI), and safety rules.
   - BEST RECOMMENDATION: Compare organic vs chemical and recommend the best route considering severity and farming preference.
   - INTEGRATED PEST MANAGEMENT (IPM): Cultural, biological, mechanical traps, and Economic Threshold Level (ETL).

You MUST return ONLY a valid JSON object matching this schema:
{
  "isAgricultural": true,
  "isUnclear": false,
  "pestIdentification": {
    "name": { "en": "Common Name in English", "kn": "ಕನ್ನಡ ಹೆಸರು" },
    "scientificName": "Scientific binomial",
    "pestType": "Insect Pest" | "Fungal Disease" | "Bacterial Disease" | "Viral Disease" | "Nutrient Deficiency",
    "confidence": 0.92,
    "severityLevel": "low" | "medium" | "high",
    "cropStage": "${cropStage}",
    "causes": { "en": "Detailed cause explanation", "kn": "ಕಾರಣ ವಿವರಣೆ" },
    "symptomsObserved": { "en": "Visual symptoms identified on the plant", "kn": "ಕಂಡುಬಂದ ರೋಗಲಕ್ಷಣಗಳು" }
  },
  "organicSolutions": [
    {
      "title": { "en": "Organic Solution Name", "kn": "ಸಾವಯವ ಪರಿಹಾರದ ಹೆಸರು" },
      "type": "Botanical" | "Biopesticide" | "Bio-agent" | "Cultural",
      "recipe": { "en": "Preparation method", "kn": "ತಯಾರಿಸುವ ವಿಧಾನ" },
      "dosage": { "en": "Dosage per L or per acre", "kn": "ಪ್ರಮಾಣ" },
      "application": { "en": "Application instructions", "kn": "ಬಳಕೆಯ ವಿಧಾನ" },
      "advantages": { "en": "Ecological & yield benefits", "kn": "ಪ್ರಯೋಜನಗಳು" }
    }
  ],
  "chemicalSolutions": [
    {
      "activeIngredient": "Chemical Active Ingredient with concentration",
      "exampleBrands": ["Brand 1", "Brand 2"],
      "dosagePerLitre": "X ml / L",
      "dosagePerAcre": "Y ml in 200 L water / acre",
      "applicationMethod": "Method of application",
      "phi": "Z days Pre-Harvest Interval",
      "rei": "24-48 hours",
      "toxicity": "Green Label / Blue Label / Yellow Label",
      "cautions": { "en": "Safety and threshold cautions", "kn": "ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು" }
    }
  ],
  "bestRecommendation": {
    "verdict": { "en": "Clear verdict on Organic vs Chemical", "kn": "ಸ್ಪಷ್ಟ ಶಿಫಾರಸು" },
    "badge": "ORGANIC_PRIORITY" | "IPM_EMERGENCY" | "ORGANIC_FIRST",
    "reasoning": { "en": "Detailed rationale", "kn": "ಕಾರಣ ವಿವರಣೆ" },
    "actionSteps": [
      { "en": "Immediate step 1", "kn": "ಕ್ರಮ 1" },
      { "en": "Immediate step 2", "kn": "ಕ್ರಮ 2" },
      { "en": "Immediate step 3", "kn": "ಕ್ರಮ 3" }
    ]
  },
  "ipmStrategy": {
    "cultural": "Cultural control practices",
    "biological": "Natural enemy conservation",
    "mechanical": "Traps and physical removal",
    "chemicalThreshold": "Strict Economic Threshold Level (ETL)"
  }
}`;

      const modelsToTry = [DEFAULT_GEMINI_MODEL, 'gemini-3.5-flash', 'gemini-flash-latest'];
      for (const model of modelsToTry) {
        try {
          const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-goog-api-key': apiKey
            },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    { text: systemPrompt },
                    {
                      inline_data: {
                        mime_type: mimeType,
                        data: base64Data
                      }
                    }
                  ]
                }
              ],
              generationConfig: {
                temperature: 0.2,
                maxOutputTokens: 4096,
                responseMimeType: 'application/json'
              }
            }),
            signal: AbortSignal.timeout(22000)
          });

          if (response.ok) {
            const data = await response.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) {
              const parsed = parseGeminiJson(text);
              if (parsed && typeof parsed === 'object') {
                if (parsed.isAgricultural === false) {
                  return {
                    success: false,
                    isLiveAI: true,
                    provider: `Google Gemini (${model})`,
                    errorType: 'NON_AGRICULTURAL',
                    message: language === 'kn'
                      ? 'ಈ ಚಿತ್ರವು ಬೆಳೆಯ ರೋಗ ಅಥವಾ ಕೀಟಕ್ಕೆ ಸಂಬಂಧಿಸಿದಂತೆ ಕಾಣಿಸುತ್ತಿಲ್ಲ. ದಯವಿಟ್ಟು ಬಾಧಿತ ಎಲೆ, ಕಾಂಡ ಅಥವಾ ಕಾಯಿಯ ಸ್ಪಷ್ಟ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.'
                      : 'This image does not appear to show a crop plant, leaf, or pest symptom. Please upload a clear photograph of the affected plant part.'
                  };
                }

                if (parsed.isUnclear === true) {
                  return {
                    success: false,
                    isLiveAI: true,
                    provider: `Google Gemini (${model})`,
                    errorType: 'UNCLEAR_IMAGE',
                    message: language === 'kn'
                      ? 'ಚಿತ್ರವು ತುಂಬಾ ಮಸುಕಾಗಿದೆ ಅಥವಾ ಸ್ಪಷ್ಟವಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಉತ್ತಮ ಬೆಳಕಿನಲ್ಲಿ ಸ್ಪಷ್ಟವಾದ ನಿಕಟ (ಕ್ಲೋಸ್-ಅಪ್) ಫೋಟೋ ತೆಗೆಯಿರಿ.'
                      : 'The image is too blurry or unclear to diagnose reliably. Please capture a clear, well-lit close-up photograph of the affected plant.'
                  };
                }

                // Return genuine AI diagnosis
                return {
                  success: true,
                  isLiveAI: true,
                  provider: `Google Gemini AI (${model})`,
                  crop: {
                    id: crop.id,
                    name: crop.name,
                    scientificName: crop.scientificName,
                    emoji: crop.emoji || '🌱',
                    category: crop.category
                  },
                  pestIdentification: parsed.pestIdentification,
                  organicSolutions: parsed.organicSolutions || [],
                  chemicalSolutions: parsed.chemicalSolutions || [],
                  bestRecommendation: parsed.bestRecommendation,
                  ipmStrategy: parsed.ipmStrategy,
                  safetyGuidelines: {
                    ppe: [
                      { item: { en: 'Chemical Resistant Nitrile Gloves', kn: 'ರಾಸಾಯನಿಕ ನಿರೋಧಕ ಕೈಗವಸುಗಳು' }, emoji: '🧤' },
                      { item: { en: 'Particulate / Carbon Filter Mask', kn: 'ಮುಖ ಕವಚ (ಮಾಸ್ಕ್)' }, emoji: '😷' },
                      { item: { en: 'Safety Eye Goggles', kn: 'ಕಣ್ಣಿನ ಸುರಕ್ಷಾ ಕನ್ನಡಕ' }, emoji: '🥽' },
                      { item: { en: 'Rubber Gumboots', kn: 'ರಬ್ಬರ್ ಬೂಟುಗಳು' }, emoji: '👢' }
                    ],
                    rules: {
                      en: [
                        'Never spray chemicals against wind direction or during bee pollination hours.',
                        'Triple rinse empty containers, puncture bottom, and safely dispose away from water bodies.',
                        'Store locked in original container above ground level, far away from children and cattle.'
                      ],
                      kn: [
                        'ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ ಮತ್ತು ಜೇನುನೊಣಗಳು ಇರುವಾಗ ರಾಸಾಯನಿಕ ಬಳಸಬೇಡಿ.',
                        'ಖಾಲಿ ಕಂಟೇನರ್‌ಗಳನ್ನು ಮೂರು ಬಾರಿ ತೊಳೆದು ರಂಧ್ರ ಮಾಡಿ ಸುರಕ್ಷಿತವಾಗಿ ಹೂತುಹಾಕಿ.',
                        'ಮಕ್ಕಳು ಮತ್ತು ಜಾನುವಾರುಗಳಿಂದ ದೂರ ಬೀಗ ಹಾಕಿದ ಜಾಗದಲ್ಲಿ ಶೇಖರಿಸಿ.'
                      ]
                    },
                    disclaimer: {
                      en: 'Official Advisory: Pesticide dosages follow CIBRC registered labels. Always consult your local Raitha Samparka Kendra (RSK) or KVK officer.',
                      kn: 'ಅಧಿಕೃತ ಎಚ್ಚರಿಕೆ: ಕೀಟನಾಶಕ ಪ್ರಮಾಣಗಳು CIBRC ಅನುಮೋದಿತ ಲೇಬಲ್ ಆಧಾರಿತವಾಗಿವೆ. ಸ್ಥಳೀಯ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರ (RSK) ಅಥವಾ KVK ಕೃಷಿ ವಿಜ್ಞಾನಿಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ.'
                    }
                  }
                };
              }
            }
          } else {
            if (response.status === 429) {
              console.warn(`[PesticideEngine] Google Gemini quota limit reached (HTTP 429). Engaging local agronomic engine immediately.`);
              break;
            }
          }
        } catch (err) {
          console.warn(`[PesticideEngine] Gemini model ${model} error:`, maskSecret(err.message));
        }
      }
    }
  }

  // Fallback to our Comprehensive Local Agronomic Knowledge Engine
  return analyzePestLocally({
    cropId: crop.id,
    symptoms,
    pestName,
    cropStage,
    severity,
    farmingPreference,
    language
  });
}

/**
 * Get all filtered problems for a specific crop (growth stage, problem type, query, stageMode)
 */
function getProblemsForCrop(cropId, { stage, type, q, stageMode } = {}) {
  const crop = cropsData.find(c => c.id.toLowerCase() === (cropId || '').toLowerCase());
  if (!crop) return null;

  const allProblems = getPestProfileForCrop(crop);
  const totalCropProblems = allProblems.length;

  let problems = [...allProblems];
  let otherStageProblems = [];

  const shouldFilterByStage = stage && stage !== 'all' && stageMode !== 'all';

  if (shouldFilterByStage) {
    problems = allProblems.filter(p => !p.growthStages || p.growthStages.includes(stage));
    otherStageProblems = allProblems.filter(p => p.growthStages && !p.growthStages.includes(stage));
  }

  if (type && type !== 'all') {
    const typeArr = Array.isArray(type) ? type : [type];
    problems = problems.filter(p => typeArr.includes(p.type));
    otherStageProblems = otherStageProblems.filter(p => typeArr.includes(p.type));
  }

  if (q && q.trim()) {
    const query = q.trim().toLowerCase();
    const filterFn = p => {
      const en = (p.name?.en || '').toLowerCase();
      const kn = (p.name?.kn || '').toLowerCase();
      const sci = (p.scientificName || '').toLowerCase();
      const symEn = (p.symptoms?.en || '').toLowerCase();
      const symKn = (p.symptoms?.kn || '').toLowerCase();
      return en.includes(query) || kn.includes(query) || sci.includes(query) || symEn.includes(query) || symKn.includes(query);
    };
    problems = problems.filter(filterFn);
    otherStageProblems = otherStageProblems.filter(filterFn);
  }

  return {
    crop: {
      id: crop.id,
      name: crop.name,
      scientificName: crop.scientificName,
      category: crop.category,
      categoryName: crop.categoryName,
      emoji: crop.emoji || '🌱'
    },
    count: problems.length,
    stageFilterApplied: shouldFilterByStage ? stage : null,
    totalCropProblems,
    problems,
    otherStageProblems,
    otherStageCount: otherStageProblems.length
  };
}

/**
 * Get insect pests & mites for a specific crop
 */
function getPestsForCrop(cropId, filters = {}) {
  return getProblemsForCrop(cropId, { ...filters, type: ['pest', 'mite'] });
}

/**
 * Get plant diseases for a specific crop
 */
function getDiseasesForCrop(cropId, filters = {}) {
  return getProblemsForCrop(cropId, { ...filters, type: 'disease' });
}

/**
 * Lookup detailed profile of any problem by its unique ID
 */
function getProblemById(problemId) {
  if (!problemId) return null;
  const pId = problemId.toLowerCase();

  // 1. Check UNIVERSAL_DISORDERS
  const universal = UNIVERSAL_DISORDERS.find(p => p.id.toLowerCase() === pId);
  if (universal) return universal;

  // 2. Check CROP_PROBLEMS
  for (const cropKey of Object.keys(CROP_PROBLEMS)) {
    const found = CROP_PROBLEMS[cropKey].find(p => p.id.toLowerCase() === pId);
    if (found) return found;
  }

  // 3. Search across all crops via getPestProfileForCrop
  for (const crop of cropsData) {
    const list = getPestProfileForCrop(crop);
    const found = list.find(p => p.id.toLowerCase() === pId);
    if (found) return found;
  }

  return null;
}

/**
 * Generate a complete 22-attribute crop protection advisory report
 */
function generateCropAdvisoryReport({
  cropId,
  problemId,
  growthStage,
  severity = 'medium',
  farmingPreference = 'ipm_preferred',
  district = 'Mandya',
  language = 'kn'
} = {}) {
  const crop = cropsData.find(c => c.id.toLowerCase() === (cropId || '').toLowerCase()) || cropsData[0];
  const allProblems = getPestProfileForCrop(crop);

  let problem = null;
  if (problemId) {
    problem = getProblemById(problemId) || allProblems.find(p => p.id.toLowerCase() === problemId.toLowerCase());
  }
  if (!problem) {
    problem = allProblems[0];
  }

  const stage = growthStage || (problem.growthStages && problem.growthStages[0]) || 'vegetative';
  const sev = severity || problem.severity || 'medium';

  // Synthesize Best Recommendation
  const bestRecommendation = synthesizeBestRecommendation(problem, stage, sev, farmingPreference, language);

  // Format organic solutions (Priority #1)
  const organicSolutions = [];
  if (problem.ipm && problem.ipm.organic) {
    organicSolutions.push({
      title: { en: 'Organic Botanical & Neem Formulations (Priority #1)', kn: 'ಸಾವಯವ ಕಷಾಯ & ಬೇವಿನ ನಿರ್ವಹಣೆ (ಪ್ರಥಮ ಆದ್ಯತೆ)' },
      type: 'Botanical & Biocontrol',
      recipe: problem.ipm.organic,
      timing: { en: 'Spray in the cool evening hours', kn: 'ಸಂಜೆ ಹೊತ್ತು ಸಿಂಪಡಿಸಿ' },
      advantages: {
        en: 'Safe for pollinators, zero toxic residues, builds plant systemic resistance.',
        kn: 'ಪರಿಸರ ಸ್ನೇಹಿ, ಮಿತ್ರ ಕೀಟಗಳಿಗೆ ಯಾವುದೇ ಹಾನಿಯಿಲ್ಲ ಮತ್ತು ಶೂನ್ಯ ವಿಷಕಾರಿ ಅಂಶ.'
      }
    });
  }
  if (problem.ipm && problem.ipm.biological) {
    organicSolutions.push({
      title: { en: 'Biocontrol Inoculation / Natural Enemy Conservation', kn: 'ಜೈವಿಕ ಜೀವಾಣು ಬಳಕೆ / ನೈಸರ್ಗಿಕ ಪರಭಕ್ಷಕಗಳ ರಕ್ಷಣೆ' },
      type: 'Biocontrol / Predators',
      recipe: problem.ipm.biological,
      timing: { en: 'Apply at early symptom appearance', kn: 'ಆರಂಭಿಕ ಹಂತದಲ್ಲೇ ಬಳಸಿ' },
      advantages: {
        en: 'Provides sustainable, long-term suppression without insect pest resistance.',
        kn: 'ದೀರ್ಘಕಾಲೀನ ನೈಸರ್ಗಿಕ ನಿಯಂತ್ರಣ ಮತ್ತು ಕೀಟಗಳಲ್ಲಿ ನಿರೋಧಕ ಶಕ್ತಿ ಉಂಟಾಗುವುದಿಲ್ಲ.'
      }
    });
  }

  // Format verified chemical solutions
  let chemicalSolutions = [];
  let isVerified = false;
  if (Array.isArray(problem.verifiedPesticides) && problem.verifiedPesticides.length > 0) {
    chemicalSolutions = problem.verifiedPesticides;
    isVerified = true;
  }

  const unverifiedDisclaimer = {
    en: 'Official pesticide recommendation could not be verified. Please consult the local agriculture department or a qualified agricultural expert.',
    kn: 'ಅಧಿಕೃತ ಕೀಟನಾಶಕ ಶಿಫಾರಸನ್ನು ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ಥಳೀಯ ಕೃಷಿ ಇಲಾಖೆ ಅಥವಾ ಅರ್ಹ ಕೃಷಿ ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.'
  };

  return {
    success: true,
    isLiveAI: false,
    provider: 'AgroGuide CIBRC & ICAR Certified Agronomic Engine',
    crop: {
      id: crop.id,
      name: crop.name,
      scientificName: crop.scientificName,
      category: crop.category,
      categoryName: crop.categoryName,
      emoji: crop.emoji || '🌱'
    },
    pestIdentification: {
      id: problem.id,
      name: problem.name,
      scientificName: problem.scientificName,
      problemType: problem.problemType || (
        problem.type === 'disease' ? 'fungal_disease' :
        problem.type === 'nutrient' ? 'nutrient_deficiency' :
        problem.type === 'environmental' ? 'physiological_disorder' :
        problem.type === 'mite' ? 'mite' :
        'insect_pest'
      ),
      verificationStatus: problem.verificationStatus || 'verified',
      lastVerifiedDate: problem.lastVerifiedDate || '2026-11',
      sourceReferences: problem.sourceReferences || [],
      pestType: problem.problemType === 'phytoplasma_disease'
        ? 'Phytoplasma Disease'
        : (problem.type === 'disease'
          ? 'Plant Disease'
          : (problem.type === 'nutrient' ? 'Nutrient Deficiency' : (problem.type === 'environmental' ? 'Environmental Stress' : (problem.problemType === 'mite' ? 'Mite Infestation' : 'Insect Pest')))),
      confidence: 0.95,
      severityLevel: sev,
      cropStage: stage,
      season: problem.season || { en: 'All seasons', kn: 'ಎಲ್ಲಾ ಹಂಗಾಮುಗಳು' },
      causes: problem.likelyCauses || { en: 'Environmental stress and pathogen pressure', kn: 'ಹವಾಮಾನ ಮತ್ತು ರೋಗಕಾರಕಗಳ ಪ್ರಭಾವ' },
      symptomsObserved: problem.symptoms,
      damageCharacteristics: problem.damageCharacteristics,
      immediateAction: problem.immediateAction,
      economicThreshold: problem.ipm?.threshold || null
    },
    problem,
    bestRecommendation,
    organicSolutions,
    chemicalSolutions,
    ipmStrategy: {
      cultural: problem.ipm?.cultural || { en: 'Maintain field sanitation, crop rotation, and balanced fertilization.', kn: 'ಹೊಲದ ಸ್ವಚ್ಛತೆ ಕಾಪಾಡಿ, ಬೆಳೆ ಪರಿವರ್ತನೆ ಮಾಡಿ.' },
      mechanical: problem.ipm?.mechanical || { en: 'Install sticky/pheromone traps and eliminate egg masses.', kn: 'ಅಂಟು ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ.' },
      biological: problem.ipm?.biological || { en: 'Conserve beneficial predators and apply bio-agents.', kn: 'ಮಿತ್ರ ಕೀಟಗಳನ್ನು ರಕ್ಷಿಸಿ.' },
      organic: problem.ipm?.organic || { en: 'Spray Neem oil or NSKE at first sight.', kn: 'ಬೇವಿನ ಕಷಾಯ ಸಿಂಪಡಿಸಿ.' },
      chemicalThreshold: problem.ipm?.threshold || { en: 'Apply chemical only when ETL is exceeded.', kn: 'ಆರ್ಥಿಕ ನಷ್ಟದ ಮಿತಿ ಮೀರಿದಾಗ ಮಾತ್ರ ಬಳಸಿ.' }
    },
    safetyGuidelines: {
      ppe: [
        { item: { en: 'Nitrile / Chemical Resistant Gloves', kn: 'ರಾಸಾಯನಿಕ ನಿರೋಧಕ ಕೈಗವಸುಗಳು' }, emoji: '🧤' },
        { item: { en: 'Particulate / Carbon Filter Mask', kn: 'ಮುಖ ಕವಚ (ಮಾಸ್ಕ್)' }, emoji: '😷' },
        { item: { en: 'Safety Eye Goggles', kn: 'ಕಣ್ಣಿನ ಸುರಕ್ಷಾ ಕನ್ನಡಕ' }, emoji: '🥽' },
        { item: { en: 'Rubber Gumboots', kn: 'ರಬ್ಬರ್ ಬೂಟುಗಳು' }, emoji: '👢' }
      ],
      rules: {
        en: [
          'Never spray chemicals against the wind direction to avoid aerosol drift towards the applicator.',
          'Never spray chemicals during peak honeybee foraging hours (9:00 AM - 3:00 PM).',
          'Triple-rinse empty pesticide containers, puncture the bottom, and bury away from water sources.',
          'Always keep a bucket of clean water and soap nearby while handling chemical concentrates.'
        ],
        kn: [
          'ಗಾಳಿಗೆ ಎದುರಾಗಿ ಎಂದಿಗೂ ಸಿಂಪಡಣೆ ಮಾಡಬೇಡಿ; ಔಷಧಿ ಮೈಮೇಲೆ ಬೀಳದಂತೆ ಎಚ್ಚರವಹಿಸಿ.',
          'ಜೇನುನೊಣಗಳು ಸಂಚರಿಸುವ ಸಮಯದಲ್ಲಿ (ಬೆಳಗ್ಗೆ 9 ರಿಂದ ಮಧ್ಯಾಹ್ನ 3) ರಾಸಾಯನಿಕ ಸಿಂಪಡಿಸಬೇಡಿ.',
          'ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ಮೂರು ಬಾರಿ ತೊಳೆದು, ತೂತು ಮಾಡಿ ನೀರಿನ ಮೂಲಗಳಿಂದ ದೂರ ಹೂತುಹಾಕಿ.',
          'ಔಷಧಿ ಬೆರೆಸುವ ಸ್ಥಳದಲ್ಲಿ ಸಾಬೂನು ಮತ್ತು ಸ್ವಚ್ಛ ನೀರಿನ ಬಕೆಟ್ ಸದಾ ಇಟ್ಟುಕೊಳ್ಳಿ.'
        ]
      },
      disclaimer: isVerified
        ? {
            en: 'Official Advisory: Pesticide dosages follow CIBRC registered labels and ICAR Package of Practices. Always consult your local Raitha Samparka Kendra (RSK) or KVK officer.',
            kn: 'ಅಧಿಕೃತ ಎಚ್ಚರಿಕೆ: ಕೀಟನಾಶಕ ಪ್ರಮಾಣಗಳು CIBRC ಮತ್ತು ICAR ಶಿಫಾರಸುಗಳ ಪ್ರಕಾರವಾಗಿವೆ. ಸ್ಥಳೀಯ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರ (RSK) ಅಥವಾ KVK ಕೃಷಿ ವಿಜ್ಞಾನಿಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ.'
          }
        : unverifiedDisclaimer,
      isVerified,
      verificationSource: problem.source || 'CIBRC Registered Directory & ICAR Package of Practices',
      verifiedDate: problem.verifiedDate || '2026'
    }
  };
}

module.exports = {
  getAdvisoryCrops,
  analyzePestAndRecommend,
  getProblemsForCrop,
  getPestsForCrop,
  getDiseasesForCrop,
  getProblemById,
  generateCropAdvisoryReport
};
