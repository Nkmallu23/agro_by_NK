const organicData = {
  intro: {
    title: { en: 'Introduction to Organic Farming', kn: 'ಸಾವಯವ ಕೃಷಿಯ ಪರಿಚಯ' },
    summary: {
      en: 'A holistic farming system that works in harmony with nature without toxic synthetic chemicals.',
      kn: 'ವಿಷಕಾರಿ ಸಂಶ್ಲೇಷಿತ ರಾಸಾಯನಿಕಗಳಿಲ್ಲದೆ ನೈಸರ್ಗಿಕ ತತ್ವಗಳೊಂದಿಗೆ ನಡೆಯುವ ಸುಸ್ಥಿರ ಕೃಷಿ ಪದ್ಧತಿ.'
    },
    principles: [
      { en: 'Health: Sustains soil, plant, animal, and human health.', kn: 'ಆರೋಗ್ಯ: ಮಣ್ಣು, ಬೆಳೆ, ಪ್ರಾಣಿ ಮತ್ತು ಮನುಷ್ಯರ ಆರೋಗ್ಯ ಸಂರಕ್ಷಣೆ.' },
      { en: 'Ecology: Works with living ecological systems and cycles.', kn: 'ಪರಿಸರ: ಪರಿಸರ ವ್ಯವಸ್ಥೆ ಮತ್ತು ಜೈವಿಕ ಚಕ್ರಗಳೊಂದಿಗೆ ಹೊಂದಾಣಿಕೆ.' },
      { en: 'Fairness: Ensures equity and justice for the environment and farmers.', kn: 'ನ್ಯಾಯ: ಪರಿಸರ ಮತ್ತು ರೈತರಿಗೆ ನ್ಯಾಯಯುತ ಜೀವನ.' },
      { en: 'Care: Precautionary and responsible management for future generations.', kn: 'ಕಾಳಜಿ: ಭವಿಷ್ಯದ ಪೀಳಿಗೆಗಾಗಿ ಜವಾಬ್ದಾರಿಯುತ ನಿರ್ವಹಣೆ.' }
    ]
  },
  vermicompost: {
    title: { en: 'Vermicompost Preparation', kn: 'ಎರೆಹುಳು ಗೊಬ್ಬರ ತಯಾರಿಕೆ' },
    materials: [
      { en: 'Earthworm species: Eisenia fetida (Red Wigglers) or Eudrilus eugeniae.', kn: 'ಎರೆಹುಳು ತಳಿ: ಐಸೀನಿಯಾ ಫೆಟಿಡಾ ಅಥವಾ ಯುಡ್ರಿಲಸ್ ಯುಜಿನಿಯೆ.' },
      { en: 'Cow dung: 15–20 days semi-decomposed.', kn: 'ಹಸುವಿನ ಸಗಣಿ: 15-20 ದಿನ ಹಳೆಯದಾದ ಅರೆ-ಕೊಳೆತ ಸಗಣಿ.' },
      { en: 'Agricultural dry biomass: Straw, leaves, vegetable waste.', kn: 'ಕೃಷಿ ತ್ಯಾಜ್ಯ: ಒಣ ಹುಲ್ಲು, ಎಲೆ, ತರಕಾರಿ ತ್ಯಾಜ್ಯ.' },
      { en: 'Shaded bed or tank (3m length × 1m width × 0.75m depth).', kn: 'ನೆರಳಿನ ಪಾತಿ ಅಥವಾ ತೊಟ್ಟಿ (3ಮೀ ಉದ್ದ × 1ಮೀ ಅಗಲ × 0.75ಮೀ ಆಳ).' }
    ],
    steps: [
      { step: 1, en: 'Create a base layer of dry twigs and coconut coir (5-10 cm) for drainage.', kn: 'ತಳದಲ್ಲಿ 5-10 ಸೆಂ.ಮೀ ಒಣ ಕಡ್ಡಿ ಮತ್ತು ತೆಂಗಿನ ನಾರಿನ ಪದರ ಹಾಕಿ.' },
      { step: 2, en: 'Add alternating layers of chopped agricultural waste and moist cow dung slurry.', kn: 'ಕೃಷಿ ತ್ಯಾಜ್ಯ ಮತ್ತು ಹಸುವಿನ ಸಗಣಿ ಸ್ಲರಿಯನ್ನು ಪರ್ಯಾಯ ಪದರಗಳಾಗಿ ಜೋಡಿಸಿ.' },
      { step: 3, en: 'Introduce 1 kg of earthworms per 1000 kg of waste once heat cools down (after 10 days).', kn: 'ಉಷ್ಣತೆ ಕಡಿಮೆಯಾದ ನಂತರ 1000 ಕೆಜಿ ತ್ಯಾಜ್ಯಕ್ಕೆ 1 ಕೆಜಿ ಎರೆಹುಳುಗಳನ್ನು ಬಿಡಿ.' },
      { step: 4, en: 'Maintain 60–70% moisture by sprinkling water regularly. Cover with moist gunny bags.', kn: 'ಶೇ.60-70 ತೇವಾಂಶ ಕಾಪಾಡಲು ನೀರು ಚಿಮುಕಿಸಿ, ಒದ್ದೆ ಗೋಣಿಚೀಲದಿಂದ ಮುಚ್ಚಿ.' },
      { step: 5, en: 'Harvest granular dark vermicompost in 45 to 60 days.', kn: '45 ರಿಂದ 60 ದಿನಗಳಲ್ಲಿ ಗಾಢ ಕಂದು ಬಣ್ಣದ ಚಹಾ ಪುಡಿಯಂತಹ ಗೊಬ್ಬರವನ್ನು ಸಂಗ್ರಹಿಸಿ.' }
    ]
  },
  neemManagement: {
    title: { en: 'Neem-Based Traditional Pest Management', kn: 'ಬೇವಿನ ಆಧಾರಿತ ಸಾಂಪ್ರದಾಯಿಕ ಕೀಟ ನಿರ್ವಹಣೆ' },
    recipes: [
      {
        name: { en: 'Neem Seed Kernel Extract (NSKE 5%)', kn: 'ಬೇವಿನ ಬೀಜದ ಕಷಾಯ (NSKE 5%)' },
        method: {
          en: 'Pound 50 g of good quality dry neem seeds into powder. Soak overnight in 1 liter of water. Filter through muslin cloth, add 1 ml mild soap, and spray immediately on crop foliage.',
          kn: '50 ಗ್ರಾಂ ಬೇವಿನ ಬೀಜವನ್ನು ಕುಟ್ಟಿ ಪುಡಿ ಮಾಡಿ, 1 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ರಾತ್ರಿ ನೆನೆಸಿ. ಬೆಳಿಗ್ಗೆ ಬಟ್ಟೆಯಲ್ಲಿ ಸೋಸಿ, 1 ಮಿ.ಲೀ ಸೋಪು ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.'
        },
        controls: { en: 'Caterpillars, aphids, whiteflies, leafhoppers, and early stage borers.', kn: 'ಕಂಬಳಿಹುಳು, ಹೇನು, ಬಿಳಿನೊಣ ಮತ್ತು ಎಲೆ ಜಿಗಿಹುಳುಗಳ ನಿಯಂತ್ರಣ.' }
      },
      {
        name: { en: 'Neem Cake Soil Application', kn: 'ಬೇವಿನ ಹಿಂಡಿ ಮಣ್ಣಿಗೆ ಹಾಕುವುದು' },
        method: {
          en: 'Apply 200–250 kg neem cake per acre during last ploughing.',
          kn: 'ಕೊನೆಯ ಉಳುಮೆ ಸಮಯದಲ್ಲಿ ಎಕರೆಗೆ 200-250 ಕೆಜಿ ಬೇವಿನ ಹಿಂಡಿ ಮಣ್ಣಿನಲ್ಲಿ ಸೇರಿಸಿ.'
        },
        controls: { en: 'Root-knot nematodes, white grubs, termite infestations, and soil-borne fungal pathogens.', kn: 'ಬೇರು ಗಂಟು ಜಂತುಹುಳು, ಗೊಣ್ಣೆ ಹುಳು ಮತ್ತು ಗೆದ್ದಲು ನಿಯಂತ್ರಣ.' }
      }
    ]
  },
  soilHealth: {
    title: { en: 'Soil Health Improvement & Natural Bio-inputs', kn: 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಮತ್ತು ನೈಸರ್ಗಿಕ ಜೈವಿಕ ದ್ರಾವಣಗಳು' },
    inputs: [
      {
        name: { en: 'Jeevamrutha (Liquid Bio-fertilizer)', kn: 'ಜೀವಾಮೃತ (ನೈಸರ್ಗಿಕ ಜೈವಿಕ ಗೊಬ್ಬರ)' },
        recipe: {
          en: 'Mix 10 kg native cow dung + 10 L cow urine + 2 kg jaggery + 2 kg gram flour (besan) + 1 handful fertile forest soil in 200 L water. Ferment for 48 hours in shade with twice daily stirring.',
          kn: '10 ಕೆಜಿ ದೇಸಿ ಹಸುವಿನ ಸಗಣಿ + 10 ಲೀಟರ್ ಗೋಮೂತ್ರ + 2 ಕೆಜಿ ಬೆಲ್ಲ + 2 ಕೆಜಿ ಕಡಲೆ ಹಿಟ್ಟು + ಒಂದು ಹಿಡಿ ಜೀವಂತ ಮಣ್ಣು ಬೆರೆಸಿ 200 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ 48 ಗಂಟೆ ನೆರಳಿನಲ್ಲಿ ಹುದುಗಿಸಿ.'
        },
        application: { en: 'Apply 200 L per acre through drip irrigation or flooding every 15 days.', kn: 'ಪ್ರತಿ 15 ದಿನಕ್ಕೊಮ್ಮೆ ಎಕರೆಗೆ 200 ಲೀಟರ್ ನೀರಾವರಿ ಜೊತೆ ಹಾಯಿಸಿ.' }
      },
      {
        name: { en: 'Green Manuring (ಹಸಿರೆಲೆ ಗೊಬ್ಬರ)', kn: 'ಹಸಿರೆಲೆ ಗೊಬ್ಬರ' },
        recipe: {
          en: 'Sow Sunnhemp (Crotalaria juncea) or Dhaincha (Sesbania aculeata) @ 20 kg/acre and incorporate into soil at 45 days (50% flowering).',
          kn: 'ಸೆಣಬು ಅಥವಾ ಡಯಾಂಚಾ ಬೀಜಗಳನ್ನು ಬಿತ್ತಿ, 45 ದಿನಗಳಲ್ಲಿ ಹೂವಾಡುವ ಹಂತದಲ್ಲಿ ಟ್ರ್ಯಾಕ್ಟರ್‌ನಿಂದ ಮಣ್ಣಿಗೆ ಸೇರಿಸಿ.'
        },
        application: { en: 'Adds 10–15 tonnes of organic biomass and fixes 60–80 kg atmospheric nitrogen per hectare.', kn: 'ಹೆಕ್ಟೇರಿಗೆ 10-15 ಟನ್ ಜೈವಿಕ ತ್ಯಾಜ್ಯ ಮತ್ತು 60-80 ಕೆಜಿ ಸಾರಜನಕವನ್ನು ಮಣ್ಣಿಗೆ ಒದಗಿಸುತ್ತದೆ.' }
      }
    ]
  },
  benefits: [
    { title: { en: 'Chemical Residue Free Food', kn: 'ವಿಷಮುಕ್ತ ಶುದ್ಧ ಆಹಾರ' }, desc: { en: 'Protects family health and provides safe produce.', kn: 'ಕುಟುಂಬದ ಆರೋಗ್ಯ ರಕ್ಷಣೆ ಮತ್ತು ಶುದ್ಧ ಆಹಾರ.' } },
    { title: { en: 'Restores Soil Microbes', kn: 'ಮಣ್ಣಿನ ಫಲವತ್ತತೆ ಮರುಸ್ಥಾಪನೆ' }, desc: { en: 'Earthworms and beneficial microbes multiply naturally.', kn: 'ಎರೆಹುಳು ಮತ್ತು ಮಿತ್ರ ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳು ವೃದ್ಧಿಯಾಗುತ್ತವೆ.' } },
    { title: { en: 'Reduces Input Costs', kn: 'ಕೃಷಿ ವೆಚ್ಚದಲ್ಲಿ ಇಳಿಕೆ' }, desc: { en: 'No expensive synthetic fertilizers or recurring spray expenses.', kn: 'ದುಬಾರಿ ರಸಗೊಬ್ಬರ ಮತ್ತು ಕೀಟನಾಶಕಗಳ ವೆಚ್ಚ ಉಳಿತಾಯ.' } },
    { title: { en: 'Water Conservation', kn: 'ನೀರಿನ ಸಂರಕ್ಷಣೆ' }, desc: { en: 'Soil organic carbon doubles water-holding capacity.', kn: 'ಮಣ್ಣಿನಲ್ಲಿ ತೇವಾಂಶ ಹಿಡಿದಿಟ್ಟುಕೊಳ್ಳುವ ಸಾಮರ್ಥ್ಯ ದ್ವಿಗುಣಗೊಳ್ಳುತ್ತದೆ.' } }
  ]
};

module.exports = organicData;

