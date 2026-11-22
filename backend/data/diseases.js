const diseases = [
  {
    id: 'rice_blast',
    crop: 'Rice',
    name: { en: 'Rice Blast (Magnaporthe oryzae)', kn: 'ಭತ್ತದ ಬೆಂಕಿ ರೋಗ (ಬ್ಲಾಸ್ಟ್)' },
    emoji: '🍂',
    severity: 'High',
    disclaimer: {
      en: 'DISCLAIMER: Educational information only. Visual identification cannot substitute for laboratory or extension officer confirmation.',
      kn: 'ಗಮನಿಸಿ: ಇದು ಶೈಕ್ಷಣಿಕ ಮಾಹಿತಿಗಾಗಿ ಮಾತ್ರ. ದೃಶ್ಯ ಗುರುತಿಸುವಿಕೆಯು ಪ್ರಯೋಗಾಲಯದ ಅಥವಾ ಕೃಷಿ ಅಧಿಕಾರಿಗಳ ದೃಢೀಕರಣಕ್ಕೆ ಬದಲಿಯಾಗಿರುವುದಿಲ್ಲ.'
    },
    symptoms: {
      en: [
        'Spindle-shaped elliptical lesions with gray-white centers and brown margins on leaves',
        'In panicle blast, neck becomes black, rotting, and grains remain empty/chaffy',
        'Nodes become black and break easily'
      ],
      kn: [
        'ಎಲೆಗಳ ಮೇಲೆ ಕಣ್ಣಿನಾಕಾರದ ಅಥವಾ ವಜ್ರಾಕಾರದ ಕಂದು ಅಂಚಿನ ಬೂದು ಚುಕ್ಕೆಗಳು',
        'ತೆನೆಯ ಕುತ್ತಿಗೆ ಕಪ್ಪಾಗಿ ಕೊಳೆತು ಜೊಳ್ಳು ಕಾಳುಗಳಾಗುವುದು',
        'ಗಂಟುಗಳು ಕಪ್ಪಾಗಿ ಸುಲಭವಾಗಿ ಮುರಿದು ಬೀಳುವುದು'
      ]
    },
    prevention: {
      en: [
        'Seed treatment with Trichoderma viride @ 4g/kg seed or Pseudomonas @ 10g/kg',
        'Avoid excessive dose of urea and staggered plantings',
        'Use resistant varieties like IR-64, MTU-1010, KRH-2'
      ],
      kn: [
        'ಟ್ರೈಕೋಡರ್ಮಾ 4 ಗ್ರಾಂ/ಕೆಜಿ ಬೀಜೋಪಚಾರ ಮಾಡಿ',
        'ಹೆಚ್ಚು ಯೂರಿಯಾ ಹಾಕಬೇಡಿ',
        'ರೋಗ ನಿರೋಧಕ ತಳಿಗಳನ್ನು ಬೆಳೆಯಿರಿ'
      ]
    },
    ipm: {
      en: 'Foliar spray of Pseudomonas fluorescens (0.2%) at tillering and panicle initiation. Apply silicon fertilizers to strengthen leaf cuticle.',
      kn: 'ಸೂಡೋಮೊನಾಸ್ ದ್ರಾವಣವನ್ನು ಸಿಂಪಡಿಸಿ. ಸಿಲಿಕಾನ್ ಗೊಬ್ಬರಗಳನ್ನು ನೀಡಿ ಎಲೆಯ ರಕ್ಷಣಾ ಪದರ ಗಟ್ಟಿಗೊಳಿಸಿ.'
    }
  },
  {
    id: 'tomato_early_blight',
    crop: 'Tomato',
    name: { en: 'Early Blight (Alternaria solani)', kn: 'ಟೊಮೇಟೊ ಮುಂಚಿನ ಕರಕಲು ರೋಗ' },
    emoji: '🍅',
    severity: 'Medium',
    disclaimer: {
      en: 'DISCLAIMER: For educational awareness only. Confirm with local KVK before treatment.',
      kn: 'ಗಮನಿಸಿ: ಶೈಕ್ಷಣಿಕ ಅರಿವಿಗಾಗಿ ಮಾತ್ರ. ಚಿಕಿತ್ಸೆ ಮುನ್ನ ಕೆವಿಕೆ ವಿಜ್ಞಾನಿಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ.'
    },
    symptoms: {
      en: [
        'Concentric target-board rings on older lower leaves',
        'Dark sunken leathery lesions on fruit stem ends',
        'Premature defoliation exposing green fruits to sunscald'
      ],
      kn: [
        'ಹಳೆಯ ಎಲೆಗಳ ಮೇಲೆ ಗುರಿ ಹಲಗೆಯಂತಹ (ಟಾರ್ಗೆಟ್ ಬೋರ್ಡ್) ವೃತ್ತಾಕಾರದ ಕಪ್ಪು ಕಲೆಗಳು',
        'ಹಣ್ಣಿನ ತೊಟ್ಟಿನ ಬಳಿ ಕಪ್ಪು ಚರ್ಮದಂತಹ ಕಲೆಗಳು',
        'ಎಲೆಗಳು ಉದುರಿ ಬಿಸಿಲಿನಿಂದ ಕಾಯಿಗಳು ಸುಡುವುದು'
      ]
    },
    prevention: {
      en: [
        'Remove lower infected leaves touching the soil',
        'Stake tomato plants to improve air circulation',
        'Apply plastic mulch or straw mulch to prevent soil splashing'
      ],
      kn: [
        'ಮಣ್ಣಿಗೆ ತಾಗುವ ಕೆಳಗಿನ ಎಲೆಗಳನ್ನು ತೆಗೆಯಿರಿ',
        'ಗಿಡಗಳಿಗೆ ಗೂಟ ಕಟ್ಟಿ ಗಾಳಿಯಾಡುವಂತೆ ಮಾಡಿ',
        'ಮಣ್ಣಿನ ಹನಿಗಳು ಎಲೆಗಳಿಗೆ ಸಿಡಿಯದಂತೆ ಮಲ್ಚಿಂಗ್ ಬಳಸಿ'
      ]
    },
    ipm: {
      en: 'Spray sour buttermilk (5%) + Hing (0.5g/L) every 10 days. Copper hydroxide (Blue copper) strictly at approved label rates.',
      kn: 'ಹುಳಿ ಮಜ್ಜಿಗೆ ಮತ್ತು ಇಂಗಿನ ದ್ರಾವಣವನ್ನು 10 ದಿನಗಳಿಗೊಮ್ಮೆ ಸಿಂಪಡಿಸಿ.'
    }
  },
  {
    id: 'chilli_anthracnose',
    crop: 'Chilli',
    name: { en: 'Anthracnose & Die-back (Colletotrichum capsici)', kn: 'ಮೆಣಸಿನಕಾಯಿ ಹಣ್ಣು ಕೊಳೆ ಮತ್ತು ತುದಿಯೊಣಗು ರೋಗ' },
    emoji: '🌶️',
    severity: 'High',
    disclaimer: {
      en: 'DISCLAIMER: Educational information only. Do not rely exclusively on symptoms.',
      kn: 'ಗಮನಿಸಿ: ಶೈಕ್ಷಣಿಕ ಮಾಹಿತಿ ಮಾತ್ರ.'
    },
    symptoms: {
      en: [
        'Circular or sunken necrotic spots with black concentric rings on ripe fruits',
        'Die-back: twigs dry up from tip downwards, turning straw-colored'
      ],
      kn: [
        'ಹಣ್ಣುಗಳ ಮೇಲೆ ಕಪ್ಪು ವೃತ್ತಾಕಾರದ ಕುಳಿಬಿದ್ದ ಕಲೆಗಳು',
        'ರೆಂಬೆಗಳು ಮೇಲಿನಿಂದ ಕೆಳಕ್ಕೆ ಒಣಗುತ್ತಾ ಹುಲ್ಲಿನ ಬಣ್ಣಕ್ಕೆ ತಿರುಗುವುದು'
      ]
    },
    prevention: {
      en: [
        'Collect and destroy infected fruits and twigs',
        'Seed treatment with Trichoderma viride @ 5g/kg seed',
        'Avoid overhead sprinkler irrigation during fruiting stage'
      ],
      kn: [
        'ರೋಗಪೀಡಿತ ಹಣ್ಣು ಮತ್ತು ರೆಂಬೆಗಳನ್ನು ಹೊಲದಿಂದ ಹೊರಹಾಕಿ ನಾಶಪಡಿಸಿ',
        'ಟ್ರೈಕೋಡರ್ಮಾದಿಂದ ಬೀಜೋಪಚಾರ ಮಾಡಿ',
        'ಕಾಯಿ ಕಟ್ಟುವ ಹಂತದಲ್ಲಿ ಸ್ಪ್ರಿಂಕ್ಲರ್ ನೀರಾವರಿ ಬಳಸಬೇಡಿ'
      ]
    },
    ipm: {
      en: 'Spray Trichoderma harzianum or Bacillus subtilis (10g/L). Maintain clean spacing.',
      kn: 'ಜೈವಿಕ ಶಿಲೀಂಧ್ರನಾಶಕಗಳನ್ನು ಬಳಸಿ.'
    }
  }
];

module.exports = diseases;

