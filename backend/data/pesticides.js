const pesticides = {
  rice: {
    stem_borer: {
      crop: 'Rice',
      pest: 'Stem Borer',
      managementRecommendation: {
        en: 'Clip seedling tips before transplanting to remove egg masses. Conserve predatory spiders. Install light traps and pheromone traps @ 8-10 traps/ha. Only consider chemical application when dead hearts exceed 10% in vegetative stage.',
        kn: 'ನಾಟಿಗೆ ಮುನ್ನ ಸಸಿಗಳ ತುದಿಯನ್ನು ಚಿವುಟಿ. ಹೆಕ್ಟೇರಿಗೆ 8-10 ಫೆರಮೋನ್ ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ. ಶೇ.10 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಹಾನಿಯಾದಾಗ ಮಾತ್ರ ಕೀಟನಾಶಕ ಪರಿಗಣಿಸಿ.'
      },
      whenNecessary: {
        en: 'Only when dead hearts exceed 10% in tillering or 2% white ears at panicle stage. Do not spray preventatively without visible pest threshold.',
        kn: 'ಡೆಡ್ ಹಾರ್ಟ್ ಶೇ.10 ಮೀರಿದಾಗ ಅಥವಾ ಬಿಳಿ ತೆನೆ ಶೇ.2 ಕ್ಕಿಂತ ಹೆಚ್ಚಾದಾಗ ಮಾತ್ರ. ಮುಂಜಾಗ್ರತೆಯಾಗಿ ಅನಗತ್ಯವಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ.'
      },
      activeIngredients: [
        { name: 'Chlorantraniliprole 0.4% G or 18.5% SC', class: 'Anthranilic diamide', toxicity: 'Green label (Low toxicity to non-targets)' },
        { name: 'Cartap hydrochloride 4% G or 50% SP', class: 'Nereistoxin analogue', toxicity: 'Blue label (Moderately toxic)' },
        { name: 'Fipronil 5% SC', class: 'Phenylpyrazole', toxicity: 'Yellow label (Highly toxic to aquatic life - use caution)' }
      ],
      labelPrecautions: {
        en: 'Apply strictly as per the central insecticide board approved product label. Keep 2 inches of standing water when using granular formulations. Do not disturb water for 48 hours.',
        kn: 'ಕೇಂದ್ರ ಕೀಟನಾಶಕ ಮಂಡಳಿ ಅನುಮೋದಿತ ಲೇಬಲ್ ಸೂಚನೆಗಳ ಪ್ರಕಾರ ಮಾತ್ರ ಬಳಸಿ. ಹರಳು ರೂಪದ ಔಷಧಿ ಹಾಕುವಾಗ ಗದ್ದೆಯಲ್ಲಿ 2 ಇಂಚು ನೀರು ಇರಲಿ.'
      },
      ppeRequired: ['Rubber boots', 'Nitrile chemical-resistant gloves', 'N95 or particulate face mask', 'Full sleeve cotton clothes', 'Eye protection goggles'],
      storageAndDisposal: {
        en: 'Store locked in original container above ground level, far away from animal feeds and drinking water. Triple rinse empty bottles, puncture to prevent reuse, and bury in a designated pit away from water bodies.',
        kn: 'ಮೂಲ ಡಬ್ಬಿಯಲ್ಲಿ ಬೀಗ ಹಾಕಿ ಪ್ರಾಣಿ ಆಹಾರ ಮತ್ತು ನೀರಿನಿಂದ ದೂರವಿಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ಮೂರು ಬಾರಿ ತೊಳೆದು, ಪುನರ್ಬಳಕೆ ಮಾಡದಂತೆ ತೂತು ಮಾಡಿ ಮಣ್ಣಿನಲ್ಲಿ ಹೂತುಹಾಕಿ.'
      },
      safetyWarnings: {
        en: 'CRITICAL: Never mix organophosphates with other chemicals. Never increase dosage beyond label recommendations. Toxic to honeybees and fish - do not spray near open water canals.',
        kn: 'ಎಚ್ಚರಿಕೆ: ತಜ್ಞರ ಅನುಮತಿಯಿಲ್ಲದೆ ಎರಡು ಕೀಟನಾಶಕಗಳನ್ನು ಎಂದಿಗೂ ಬೆರೆಸಬೇಡಿ. ಪ್ರಮಾಣವನ್ನು ಲೇಬಲ್ ಮಿತಿಗಿಂತ ಹೆಚ್ಚಿಸಬೇಡಿ. ಜೇನುಹುಳುಗಳಿಗೆ ಮತ್ತು ಮೀನುಗಳಿಗೆ ಹಾನಿಕಾರಕ.'
      }
    },
    brown_plant_hopper: {
      crop: 'Rice',
      pest: 'Brown Plant Hopper (BPH)',
      managementRecommendation: {
        en: 'Practice alternate wetting and drying. Avoid excessive nitrogenous fertilizers. Leave 30 cm alleyways every 2-3 meters. Conserve mirid bugs and spiders.',
        kn: 'ಆವರ್ತಕವಾಗಿ ಗದ್ದೆ ಒಣಗಿಸಿ ನೀರು ಕೊಡಿ. ಹೆಚ್ಚು ಯೂರಿಯಾ ಬಳಸಬೇಡಿ. 2-3 ಮೀಟರ್‌ಗೆ ಕಾಲುದಾರಿ ಬಿಡಿ.'
      },
      whenNecessary: {
        en: 'Only when hopper population exceeds 10–15 insects per hill before heading stage.',
        kn: 'ಪ್ರತಿ ಬುಡಕ್ಕೆ 10-15 ಕೀಟಗಳು ಕಂಡಾಗ ಮಾತ್ರ.'
      },
      activeIngredients: [
        { name: 'Pymetrozine 50% WDG', class: 'Pyridine azomethine', toxicity: 'Blue label' },
        { name: 'Trifiumezoppyrim 10% SC', class: 'Mesoionic', toxicity: 'Blue label' }
      ],
      labelPrecautions: {
        en: 'Direct spray strictly towards the base of the plant where hoppers aggregate. Follow recommended pre-harvest interval.',
        kn: 'ಸಿಂಪಡಣೆಯನ್ನು ಗಿಡದ ಬುಡಕ್ಕೆ ಗುರಿಯಾಗಿಸಿ. ಕೊಯ್ಲಿನ ಮುನ್ನ ಕಡ್ಡಾಯ ವಿಶ್ರಾಂತಿ ಅವಧಿ ಪಾಲಿಸಿ.'
      },
      ppeRequired: ['Face shield/mask', 'Rubber gloves', 'Protective apron', 'Boots'],
      storageAndDisposal: {
        en: 'Keep in dry, cool, well-ventilated storage. Never reuse containers for domestic storage.',
        kn: 'ತಂಪಾದ, ಗಾಳಿಯಾಡುವ ಜಾಗದಲ್ಲಿಡಿ. ಆಹಾರ ಮತ್ತು ಕುಡಿಯುವ ನೀರಿನ ಪಾತ್ರೆಗಳನ್ನಾಗಿ ಎಂದಿಗೂ ಬಳಸಬೇಡಿ.'
      },
      safetyWarnings: {
        en: 'Avoid resurgence! Synthetic pyrethroid sprays flare up BPH populations by killing natural predators.',
        kn: 'ಸಂಶ್ಲೇಷಿತ ಪೈರೆಥ್ರಾಯ್ಡ್ ಸಿಂಪಡಿಸಬೇಡಿ; ಅದು ಮಿತ್ರ ಕೀಟಗಳನ್ನು ಕೊಂದು ಬಿಪಿಎಚ್ ಸಂಖ್ಯೆಯನ್ನು ದುಪ್ಪಟ್ಟು ಮಾಡುತ್ತದೆ.'
      }
    }
  },
  ragi: {
    aphids: {
      crop: 'Ragi',
      pest: 'Aphids',
      managementRecommendation: {
        en: 'Spray 5% Neem Seed Kernel Extract (NSKE) or Neem oil 3000 ppm @ 3 ml/L with soapnut water. Conserve coccinellid ladybird beetles.',
        kn: 'ಶೇ.5 ರ ಬೇವಿನ ಬೀಜದ ಕಷಾಯ ಅಥವಾ ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಿಸಿ. ಲೇಡಿಬರ್ಡ್ ದುಂಬಿಗಳನ್ನು ಸಂರಕ್ಷಿಸಿ.'
      },
      whenNecessary: {
        en: 'Only when aphid colonies cover more than 20% of earheads and natural ladybirds are absent.',
        kn: 'ಶೇ.20 ಕ್ಕಿಂತ ಹೆಚ್ಚು ತೆನೆಗಳಲ್ಲಿ ಹೇನು ಬಾಧೆ ಇದ್ದಾಗ ಮಾತ್ರ.'
      },
      activeIngredients: [
        { name: 'Azadirachtin 1% (10000 ppm)', class: 'Botanical bio-pesticide', toxicity: 'Green label' },
        { name: 'Dimethoate 30% EC (Strictly as last resort)', class: 'Organophosphate', toxicity: 'Yellow label' }
      ],
      labelPrecautions: {
        en: 'Prioritize botanical sprays. Do not spray during peak midday sunshine.',
        kn: 'ಸಸ್ಯಜನ್ಯ ಕಷಾಯಗಳಿಗೆ ಆದ್ಯತೆ ನೀಡಿ. ಮಧ್ಯಾಹ್ನದ ಬಿಸಿಲಿನಲ್ಲಿ ಸಿಂಪಡಿಸಬೇಡಿ.'
      },
      ppeRequired: ['Cotton mask', 'Gloves', 'Long pants and sleeves'],
      storageAndDisposal: {
        en: 'Store away from sunlight. Keep away from domestic animals.',
        kn: 'ಬಿಸಿಲು ಬೀಳದಂತೆ ಶೇಖರಿಸಿ. ಜಾನುವಾರುಗಳಿಂದ ದೂರವಿಡಿ.'
      },
      safetyWarnings: {
        en: 'Do not harvest fodder from sprayed fields for at least 15 days.',
        kn: 'ಸಿಂಪಡಣೆ ಮಾಡಿದ ಹೊಲದ ಮೇವನ್ನು ಕನಿಷ್ಠ 15 ದಿನಗಳವರೆಗೆ ಜಾನುವಾರುಗಳಿಗೆ ತಿನ್ನಿಸಬೇಡಿ.'
      }
    }
  },
  cotton: {
    pink_bollworm: {
      crop: 'Cotton',
      pest: 'Pink Bollworm',
      managementRecommendation: {
        en: 'Install pheromone traps @ 5/ha for monitoring. Synchronize sowing with community farmers. Release Trichogramma egg parasitoids @ 1.5 lakh/ha.',
        kn: 'ಫೆರಮೋನ್ ಬಲೆ ಅಳವಡಿಸಿ. ಊರಿನ ಎಲ್ಲ ರೈತರು ಒಟ್ಟಿಗೆ ಬಿತ್ತನೆ ಮಾಡಿ. ಟ್ರೈಕೋಗ್ರಾಮಾ ಪರಾವಲಂಬಿ ಕೀಟಗಳನ್ನು ಬಿಡಿ.'
      },
      whenNecessary: {
        en: 'When 8 or more moths are trapped per night consecutively for 3 days or 10% green bolls show rosette flowers.',
        kn: 'ಸತತ 3 ದಿನಗಳ ಕಾಲ ಪ್ರತಿ ಬಲೆಗೆ 8 ಅಥವಾ ಹೆಚ್ಚು ಪತಂಗಗಳು ಬಿದ್ದಾಗ ಮಾತ್ರ.'
      },
      activeIngredients: [
        { name: 'Emamectin benzoate 5% SG', class: 'Avermectin', toxicity: 'Blue label' },
        { name: 'Chlorantraniliprole 18.5% SC', class: 'Diamide', toxicity: 'Green label' }
      ],
      labelPrecautions: {
        en: 'Read bottle label thoroughly. Never exceed recommended volume of water per acre.',
        kn: 'ಲೇಬಲ್ ವಿವರಗಳನ್ನು ಓದಿ. ಎಕರೆಗೆ ಶಿಫಾರಸು ಮಾಡಿದ ನೀರಿನ ಪ್ರಮಾಣವನ್ನು ಕಡಿಮೆ ಮಾಡಬೇಡಿ.'
      },
      ppeRequired: ['Mask with particulate filter', 'Chemical splash goggles', 'Rubber gloves', 'Protective gumboots'],
      storageAndDisposal: {
        en: 'Store in safe locked cupboard. Dispose of empty containers at municipal hazardous collection centers or safely bury.',
        kn: 'ಬೀಗ ಹಾಕಿದ ಕಪಾಟಿನಲ್ಲಿಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ವಿಲೇವಾರಿ ಮಾಡಿ.'
      },
      safetyWarnings: {
        en: 'Dangerous to aquatic life and honeybees. Do not spray during active bee foraging hours (9 AM - 3 PM).',
        kn: 'ಜೇನುನೊಣಗಳು ಪರಾಗಸ್ಪರ್ಶ ಮಾಡುವ ಸಮಯದಲ್ಲಿ (ಬೆಳಗ್ಗೆ 9 ರಿಂದ ಮಧ್ಯಾಹ್ನ 3 ರವರೆಗೆ) ಸಿಂಪಡಿಸಬೇಡಿ.'
      }
    }
  },
  tomato: {
    fruit_borer_t: {
      crop: 'Tomato',
      pest: 'Fruit Borer (Helicoverpa)',
      managementRecommendation: {
        en: 'Plant African marigold as trap crop (1 row marigold for every 16 rows of tomato). Handpick and destroy early instar larvae. Release Trichogramma pretiosum @ 1 lakh/ha.',
        kn: 'ಪ್ರತಿ 16 ಸಾಲು ಟೊಮೇಟೊಗೆ 1 ಸಾಲು ಚೆಂಡುಹೂ ಬೆಳೆಸಿ. ಹಾನಿಗೊಳಗಾದ ಕಾಯಿಗಳನ್ನು ಕಿತ್ತು ನಾಶಮಾಡಿ. ಟ್ರೈಕೋಗ್ರಾಮಾ ಪರಾವಲಂಬಿಗಳನ್ನು ಬಿಡಿ.'
      },
      whenNecessary: {
        en: 'Only when damaged fruit count exceeds 5% in sampling. Maintain strict Pre-Harvest Interval (PHI).',
        kn: 'ಕಾಯಿ ಹಾನಿ ಶೇ.5 ಕ್ಕಿಂತ ಹೆಚ್ಚಾದಾಗ ಮಾತ್ರ. ಕೊಯ್ಲಿನ ಮುನ್ನ ವಿಶ್ರಾಂತಿ ಅವಧಿ ಕಡ್ಡಾಯವಾಗಿ ಪಾಲಿಸಿ.'
      },
      activeIngredients: [
        { name: 'Bacillus thuringiensis var. kurstaki (Bt)', class: 'Microbial bio-pesticide', toxicity: 'Green label' },
        { name: 'HaNPV (Helicoverpa Nuclear Polyhedrosis Virus)', class: 'Viral bio-agent', toxicity: 'Green label' },
        { name: 'Indoxacarb 14.5% SC', class: 'Oxadiazine', toxicity: 'Blue label' }
      ],
      labelPrecautions: {
        en: 'Spray during evening hours as Bt and HaNPV are sensitive to UV sunlight. Strictly obey 5-day waiting period before picking tomatoes.',
        kn: 'ಸಂಜೆ ಹೊತ್ತು ಸಿಂಪಡಿಸಿ. ಹಣ್ಣು ಕೀಳುವ ಮೊದಲು ಕನಿಷ್ಠ 5 ದಿನಗಳ ಅಂತರ ಕಾಪಾಡಿ.'
      },
      ppeRequired: ['Face mask', 'Gloves', 'Apron', 'Eyewear'],
      storageAndDisposal: {
        en: 'Keep cool. Bio-pesticides lose efficacy if exposed to heat above 35°C.',
        kn: 'ತಂಪಾದ ಜಾಗದಲ್ಲಿಡಿ. ಜೈವಿಕ ಕೀಟನಾಶಕಗಳು ಅತಿಯಾದ ಬಿಸಿಲಿನಲ್ಲಿ ಶಕ್ತಿ ಕಳೆದುಕೊಳ್ಳುತ್ತವೆ.'
      },
      safetyWarnings: {
        en: 'Never consume freshly sprayed tomatoes without observing the pre-harvest interval and thorough washing with warm salt water.',
        kn: 'ಔಷಧಿ ಸಿಂಪಡಿಸಿದ ಟೊಮೇಟೊವನ್ನು ವಿಶ್ರಾಂತಿ ಅವಧಿ ಮುಗಿಯುವ ಮುನ್ನ ತಿನ್ನಬೇಡಿ. ಉಪ್ಪು ನೀರಿನಲ್ಲಿ ತೊಳೆದು ಬಳಸಿ.'
      }
    }
  }
};

module.exports = pesticides;

