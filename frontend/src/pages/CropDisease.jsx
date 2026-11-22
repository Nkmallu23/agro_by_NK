import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import Card from '../components/Card';
import Modal from '../components/Modal';
import SearchBar from '../components/SearchBar';
import VoiceButton from '../components/VoiceButton';
import LoadingSpinner from '../components/LoadingSpinner';

const CROPS_DATA = [
  {
    id: 'rice',
    name: { en: 'Rice', kn: 'ಭತ್ತ' },
    emoji: '🌾',
    diseases: [
      {
        id: 'blast',
        name: { en: 'Rice Blast', kn: 'ಭತ್ತದ ಬ್ಲಾಸ್ಟ್' },
        emoji: '🍂',
        severity: 'severe',
        symptoms: {
          en: [
            'Diamond-shaped lesions on leaves with grey center and brown border',
            'Lesions may enlarge and kill entire leaves',
            'Node blast causes black/brown nodes that break easily',
            'Panicle blast leads to white, empty panicles (neck rot)',
          ],
          kn: [
            'ಎಲೆಗಳ ಮೇಲೆ ವಜ್ರಾಕಾರದ ಗಾಯಗಳು',
            'ಗಾಯಗಳು ದೊಡ್ಡದಾಗಿ ಎಲೆಗಳನ್ನು ಕೊಲ್ಲಬಹುದು',
            'ಕಪ್ಪು/ಕಂದು ಗಂಟುಗಳು ಸುಲಭವಾಗಿ ಮುರಿಯುತ್ತವೆ',
            'ಬಿಳಿ ಖಾಲಿ ತೆನೆಗಳು',
          ],
        },
        prevention: {
          en: [
            'Use resistant varieties (e.g., IR-64, MTU-1010)',
            'Avoid excess nitrogen fertilization',
            'Maintain proper spacing (20×15 cm)',
            'Seed treatment with Tricyclazole 75% WP',
          ],
          kn: [
            'ನಿರೋಧಕ ತಳಿಗಳನ್ನು ಬಳಸಿ',
            'ಹೆಚ್ಚು ಸಾರಜನಕ ಹಾಕಬೇಡಿ',
            'ಸರಿಯಾದ ಅಂತರ ಕಾಪಾಡಿ',
          ],
        },
        ipm: {
          en: 'Apply Trichoderma viride (5g/kg seed) as seed treatment. Use silicon-rich fertilizers. Spray Pseudomonas fluorescens at 10g/L water at tillering stage. Burn crop residues after harvest.',
          kn: 'ಬೀಜ ಸಂಸ್ಕರಣೆಯಾಗಿ ಟ್ರೈಕೋಡರ್ಮಾ ವಿರಿಡೆ ಬಳಸಿ.',
        },
      },
      {
        id: 'blight',
        name: { en: 'Bacterial Leaf Blight', kn: 'ಬ್ಯಾಕ್ಟೀರಿಯಾ ಎಲೆ ಕೊಳೆ' },
        emoji: '🦠',
        severity: 'severe',
        symptoms: {
          en: [
            'Water-soaked lesions starting from leaf tips and margins',
            'Lesions turn yellow then grey-white as they dry',
            'Wavy margins along veins',
            'Milky bacterial ooze on leaf surface in morning',
          ],
          kn: [
            'ಎಲೆ ತುದಿಗಳಿಂದ ನೀರಿನಲ್ಲಿ ನೆನೆಸಿದ ಗಾಯಗಳು',
            'ಗಾಯಗಳು ಹಳದಿ ನಂತರ ಬೂದು-ಬಿಳಿ',
          ],
        },
        prevention: {
          en: [
            'Use certified disease-free seeds',
            'Balanced NPK fertilization',
            'Avoid field-to-field water flow',
            'Drain fields before harvest',
          ],
          kn: [
            'ರೋಗ-ಮುಕ್ತ ಬೀಜಗಳನ್ನು ಬಳಸಿ',
            'ಸಮತೋಲಿತ NPK ಗೊಬ್ಬರ',
          ],
        },
        ipm: {
          en: 'Soak seeds in Streptocycline (0.01%) for 12 hours. Apply neem cake at 150 kg/ha. Spray copper hydroxide 77% WP at 2.5g/L if disease appears. Remove infected plant debris.',
          kn: 'ಬೀಜಗಳನ್ನು ಸ್ಟ್ರೆಪ್ಟೋಸೈಕ್ಲಿನ್‌ನಲ್ಲಿ 12 ಗಂಟೆ ನೆನೆಸಿ.',
        },
      },
      {
        id: 'sheath-blight',
        name: { en: 'Sheath Blight', kn: 'ಹೊದಿಕೆ ಕೊಳೆ' },
        emoji: '🟤',
        severity: 'moderate',
        symptoms: {
          en: [
            'Oval or irregular greenish-grey lesions on leaf sheaths near water line',
            'Lesions enlarge and coalesce forming irregular patches',
            'Infected sheaths rot, causing lodging',
            'Panicles may not emerge fully',
          ],
          kn: [
            'ಎಲೆ ಹೊದಿಕೆಗಳ ಮೇಲೆ ಅಂಡಾಕಾರದ ಗಾಯಗಳು',
            'ಸೋಂಕಿತ ಹೊದಿಕೆಗಳು ಕೊಳೆಯುತ್ತವೆ',
          ],
        },
        prevention: {
          en: [
            'Avoid dense planting',
            'Proper water management – alternate wetting and drying',
            'Remove sclerotia floating on water',
            'Balanced fertilization',
          ],
          kn: [
            'ದಟ್ಟ ನಾಟಿ ಮಾಡಬೇಡಿ',
            'ಸರಿಯಾದ ನೀರಿನ ನಿರ್ವಹಣೆ',
          ],
        },
        ipm: {
          en: 'Apply Trichoderma harzianum at 2.5 kg/ha mixed with FYM. Spray Validamycin 3% SL at 2ml/L. Biocontrol with Pseudomonas fluorescens.',
          kn: 'ಟ್ರೈಕೋಡರ್ಮಾ ಹರ್ಜಿಯಾನಮ್ ಬಳಸಿ.',
        },
      },
    ],
  },
  {
    id: 'tomato',
    name: { en: 'Tomato', kn: 'ಟೊಮೆಟೊ' },
    emoji: '🍅',
    diseases: [
      {
        id: 'early-blight',
        name: { en: 'Early Blight', kn: 'ಆರಂಭಿಕ ಕೊಳೆ' },
        emoji: '🟫',
        severity: 'moderate',
        symptoms: {
          en: [
            'Dark brown concentric ring spots on lower leaves (target board pattern)',
            'Yellowing around spots',
            'Leaves wilt and drop prematurely',
            'Dark sunken spots on fruits near stem',
          ],
          kn: [
            'ಕೆಳ ಎಲೆಗಳ ಮೇಲೆ ಕಡು ಕಂದು ಕೇಂದ್ರೀಕೃತ ಉಂಗುರ ಕಲೆಗಳು',
            'ಕಲೆಗಳ ಸುತ್ತ ಹಳದಿ',
            'ಎಲೆಗಳು ಬಾಡಿ ಬೀಳುತ್ತವೆ',
          ],
        },
        prevention: {
          en: [
            'Use certified disease-free seeds and transplants',
            'Practice 3-year crop rotation (avoid solanaceae)',
            'Mulch around plants to prevent soil splash',
            'Ensure good air circulation with proper spacing',
          ],
          kn: [
            'ರೋಗ-ಮುಕ್ತ ಬೀಜ ಬಳಸಿ',
            '3 ವರ್ಷ ಬೆಳೆ ಸರದಿ ಅನುಸರಿಸಿ',
            'ಸರಿಯಾದ ಅಂತರ ಕಾಪಾಡಿ',
          ],
        },
        ipm: {
          en: 'Spray Mancozeb 75% WP at 2.5g/L at disease onset. Apply Trichoderma viride as soil drench. Use neem oil spray (5ml/L) preventatively. Remove and destroy infected leaves promptly.',
          kn: 'ರೋಗ ಕಾಣಿಸಿಕೊಂಡಾಗ ಮ್ಯಾನ್ಕೋಜೆಬ್ ಸಿಂಪಡಿಸಿ.',
        },
      },
      {
        id: 'late-blight',
        name: { en: 'Late Blight', kn: 'ತಡವಾದ ಕೊಳೆ' },
        emoji: '🖤',
        severity: 'severe',
        symptoms: {
          en: [
            'Large dark water-soaked lesions on leaves',
            'White fuzzy mold growth on underside of leaves in humid conditions',
            'Rapid plant collapse in cool wet weather',
            'Brown firm rot on green and ripe fruits',
          ],
          kn: [
            'ಎಲೆಗಳ ಮೇಲೆ ದೊಡ್ಡ ಕಪ್ಪು ಗಾಯಗಳು',
            'ಎಲೆಗಳ ಕೆಳಭಾಗದಲ್ಲಿ ಬಿಳಿ ಶಿಲೀಂಧ್ರ ಬೆಳವಣಿಗೆ',
            'ತಂಪಾದ ಆರ್ದ್ರ ಹವಾಮಾನದಲ್ಲಿ ತ್ವರಿತ ಕುಸಿತ',
          ],
        },
        prevention: {
          en: [
            'Grow resistant varieties (Arka Rakshak, Arka Samrat)',
            'Avoid overhead irrigation',
            'Ensure good drainage and air circulation',
            'Do not work in fields when foliage is wet',
          ],
          kn: [
            'ನಿರೋಧಕ ತಳಿಗಳನ್ನು ಬೆಳೆಸಿ',
            'ಮೇಲ್ಭಾಗದ ನೀರಾವರಿ ತಪ್ಪಿಸಿ',
          ],
        },
        ipm: {
          en: 'Spray Metalaxyl + Mancozeb (Ridomil Gold) at 2.5g/L at first sign. Copper-based fungicides as preventive. Destroy infected plants immediately. Use drip irrigation.',
          kn: 'ಮೊದಲ ಲಕ್ಷಣದಲ್ಲಿ ಮೆಟಾಲಾಕ್ಸಿಲ್ + ಮ್ಯಾನ್ಕೋಜೆಬ್ ಸಿಂಪಡಿಸಿ.',
        },
      },
      {
        id: 'leaf-curl',
        name: { en: 'Tomato Leaf Curl Virus', kn: 'ಟೊಮೆಟೊ ಎಲೆ ಸುರುಳಿ ವೈರಸ್' },
        emoji: '🌀',
        severity: 'severe',
        symptoms: {
          en: [
            'Upward curling and cupping of leaves',
            'Leaves become leathery, thick, and yellow-green',
            'Stunted plant growth',
            'Severely reduced fruit set',
          ],
          kn: [
            'ಎಲೆಗಳ ಮೇಲ್ಮುಖ ಸುರುಳಿ',
            'ಎಲೆಗಳು ದಪ್ಪ ಮತ್ತು ಹಳದಿ-ಹಸಿರು',
            'ಗಿಡ ಬೆಳವಣಿಗೆ ಕುಂಠಿತ',
          ],
        },
        prevention: {
          en: [
            'Use virus-resistant varieties (Arka Ananya)',
            'Control whitefly vector with yellow sticky traps',
            'Raise seedlings under nylon net (40-mesh)',
            'Remove and destroy infected plants early',
          ],
          kn: [
            'ವೈರಸ್-ನಿರೋಧಕ ತಳಿ ಬಳಸಿ',
            'ಹಳದಿ ಅಂಟು ಬಲೆಗಳಿಂದ ಬಿಳಿನೊಣ ನಿಯಂತ್ರಿಸಿ',
          ],
        },
        ipm: {
          en: 'Install yellow sticky traps (12/acre). Spray neem oil (5ml/L) every 10 days. Imidacloprid 17.8% SL at 0.3ml/L for severe whitefly. Use reflective mulch to repel whiteflies.',
          kn: 'ಹಳದಿ ಅಂಟು ಬಲೆಗಳನ್ನು ಸ್ಥಾಪಿಸಿ.',
        },
      },
    ],
  },
  {
    id: 'ragi',
    name: { en: 'Ragi (Finger Millet)', kn: 'ರಾಗಿ' },
    emoji: '🌿',
    diseases: [
      {
        id: 'ragi-blast',
        name: { en: 'Finger Millet Blast', kn: 'ರಾಗಿ ಬ್ಲಾಸ್ಟ್' },
        emoji: '💥',
        severity: 'severe',
        symptoms: {
          en: [
            'Spindle-shaped spots on leaves with brown margins and grey center',
            'Neck blast: brown/black discoloration at base of finger',
            'Finger blast: partial or complete chaffy fingers',
            'Severe cases lead to 80-90% yield loss',
          ],
          kn: [
            'ಎಲೆಗಳ ಮೇಲೆ ಕದಿರಾಕಾರದ ಕಲೆಗಳು',
            'ಕುತ್ತಿಗೆ ಬ್ಲಾಸ್ಟ್',
            'ತೀವ್ರ ಸಂದರ್ಭಗಳಲ್ಲಿ 80-90% ಇಳುವರಿ ನಷ್ಟ',
          ],
        },
        prevention: {
          en: [
            'Use resistant varieties (GPU-28, GPU-67, ML-365)',
            'Treat seed with Carbendazim 50% WP at 2g/kg',
            'Avoid late planting',
            'Do not apply excess nitrogen',
          ],
          kn: [
            'ನಿರೋಧಕ ತಳಿಗಳನ್ನು ಬಳಸಿ (GPU-28, GPU-67)',
            'ಬೀಜ ಸಂಸ್ಕರಣೆ ಮಾಡಿ',
          ],
        },
        ipm: {
          en: 'Seed treatment with Trichoderma viride at 4g/kg. Spray Tricyclazole 75% WP at 0.6g/L at boot leaf stage and finger emergence. Foliar spray of Carbendazim at 1g/L if symptoms appear.',
          kn: 'ಟ್ರೈಕೋಡರ್ಮಾ ವಿರಿಡೆಯೊಂದಿಗೆ ಬೀಜ ಸಂಸ್ಕರಣೆ.',
        },
      },
      {
        id: 'ragi-smut',
        name: { en: 'Grain Smut', kn: 'ಕಾಳು ಹೊಟ್ಟೆ ರೋಗ' },
        emoji: '⚫',
        severity: 'mild',
        symptoms: {
          en: [
            'Individual grains replaced by dark brown/black smut balls',
            'Smut balls larger than normal grains',
            'Dark powdery mass released when crushed',
            'Usually affects only a few fingers per ear',
          ],
          kn: [
            'ವೈಯಕ್ತಿಕ ಕಾಳುಗಳ ಬದಲು ಕಪ್ಪು ಉಂಡೆಗಳು',
            'ಕೆಲವು ಬೆರಳುಗಳಿಗೆ ಮಾತ್ರ ಪರಿಣಾಮ',
          ],
        },
        prevention: {
          en: [
            'Use smut-free seed from certified sources',
            'Remove and destroy infected ear heads before harvesting',
            'Seed treatment with Thiram at 3g/kg seed',
            'Crop rotation with non-cereal crops',
          ],
          kn: [
            'ಪ್ರಮಾಣಿತ ಮೂಲಗಳಿಂದ ಬೀಜ ಬಳಸಿ',
            'ಸೋಂಕಿತ ತೆನೆಗಳನ್ನು ತೆಗೆದು ನಾಶಮಾಡಿ',
          ],
        },
        ipm: {
          en: 'Seed treatment with Carbendazim 50% WP at 2g/kg. Remove and burn infected fingers before smut balls rupture. Maintain field hygiene.',
          kn: 'ಕಾರ್ಬೆಂಡಜಿಮ್‌ನೊಂದಿಗೆ ಬೀಜ ಸಂಸ್ಕರಣೆ.',
        },
      },
    ],
  },
  {
    id: 'groundnut',
    name: { en: 'Groundnut', kn: 'ಕಡಲೆಕಾಯಿ' },
    emoji: '🥜',
    diseases: [
      {
        id: 'tikka',
        name: { en: 'Tikka Disease (Leaf Spot)', kn: 'ಟಿಕ್ಕಾ ರೋಗ' },
        emoji: '🔵',
        severity: 'moderate',
        symptoms: {
          en: [
            'Early leaf spot: brown spots with yellow halo on upper leaf surface',
            'Late leaf spot: dark brown to black spots on lower surface',
            'Severe defoliation leading to reduced pod filling',
            'Spots may coalesce covering entire leaf',
          ],
          kn: [
            'ಮೇಲ್ಮೈಯಲ್ಲಿ ಹಳದಿ ಅಂಚಿನ ಕಂದು ಕಲೆಗಳು',
            'ಕೆಳಭಾಗದಲ್ಲಿ ಕಡು ಕಂದು ಕಲೆಗಳು',
            'ತೀವ್ರ ಎಲೆ ಉದುರುವಿಕೆ',
          ],
        },
        prevention: {
          en: [
            'Grow resistant varieties (GPBD-4, ICGV-91114)',
            'Deep summer plowing to bury infected debris',
            'Crop rotation with cereals',
            'Treat seed with Thiram + Carbendazim (2+1 g/kg)',
          ],
          kn: [
            'ನಿರೋಧಕ ತಳಿ ಬಳಸಿ (GPBD-4)',
            'ಬೇಸಿಗೆ ಆಳ ಉಳುಮೆ',
          ],
        },
        ipm: {
          en: 'Spray Chlorothalonil 75% WP at 2g/L at 35 and 50 DAS. Apply neem cake at 200 kg/ha at sowing. Use Trichoderma viride as seed treatment. Intercrop with pearl millet.',
          kn: '35 ಮತ್ತು 50 DAS ನಲ್ಲಿ ಕ್ಲೋರೋಥಲೋನಿಲ್ ಸಿಂಪಡಿಸಿ.',
        },
      },
      {
        id: 'rust',
        name: { en: 'Groundnut Rust', kn: 'ಕಡಲೆಕಾಯಿ ತುಕ್ಕು' },
        emoji: '🟠',
        severity: 'moderate',
        symptoms: {
          en: [
            'Orange-brown rust pustules on lower leaf surface',
            'Corresponding spots visible on upper surface',
            'Pustules release powdery orange-red spores',
            'Premature leaf fall and poor pod development',
          ],
          kn: [
            'ಎಲೆ ಕೆಳಭಾಗದಲ್ಲಿ ಕಿತ್ತಳೆ-ಕಂದು ತುಕ್ಕು ಹುಣ್ಣುಗಳು',
            'ಪುಡಿ ಕಿತ್ತಳೆ-ಕೆಂಪು ಬೀಜಕಗಳು',
          ],
        },
        prevention: {
          en: [
            'Grow tolerant varieties (GPBD-4)',
            'Early sowing to escape disease',
            'Avoid planting near infected old groundnut fields',
            'Remove volunteer groundnut plants',
          ],
          kn: [
            'ಸಹಿಷ್ಣು ತಳಿ ಬಳಸಿ',
            'ಬೇಗ ಬಿತ್ತನೆ ಮಾಡಿ',
          ],
        },
        ipm: {
          en: 'Spray Mancozeb 75% WP at 2.5g/L at first sign of pustules. Follow up with Hexaconazole 5% EC at 2ml/L after 15 days. Neem oil spray at 3% concentration as preventive.',
          kn: 'ಮೊದಲ ಲಕ್ಷಣದಲ್ಲಿ ಮ್ಯಾನ್ಕೋಜೆಬ್ ಸಿಂಪಡಿಸಿ.',
        },
      },
    ],
  },
];

const severityConfig = {
  mild: { label: { en: 'Mild', kn: 'ಸೌಮ್ಯ' }, color: 'bg-yellow-100 text-yellow-800 border-yellow-300', dot: 'bg-yellow-400' },
  moderate: { label: { en: 'Moderate', kn: 'ಮಧ್ಯಮ' }, color: 'bg-orange-100 text-orange-800 border-orange-300', dot: 'bg-orange-400' },
  severe: { label: { en: 'Severe', kn: 'ತೀವ್ರ' }, color: 'bg-red-100 text-red-800 border-red-300', dot: 'bg-red-400' },
};

export default function CropDisease() {
  const { t, language } = useLanguage();
  const [selectedCrop, setSelectedCrop] = useState('all');
  const [search, setSearch] = useState('');
  const [expandedDisease, setExpandedDisease] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const filteredCrops = selectedCrop === 'all' ? CROPS_DATA : CROPS_DATA.filter((c) => c.id === selectedCrop);

  const allDiseases = filteredCrops.flatMap((crop) =>
    crop.diseases.map((d) => ({ ...d, crop }))
  );

  const filteredDiseases = allDiseases.filter((d) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      d.name.en.toLowerCase().includes(q) ||
      d.name.kn.includes(q) ||
      d.crop.name.en.toLowerCase().includes(q)
    );
  });

  const toggleDisease = (id) => {
    setExpandedDisease((prev) => (prev === id ? null : id));
  };

  const getDiseaseVoiceText = (disease) => {
    const lang = language;
    const name = disease.name[lang];
    const symptoms = disease.symptoms[lang].join('. ');
    const prevention = disease.prevention[lang].join('. ');
    return `${name}. ${lang === 'kn' ? 'ಲಕ್ಷಣಗಳು' : 'Symptoms'}: ${symptoms}. ${lang === 'kn' ? 'ತಡೆಗಟ್ಟುವಿಕೆ' : 'Prevention'}: ${prevention}. ${disease.ipm[lang]}`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-green-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 to-emerald-600 text-white">
        <div className="max-w-5xl mx-auto px-4 py-10 sm:py-14 text-center">
          <div className="text-5xl mb-3">🔬</div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            {language === 'kn' ? 'ಬೆಳೆ ರೋಗ ಜಾಗೃತಿ' : 'Crop Disease Awareness'}
          </h1>
          <p className="text-green-100 text-lg max-w-xl mx-auto">
            {language === 'kn'
              ? 'ಬೆಳೆ ರೋಗಗಳನ್ನು ಗುರುತಿಸಿ, ತಡೆಗಟ್ಟಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ'
              : 'Identify, prevent and manage crop diseases for better yields'}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* DISCLAIMER */}
        <div className="bg-amber-50 border-2 border-amber-400 rounded-xl p-4 mb-6 flex items-start gap-3">
          <span className="text-2xl flex-shrink-0">⚠️</span>
          <div>
            <p className="font-bold text-amber-800 text-sm">
              {language === 'kn' ? 'ಮುಖ್ಯ ಸೂಚನೆ' : 'Important Disclaimer'}
            </p>
            <p className="text-amber-700 text-sm mt-1">
              {language === 'kn'
                ? 'ಚಿತ್ರ-ಆಧಾರಿತ ಸಲಹೆಗಳು ಶೈಕ್ಷಣಿಕ ಉದ್ದೇಶಗಳಿಗಾಗಿ ಮಾತ್ರ ಮತ್ತು ದೃಢೀಕರಿಸಿದ ರೋಗನಿರ್ಣಯವಲ್ಲ. ದೃಢೀಕರಣಕ್ಕಾಗಿ ಯಾಯಾಗಿಲೂ ಸ್ಥಳೀಯ ಕೃಷಿ ವಿಸ್ತರಣಾ ಅಧಿಕಾರಿಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ.'
                : 'Image-based suggestions are for educational purposes only and are NOT a confirmed diagnosis. Always consult local agriculture extension officers for confirmation.'}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6 space-y-3 sm:space-y-0 sm:flex sm:items-center sm:gap-4">
          <div className="flex-1">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder={language === 'kn' ? 'ರೋಗಗಳನ್ನು ಹುಡುಕಿ...' : 'Search diseases...'}
            />
          </div>
          <div className="flex-shrink-0">
            <label className="text-xs font-medium text-gray-500 block mb-1">
              {language === 'kn' ? 'ಬೆಳೆ ಆಯ್ಕೆ' : 'Filter by Crop'}
            </label>
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="w-full sm:w-48 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-400 focus:border-green-400"
            >
              <option value="all">{language === 'kn' ? 'ಎಲ್ಲಾ ಬೆಳೆಗಳು' : 'All Crops'}</option>
              {CROPS_DATA.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.emoji} {c.name[language]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Summary Counts */}
        <div className="flex flex-wrap gap-2 mb-6">
          {CROPS_DATA.map((crop) => (
            <button
              key={crop.id}
              onClick={() => setSelectedCrop(crop.id === selectedCrop ? 'all' : crop.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                selectedCrop === crop.id
                  ? 'bg-green-600 text-white shadow-md'
                  : 'bg-white border border-gray-200 text-gray-700 hover:bg-green-50 hover:border-green-300'
              }`}
            >
              <span>{crop.emoji}</span>
              <span>{crop.name[language]}</span>
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${selectedCrop === crop.id ? 'bg-white/20' : 'bg-gray-100'}`}>
                {crop.diseases.length}
              </span>
            </button>
          ))}
        </div>

        {/* Disease Cards */}
        {filteredDiseases.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-lg">{language === 'kn' ? 'ಯಾವುದೇ ರೋಗಗಳು ಕಂಡುಬಂದಿಲ್ಲ' : 'No diseases found'}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredDiseases.map((disease) => {
              const sev = severityConfig[disease.severity];
              const isExpanded = expandedDisease === disease.id;

              return (
                <div
                  key={`${disease.crop.id}-${disease.id}`}
                  className={`bg-white border-2 rounded-xl overflow-hidden transition-all duration-300 ${
                    isExpanded ? 'border-green-400 shadow-lg' : 'border-gray-200 shadow-sm hover:shadow-md'
                  }`}
                >
                  {/* Disease Header */}
                  <button
                    onClick={() => toggleDisease(disease.id)}
                    className="w-full text-left p-4 sm:p-5 focus:outline-none"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl flex-shrink-0">{disease.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="font-bold text-gray-800 text-lg">{disease.name[language]}</h3>
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${sev.color}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${sev.dot}`}></span>
                            {sev.label[language]}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">
                          {disease.crop.emoji} {disease.crop.name[language]}
                          {language !== 'kn' && disease.name.kn && (
                            <span className="ml-2 text-gray-400">({disease.name.kn})</span>
                          )}
                        </p>
                      </div>
                      <svg
                        className={`w-5 h-5 text-gray-400 transition-transform duration-300 flex-shrink-0 ${isExpanded ? 'rotate-180' : ''}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </button>

                  {/* Expanded Content */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-4 sm:px-5 pb-5 border-t border-gray-100">
                      <div className="flex justify-end mt-3 mb-2">
                        <VoiceButton text={getDiseaseVoiceText(disease)} lang={language === 'kn' ? 'kn-IN' : 'en-IN'} />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Symptoms */}
                        <div className="bg-red-50 rounded-lg p-4">
                          <h4 className="font-semibold text-red-800 flex items-center gap-2 mb-3">
                            <span>🩺</span>
                            {language === 'kn' ? 'ಲಕ್ಷಣಗಳು' : 'Symptoms'}
                          </h4>
                          <ul className="space-y-2">
                            {disease.symptoms[language].map((s, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                                <span className="text-red-400 mt-0.5">•</span>
                                <span>{s}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Prevention */}
                        <div className="bg-green-50 rounded-lg p-4">
                          <h4 className="font-semibold text-green-800 flex items-center gap-2 mb-3">
                            <span>🛡️</span>
                            {language === 'kn' ? 'ತಡೆಗಟ್ಟುವಿಕೆ' : 'Prevention'}
                          </h4>
                          <ul className="space-y-2">
                            {disease.prevention[language].map((p, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                                <span className="text-green-500 mt-0.5">✓</span>
                                <span>{p}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* IPM Section */}
                      <div className="mt-4 bg-blue-50 rounded-lg p-4">
                        <h4 className="font-semibold text-blue-800 flex items-center gap-2 mb-2">
                          <span>🔬</span>
                          {language === 'kn' ? 'ಸಮಗ್ರ ಕೀಟ ನಿರ್ವಹಣೆ (IPM)' : 'Integrated Pest Management (IPM)'}
                        </h4>
                        <p className="text-sm text-gray-700 leading-relaxed">{disease.ipm[language]}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Info */}
        <div className="mt-10 bg-green-50 border border-green-200 rounded-xl p-6 text-center">
          <div className="text-3xl mb-2">👨‍🌾</div>
          <p className="text-green-800 font-semibold">
            {language === 'kn'
              ? 'ರೋಗ ಗುರುತಿಸುವಿಕೆಯಲ್ಲಿ ಸಹಾಯ ಬೇಕೇ?'
              : 'Need help identifying a disease?'}
          </p>
          <p className="text-green-700 text-sm mt-1">
            {language === 'kn'
              ? 'ನಿಮ್ಮ ಹತ್ತಿರದ ಕೃಷಿ ವಿಸ್ತರಣಾ ಕಚೇರಿ ಅಥವಾ KVK ಯನ್ನು ಸಂಪರ್ಕಿಸಿ.'
              : 'Contact your nearest Agriculture Extension Office or KVK for field diagnosis and expert advice.'}
          </p>
        </div>
      </div>
    </div>
  );
}
