import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { apiFetch } from '../config/api';
import SearchBar from '../components/SearchBar';
import VoiceButton from '../components/VoiceButton';
import LoadingSpinner from '../components/LoadingSpinner';

const FEATURED_SLIDES = [
  {
    id: 'slide-compost-make',
    targetCardId: 'compost',
    image: '/images/slide-cattle-compost.jpg',
    badge: { en: 'Step 1 of 3 • Composting', kn: 'ಹಂತ 1 / 3 • ಕಾಂಪೋಸ್ಟ್ ತಯಾರಿಕೆ' },
    title: {
      en: 'Make Compost from Cattle Dung',
      kn: 'ದನದ ಸಗಣಿಯಿಂದ ಕಾಂಪೋಸ್ಟ್ ತಯಾರಿಸಿ',
    },
    caption: {
      en: 'Layer chopped dry crop residues, green waste, cattle dung slurry, and fine soil in a shaded pit or aerated NADEP tank. Keep moisture at 50–60% (like a wrung sponge) and turn periodically for airflow.',
      kn: 'ನೆರಳಿನ ಗುಂಡಿ ಅಥವಾ ಗಾಳಿಯಾಡುವ NADEP ತೊಟ್ಟಿಯಲ್ಲಿ ಒಣ ಬೆಳೆ ತ್ಯಾಜ್ಯ, ಹಸಿರು ತ್ಯಾಜ್ಯ, ಸಗಣಿ ಸ್ಲರಿ ಮತ್ತು ಮಣ್ಣನ್ನು ಪದರಗಳಲ್ಲಿ ಹಾಕಿ. ಶೇ.50–60 ತೇವಾಂಶ ಕಾಪಾಡಿ ಮತ್ತು ಗಾಳಿಗಾಗಿ ತಿರುವಿ ಹಾಕಿ.',
    },
  },
  {
    id: 'slide-compost-ready',
    targetCardId: 'compost',
    image: '/images/slide-compost-maturity.jpg',
    badge: { en: 'Step 2 of 3 • Maturity Check', kn: 'ಹಂತ 2 / 3 • ಗೊಬ್ಬರ ಸಿದ್ಧತೆ ಪರಿಶೀಲನೆ' },
    title: {
      en: 'Check Whether Compost Is Ready',
      kn: 'ಕಾಂಪೋಸ್ಟ್ ಸಿದ್ಧವಾಗಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ',
    },
    caption: {
      en: 'Readiness depends on maturity, not just days elapsed. Finished compost is dark brown, crumbly, cools down to ambient temperature, smells earthy (no foul odor), and original straw is no longer visible.',
      kn: 'ಗೊಬ್ಬರ ಸಿದ್ಧವಾಗುವುದು ಕೇವಲ ದಿನಗಳ ಮೇಲಲ್ಲ, ಅದರ ಪಕ್ವತೆಯ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿದೆ. ಸಿದ್ಧವಾದ ಕಾಂಪೋಸ್ಟ್ ಗಾಢ ಕಂದು ಬಣ್ಣ, ಪುಡಿಪುಡಿಯಾಗಿ, ತಂಪಾಗಿ ಮತ್ತು ಮಣ್ಣಿನ ಸುವಾಸನೆ ಹೊಂದಿರುತ್ತದೆ.',
    },
  },
  {
    id: 'slide-cattle-urine',
    targetCardId: 'cattle-urine-pest',
    image: '/images/slide-cattle-urine-ipm.jpg',
    badge: { en: 'Step 3 of 3 • Botanical + Urine Care', kn: 'ಹಂತ 3 / 3 • ಗೋಮೂತ್ರ ಕೀಟ ನಿರ್ವಹಣೆ' },
    title: {
      en: 'Understand Cattle-Urine-Based Pest Management',
      kn: 'ಗೋಮೂತ್ರ ಆಧಾರಿತ ಕೀಟ ನಿರ್ವಹಣೆಯನ್ನು ತಿಳಿಯಿರಿ',
    },
    caption: {
      en: 'Traditional natural farming preparations like Neemastra and Dashaparni Ark use desi cow urine as an extraction carrier with neem and botanicals for early-stage, preventive pest deterrence — never as a universal cure for every pest.',
      kn: 'ನೀಮಾಸ್ತ್ರ ಮತ್ತು ದಶಪರ್ಣಿ ಅರ್ಕದಂತಹ ಸಾಂಪ್ರದಾಯಿಕ ವಿಧಾನಗಳಲ್ಲಿ ದೇಸಿ ಗೋಮೂತ್ರವನ್ನು ಬೇವಿನ ಎಲೆಗಳೊಂದಿಗೆ ಆರಂಭಿಕ ಕೀಟ ತಡೆಗೆ ಬಳಸಲಾಗುತ್ತದೆ. ಇದು ಎಲ್ಲಾ ಕೀಟಗಳಿಗೂ ಸಾರ್ವತ್ರಿಕ ಮದ್ದಲ್ಲ.',
    },
  },
];

// Verified traditional / natural farming cattle-urine guidance entries
// Only shown when exact cropId + pest keyword matches an official extension source.
const VERIFIED_CATTLE_URINE_GUIDES = [
  {
    id: 'neemastra_cotton_sucking',
    cropIds: ['cotton'],
    pestKeywords: ['aphid', 'jassid', 'whitefly', 'sucking', 'thrips', 'ಹೇನು', 'ಬಿಳಿನೊಣ', 'ಜಿಗಿಹುಳು'],
    preparationName: {
      en: 'Neemastra (Neem + Desi Cow Urine Extract)',
      kn: 'ನೀಮಾಸ್ತ್ರ (ಬೇವು + ದೇಸಿ ಗೋಮೂತ್ರ ದ್ರಾವಣ)',
    },
    evidenceLabel: {
      en: 'Traditional / Natural Farming Practice (Preventive & Early-Stage Sucking Pests)',
      kn: 'ಸಾಂಪ್ರದಾಯಿಕ / ನೈಸರ್ಗಿಕ ಕೃಷಿ ಪದ್ಧತಿ (ಮುನ್ನೆಚ್ಚರಿಕೆ ಮತ್ತು ಆರಂಭಿಕ ಹಂತದ ರಸ ಹೀರುವ ಕೀಟಗಳು)',
    },
    inspectFirst: {
      en: 'Inspect undersides of 10–15 young leaves per field spot for aphids, jassids, or whiteflies. Check for ladybird beetles and spiders before deciding to spray.',
      kn: 'ಹೊಲದ 10–15 ಎಲೆಗಳ ಹಿಂಭಾಗದಲ್ಲಿ ಹೇನು, ಜಿಗಿಹುಳು ಅಥವಾ ಬಿಳಿನೊಣಗಳಿವೆಯೇ ಪರಿಶೀಲಿಸಿ. ಲೇಡಿಬರ್ಡ್ ದುಂಬಿ ಮತ್ತು ಜೇಡಗಳಂತಹ ಮಿತ್ರ ಕೀಟಗಳನ್ನು ಗಮನಿಸಿ.',
    },
    preparationDetails: {
      en: 'MANAGE / Natural Farming protocol: Mix 5 kg crushed fresh neem leaves (or neem seed kernel), 5–10 L desi cow urine, and 1–2 kg cow dung in 100–200 L water. Keep in shade for 24–48 hours with periodic stirring, strain thoroughly through clean cloth, and spray without further dilution (1 acre coverage).',
      kn: 'MANAGE / ನೈಸರ್ಗಿಕ ಕೃಷಿ ವಿಧಾನ: 5 ಕೆಜಿ ಹಸಿ ಬೇವಿನ ಎಲೆ (ಅಥವಾ ಬೇವಿನ ಬೀಜದ ಪುಡಿ), 5–10 ಲೀಟರ್ ದೇಸಿ ಗೋಮೂತ್ರ ಮತ್ತು 1–2 ಕೆಜಿ ಸಗಣಿಯನ್ನು 100–200 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ. ನೆರಳಿನಲ್ಲಿ 24–48 ಗಂಟೆ ಕಲಕಿಟ್ಟು ಬಟ್ಟೆಯಲ್ಲಿ ಚೆನ್ನಾಗಿ ಸೋಸಿ ಸಿಂಪಡಿಸಿ (1 ಎಕರೆಗೆ).',
    },
    monitorOutcome: {
      en: 'Re-inspect leaf undersides 3–5 days after spraying. If sucking pest colonies continue to increase above economic threshold, switch to recommended IPM or consult your KVK.',
      kn: 'ಸಿಂಪಡಿಸಿದ 3–5 ದಿನಗಳ ನಂತರ ಎಲೆಗಳ ಹಿಂಭಾಗವನ್ನು ಮರುಪರಿಶೀಲಿಸಿ. ಕೀಟ ಬಾಧೆ ಹೆಚ್ಚುತ್ತಿದ್ದರೆ KVK ಅಥವಾ IPM ಸಲಹೆ ಪಡೆಯಿರಿ.',
    },
    precautions: {
      en: 'Strain carefully to prevent nozzle clogging. Spray only in early morning or late evening to avoid leaf scorching. Wear gloves and wash hands after handling. Works as a deterrent/early-stage measure only — never against severe bollworm outbreaks.',
      kn: 'ನಾಝಲ್ ಕಟ್ಟಿಕೊಳ್ಳದಂತೆ ಚೆನ್ನಾಗಿ ಸೋಸಿ. ಎಲೆ ಸುಡುವುದನ್ನು ತಪ್ಪಿಸಲು ಬೆಳಿಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ಮಾತ್ರ ಸಿಂಪಡಿಸಿ. ಕೈಗವಸು ಧರಿಸಿ. ಇದು ಆರಂಭಿಕ ತಡೆಗೆ ಮಾತ್ರ — ತೀವ್ರ ಕಾಯಿಕೊರಕ ಬಾಧೆಗೆ ಸಾಕಾಗುವುದಿಲ್ಲ.',
    },
    sourceTitle: 'MANAGE & UAS Dharwad (ATARI-11) — Natural Farming Pest Management (Neemastra section)',
    sourceUrl: 'https://www.manage.gov.in/nf/Trainings/TrainingsMaterials/5days%20Training%20Programe%20for%20Master%20Trainers%20(Scientists%20from%20ATARIs)/Five%20Days%20Master%20Trainer%20training%20programes%20PPTs%20(2024)@UAS,%20Dharwad%20(ATARI%2011)/NF%20pest%20management.pdf',
  },
  {
    id: 'neemastra_tomato_chilli_sucking',
    cropIds: ['tomato', 'chilli'],
    pestKeywords: ['aphid', 'whitefly', 'thrips', 'mite', 'sucking', 'leaf curl', 'ಹೇನು', 'ಬಿಳಿನೊಣ', 'ನುಸಿ', 'ಥ್ರಿಪ್ಸ್'],
    preparationName: {
      en: 'Neemastra (Neem + Desi Cow Urine Extract)',
      kn: 'ನೀಮಾಸ್ತ್ರ (ಬೇವು + ದೇಸಿ ಗೋಮೂತ್ರ ದ್ರಾವಣ)',
    },
    evidenceLabel: {
      en: 'Traditional / Natural Farming Practice (Early-Stage Sucking Pests)',
      kn: 'ಸಾಂಪ್ರದಾಯಿಕ / ನೈಸರ್ಗಿಕ ಕೃಷಿ ಪದ್ಧತಿ (ಆರಂಭಿಕ ರಸ ಹೀರುವ ಕೀಟಗಳು)',
    },
    inspectFirst: {
      en: 'Check young growing tips and leaf undersides for aphids, whiteflies, or upward-curling thrips damage. Note any viral leaf-curl plants (which sprays cannot cure).',
      kn: 'ಹೊಸ ಚಿಗುರು ಮತ್ತು ಎಲೆಯ ಹಿಂಭಾಗದಲ್ಲಿ ಹೇನು, ಬಿಳಿನೊಣ ಅಥವಾ ಥ್ರಿಪ್ಸ್ ಲಕ್ಷಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ. ವೈರಸ್ ಎಲೆ ಮುದುರು ರೋಗವಿದ್ದರೆ ಸಿಂಪಡಣೆಯಿಂದ ಗುಣವಾಗದು ಎಂಬುದನ್ನು ಗಮನಿಸಿ.',
    },
    preparationDetails: {
      en: 'MANAGE protocol: Ferment 5 kg fresh neem leaves + 5–10 L desi cow urine + 1–2 kg cow dung in 100–200 L water under shade for 24–48 hours, stir periodically, filter cleanly, and spray on foliage.',
      kn: 'MANAGE ವಿಧಾನ: 5 ಕೆಜಿ ಬೇವಿನ ಎಲೆ + 5–10 ಲೀಟರ್ ದೇಸಿ ಗೋಮೂತ್ರ + 1–2 ಕೆಜಿ ಸಗಣಿಯನ್ನು 100–200 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ನೆರಳಿನಲ್ಲಿ 24–48 ಗಂಟೆ ಇಟ್ಟು, ಚೆನ್ನಾಗಿ ಸೋಸಿ ಎಲೆಗಳ ಮೇಲೆ ಸಿಂಪಡಿಸಿ.',
    },
    monitorOutcome: {
      en: 'Observe new shoots after 3–5 days for fresh pest colonies and verify leaves show no scorching.',
      kn: '3–5 ದಿನಗಳ ನಂತರ ಹೊಸ ಚಿಗುರುಗಳಲ್ಲಿ ಕೀಟಗಳ ಪ್ರಮಾಣ ಮತ್ತು ಎಲೆಗಳ ಆರೋಗ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ.',
    },
    precautions: {
      en: 'Do not spray on flowering plants during peak bee hours or in hot midday sun. Avoid spraying unfermented concentrated cow urine directly on tender seedlings (can burn leaves). Does not cure viral diseases.',
      kn: 'ಮಧ್ಯಾಹ್ನದ ಬಿಸಿಲಿನಲ್ಲಿ ಅಥವಾ ಜೇನು ಚಟುವಟಿಕೆ ಸಮಯದಲ್ಲಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಕುದಿಸದ/ಸಂಸ್ಕರಿಸದ ಗೋಮೂತ್ರವನ್ನು ನೇರವಾಗಿ ಎಳೆಯ ಸಸಿಗಳಿಗೆ ಹಾಕಬೇಡಿ (ಎಲೆ ಸುಡಬಹುದು). ವೈರಸ್ ರೋಗಕ್ಕೆ ಇದು ಚಿಕಿತ್ಸೆಯಲ್ಲ.',
    },
    sourceTitle: 'MANAGE & UAS Dharwad (ATARI-11) — Natural Farming Pest Management (Neemastra section)',
    sourceUrl: 'https://www.manage.gov.in/nf/Trainings/TrainingsMaterials/5days%20Training%20Programe%20for%20Master%20Trainers%20(Scientists%20from%20ATARIs)/Five%20Days%20Master%20Trainer%20training%20programes%20PPTs%20(2024)@UAS,%20Dharwad%20(ATARI%2011)/NF%20pest%20management.pdf',
  },
  {
    id: 'dashaparni_vegetables_caterpillar',
    cropIds: ['brinjal', 'okra', 'cabbage', 'cauliflower', 'tomato'],
    pestKeywords: ['borer', 'caterpillar', 'fruit_borer', 'shoot_borer', 'diamondback', 'armyworm', 'ಕೊರಕ', 'ಕಂಬಳಿಹುಳು', 'ಹುಳು'],
    preparationName: {
      en: 'Dashaparni Ark (Ten-Leaf + Desi Cow Urine Fermented Extract)',
      kn: 'ದಶಪರ್ಣಿ ಅರ್ಕ (ಹತ್ತು ಎಲೆಗಳು + ದೇಸಿ ಗೋಮೂತ್ರದ ದ್ರಾವಣ)',
    },
    evidenceLabel: {
      en: 'Traditional / Natural Farming Practice (Early-Stage Chewing Pests)',
      kn: 'ಸಾಂಪ್ರದಾಯಿಕ / ನೈಸರ್ಗಿಕ ಕೃಷಿ ಪದ್ಧತಿ (ಆರಂಭಿಕ ಹಂತದ ಎಲೆ/ಕಾಯಿ ತಿನ್ನುವ ಹುಳುಗಳು)',
    },
    inspectFirst: {
      en: 'Check shoot tips, flower buds, and young fruits for entry holes or small larvae. Prune and destroy already-bored shoots before spraying.',
      kn: 'ಚಿಗುರು, ಮೊಗ್ಗು ಮತ್ತು ಎಳೆಯ ಕಾಯಿಗಳಲ್ಲಿ ರಂಧ್ರಗಳು ಅಥವಾ ಸಣ್ಣ ಹುಳುಗಳಿವೆಯೇ ಪರಿಶೀಲಿಸಿ. ಈಗಾಗಲೇ ಕೊರೆದ ಭಾಗಗಳನ್ನು ಕತ್ತರಿಸಿ ನಾಶಪಡಿಸಿ.',
    },
    preparationDetails: {
      en: 'MANAGE Natural Farming protocol: Mix 5 kg chopped leaves from 10 local pesticidal/bitter plants (e.g., neem, castor, custard apple, vitex/nirgudi, karanja, etc.) with 2 kg cow dung and 5–10 L desi cow urine; ferment in shade for 30–40 days with daily clockwise stirring. Strain and dilute 6–8 L concentrate in 200 L water per acre.',
      kn: 'MANAGE ವಿಧಾನ: 10 ಕಹಿ/ಕೀಟ ನಿರೋಧಕ ಸಸ್ಯಗಳ (ಬೇವು, ಹರಳು, ಸೀತಾಫಲ, ಲಕ್ಕಿ, ಹೊಂಗೆ ಇತ್ಯಾದಿ) 5 ಕೆಜಿ ಕತ್ತರಿಸಿದ ಎಲೆಗಳು + 2 ಕೆಜಿ ಸಗಣಿ + 5–10 ಲೀಟರ್ ದೇಸಿ ಗೋಮೂತ್ರವನ್ನು ನೆರಳಿನಲ್ಲಿ 30–40 ದಿನ ಹುದುಗಿಸಿ, ಪ್ರತಿದಿನ ಕಲಕಿ ಸೋಸಿ. ಎಕರೆಗೆ 6–8 ಲೀಟರ್ ಅರ್ಕವನ್ನು 200 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ.',
    },
    monitorOutcome: {
      en: 'Check newly emerging shoots and fruits after 4–5 days for fresh larval feeding. Combine with pheromone traps for borers.',
      kn: '4–5 ದಿನಗಳ ನಂತರ ಹೊಸ ಚಿಗುರು ಮತ್ತು ಕಾಯಿಗಳಲ್ಲಿ ಹೊಸ ಹುಳು ಹಾನಿ ಇದೆಯೇ ಗಮನಿಸಿ. ಫೆರಮೋನ್ ಬಲೆಗಳೊಂದಿಗೆ ಬಳಸಿ.',
    },
    precautions: {
      en: 'Use only strained extract and wear gloves/mask while handling strong fermented botanicals (especially if chilli/garlic is added). Keep away from children and wash harvestable vegetables thoroughly before consumption.',
      kn: 'ಚೆನ್ನಾಗಿ ಸೋಸಿದ ಅರ್ಕವನ್ನು ಮಾತ್ರ ಬಳಸಿ. ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಮಕ್ಕಳಿಂದ ದೂರವಿಡಿ ಮತ್ತು ಕೊಯ್ಲು ಮಾಡಿದ ತರಕಾರಿಗಳನ್ನು ಚೆನ್ನಾಗಿ ತೊಳೆದು ಬಳಸಿ.',
    },
    sourceTitle: 'MANAGE & UAS Dharwad (ATARI-11) — Natural Farming Pest Management (Dashaparni Ark section)',
    sourceUrl: 'https://www.manage.gov.in/nf/Trainings/TrainingsMaterials/5days%20Training%20Programe%20for%20Master%20Trainers%20(Scientists%20from%20ATARIs)/Five%20Days%20Master%20Trainer%20training%20programes%20PPTs%20(2024)@UAS,%20Dharwad%20(ATARI%2011)/NF%20pest%20management.pdf',
  },
  {
    id: 'dashaparni_rice_leaffolder',
    cropIds: ['rice'],
    pestKeywords: ['leaf_folder', 'stem_borer', 'borer', 'caterpillar', 'ಎಲೆ ಮುದುರು', 'ಕಾಂಡ ಕೊರಕ'],
    preparationName: {
      en: 'Dashaparni Ark (Ten-Leaf + Desi Cow Urine Extract)',
      kn: 'ದಶಪರ್ಣಿ ಅರ್ಕ (ಹತ್ತು ಎಲೆಗಳು + ದೇಸಿ ಗೋಮೂತ್ರ ದ್ರಾವಣ)',
    },
    evidenceLabel: {
      en: 'Traditional / Natural Farming Practice (Preventive / Early-Stage)',
      kn: 'ಸಾಂಪ್ರದಾಯಿಕ / ನೈಸರ್ಗಿಕ ಕೃಷಿ ಪದ್ಧತಿ (ಮುನ್ನೆಚ್ಚರಿಕೆ / ಆರಂಭಿಕ ಹಂತ)',
    },
    inspectFirst: {
      en: 'Count folded leaves or dead hearts per hill across 5 field spots. Conserve paddy spiders and install pheromone traps before spraying.',
      kn: 'ಹೊಲದ 5 ಭಾಗಗಳಲ್ಲಿ ಪ್ರತಿ ಬುಡಕ್ಕೆ ಮುದುಡಿದ ಎಲೆಗಳು ಅಥವಾ ಸತ್ತ ಸುಳಿಗಳನ್ನು ಎಣಿಸಿ. ಗದ್ದೆಯ ಜೇಡಗಳನ್ನು ಸಂರಕ್ಷಿಸಿ.',
    },
    preparationDetails: {
      en: 'MANAGE Natural Farming protocol: Prepare 30–40 day fermented Dashaparni extract using 5 kg mixed pesticidal leaves, 2 kg cow dung, and 5–10 L desi cow urine; strain and dilute 6–8 L concentrate in 200 L water per acre for early-stage foliar spray.',
      kn: 'MANAGE ವಿಧಾನ: 5 ಕೆಜಿ 10 ಸಸ್ಯಗಳ ಎಲೆಗಳು + 2 ಕೆಜಿ ಸಗಣಿ + 5–10 ಲೀಟರ್ ದೇಸಿ ಗೋಮೂತ್ರದಿಂದ 30–40 ದಿನ ಹುದುಗಿಸಿದ ಅರ್ಕವನ್ನು ಸೋಸಿ, ಎಕರೆಗೆ 6–8 ಲೀಟರ್ ಅನ್ನು 200 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಆರಂಭಿಕ ಹಂತದಲ್ಲಿ ಸಿಂಪಡಿಸಿ.',
    },
    monitorOutcome: {
      en: 'Re-check new tillers 5 days after spraying. If dead hearts exceed 10% economic threshold, consult KVK for verified IPM/label options.',
      kn: '5 ದಿನಗಳ ನಂತರ ಹೊಸ ಕವಲುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ. ಸತ್ತ ಸುಳಿ ಶೇ.10 ಮೀರಿದರೆ KVK ಅಥವಾ ಅಧಿಕೃತ IPM ಸಲಹೆ ಪಡೆಯಿರಿ.',
    },
    precautions: {
      en: 'Do not rely on cattle-urine sprays alone during severe stem borer outbreaks. Maintain bund hygiene and avoid excess urea which attracts leaf folders.',
      kn: 'ತೀವ್ರ ಕಾಂಡ ಕೊರಕ ಬಾಧೆಯ ಸಮಯದಲ್ಲಿ ಕೇವಲ ಗೋಮೂತ್ರ ಸಿಂಪಡಣೆಯನ್ನು ಅವಲಂಬಿಸಬೇಡಿ. ಹೆಚ್ಚುವರಿ ಯೂರಿಯಾ ಬಳಕೆ ತಪ್ಪಿಸಿ.',
    },
    sourceTitle: 'MANAGE & UAS Dharwad (ATARI-11) — Natural Farming Pest Management (Field Crops / Dashaparni)',
    sourceUrl: 'https://www.manage.gov.in/nf/Trainings/TrainingsMaterials/5days%20Training%20Programe%20for%20Master%20Trainers%20(Scientists%20from%20ATARIs)/Five%20Days%20Master%20Trainer%20training%20programes%20PPTs%20(2024)@UAS,%20Dharwad%20(ATARI%2011)/NF%20pest%20management.pdf',
  },
];

const TOPICS = [
  {
    id: 'intro',
    emoji: '🌱',
    color: 'green',
    title: { en: 'Introduction to Organic Farming', kn: 'ಸಾವಯವ ಕೃಷಿಯ ಪರಿಚಯ' },
    summary: {
      en: 'Learn what organic farming is and why it matters for sustainable agriculture.',
      kn: 'ಸಾವಯವ ಕೃಷಿ ಎಂದರೇನು ಮತ್ತು ಸುಸ್ಥಿರ ಕೃಷಿಗೆ ಅದು ಏಕೆ ಮುಖ್ಯ ಎಂಬುದನ್ನು ತಿಳಿಯಿರಿ.',
    },
    content: {
      en: `Organic farming is a holistic production management system that promotes and enhances agro-ecosystem health, including biodiversity, biological cycles, and soil biological activity.

**Key Principles:**
• Avoid synthetic chemicals – no chemical fertilizers, pesticides, or herbicides
• Build healthy soil through composting, cover cropping, and crop rotation
• Promote biodiversity – grow multiple crops, encourage beneficial insects
• Use natural pest management techniques
• Conserve water and protect natural resources

**Why It Matters:**
• Produces healthier, chemical-free food
• Protects farmer health from pesticide exposure
• Improves soil fertility over the long term
• Reduces water pollution and environmental damage
• Commands premium prices in the market (20-30% higher)
• Eligible for government subsidies under Paramparagat Krishi Vikas Yojana (PKVY)`,
      kn: `ಸಾವಯವ ಕೃಷಿಯು ಜೈವಿಕ ವೈವಿಧ್ಯ, ಜೈವಿಕ ಚಕ್ರಗಳು ಮತ್ತು ಮಣ್ಣಿನ ಜೈವಿಕ ಚಟುವಟಿಕೆ ಸೇರಿದಂತೆ ಕೃಷಿ-ಪರಿಸರ ಆರೋಗ್ಯವನ್ನು ಉತ್ತೇಜಿಸುವ ಸಮಗ್ರ ಉತ್ಪಾದನಾ ನಿರ್ವಹಣಾ ವ್ಯವಸ್ಥೆಯಾಗಿದೆ.

**ಪ್ರಮುಖ ತತ್ವಗಳು:**
• ಸಂಶ್ಲೇಷಿತ ರಾಸಾಯನಿಕಗಳನ್ನು ತಪ್ಪಿಸಿ
• ಕಾಂಪೋಸ್ಟಿಂಗ್ ಮೂಲಕ ಆರೋಗ್ಯಕರ ಮಣ್ಣನ್ನು ನಿರ್ಮಿಸಿ
• ಜೈವಿಕ ವೈವಿಧ್ಯವನ್ನು ಉತ್ತೇಜಿಸಿ
• ನೈಸರ್ಗಿಕ ಕೀಟ ನಿರ್ವಹಣೆ ತಂತ್ರಗಳನ್ನು ಬಳಸಿ
• ನೀರನ್ನು ಸಂರಕ್ಷಿಸಿ`,
    },
  },
  {
    id: 'compost',
    emoji: '🍂',
    color: 'yellow',
    title: { en: 'Compost Preparation', kn: 'ಕಾಂಪೋಸ್ಟ್ ತಯಾರಿಕೆ' },
    summary: {
      en: 'Complete farmer guide to cattle-dung composting, moisture & turning, maturity checks, troubleshooting, and storage.',
      kn: 'ಸಗಣಿ ಕಾಂಪೋಸ್ಟ್ ತಯಾರಿಕೆ, ತೇವಾಂಶ, ಪಕ್ವತೆ ಪರಿಶೀಲನೆ, ಸಮಸ್ಯೆಗಳ ಪರಿಹಾರ ಮತ್ತು ಶೇಖರಣೆಯ ಸಂಪೂರ್ಣ ಮಾರ್ಗದರ್ಶಿ.',
    },
    sources: [
      { title: 'NCONF (Ministry of Agriculture) — Organic Farm Management & NADEP Composting', url: 'https://nconf.dac.gov.in/OrganicFarmManagement' },
      { title: 'MANAGE — Natural Farming Portal & Training Compendium', url: 'https://www.manage.gov.in/nf/nf.asp' },
    ],
    content: {
      en: `**1. Materials Needed & What to Avoid:**
• **Use:** Dry crop residues/straw (carbon-rich), fresh green weeds/vegetable waste (nitrogen-rich), cattle dung slurry (microbial starter), fine dry sifted soil, and clean water.
• **Avoid:** Diseased crop plants (risk of spreading wilt/rot), mature weed seeds, meat/dairy/oily kitchen scraps (attract pests & cause odor), plastics, glass, and treated wood.

**2. Site Selection & Pile / NADEP Setup:**
• Choose a well-drained, shaded spot protected from heavy rain runoff and away from drinking water sources.
• **NADEP Tank Method (MANAGE):** Build a brick tank (3m × 2m × 1m) with pre-spaced air-vent gaps in the walls for natural aeration, or use a shaded heap/pit in dry areas.
• **Layering Sequence:**
  1. 15 cm (6 inch) layer of chopped dry crop residues
  2. Sprinkle cattle dung slurry (4–5 kg dung mixed in 50–60 L water) evenly
  3. Cover with a thin 5–6 cm layer of fine dry soil
  4. Repeat layers up to 1–1.5 ft above the rim in a dome shape and plaster the top with dung-mud mix.

**3. Worked Example (Standard NADEP Tank Batch — MANAGE):**
• **Materials:** ~1,400–1,500 kg dry plant residues + ~100 kg cattle dung (for slurry) + ~1,700–1,750 kg sifted dry soil + ~1,500 L water applied progressively.
• **Small Household / Kitchen-Garden Batch:** Use the same layering ratio in a smaller shaded bin/pit (~100 kg dry leaves/straw + 10 kg cattle dung slurry + thin soil layers).

**4. Moisture, Aeration & Turning:**
• Maintain **50–60% moisture** — squeeze a handful of material: it should feel like a wrung sponge with 1–2 drops of water at most, never dripping.
• For open heaps/pits, turn the pile every 2–3 weeks to bring outer dry material inside and restore oxygen.

**5. How to Check Maturity Before Use:**
• **Important:** Readiness depends on **compost maturity**, not just calendar days elapsed (typically **90–120 days** in NADEP depending on temperature and moisture).
• Mature compost is **dark brown/black**, **crumbly**, smells **earthy** (never sour or ammonia-like), has **cooled to ambient temperature** inside the pile, and original straw is unrecognizable.

**6. Troubleshooting:**
• **Pile smells foul / rotten:** Too wet or lacking oxygen → turn the pile immediately and mix in dry chopped straw or dry leaves.
• **Pile stays too wet:** Protect from rain with a tarp/thatch and mix in dry carbon materials.
• **Pile dries out & stays cold:** Sprinkle water evenly while turning and cover with moist gunny sacks or mud plaster.

**7. Using & Storing Finished Compost:**
• Store mature compost in a shaded, covered heap or sacks away from direct sun and rain so nutrients do not leach.
• Incorporate into topsoil 2–3 weeks before sowing or around plant basins (typical farm rate: 5–10 tonnes/ha depending on soil test).`,
      kn: `**1. ಬೇಕಾದ ಸಾಮಗ್ರಿಗಳು ಮತ್ತು ತಪ್ಪಿಸಬೇಕಾದ ವಸ್ತುಗಳು:**
• **ಬಳಸಿ:** ಒಣ ಬೆಳೆ ತ್ಯಾಜ್ಯ/ಹುಲ್ಲು, ತಾಜಾ ಹಸಿರು ಕಳೆ/ತರಕಾರಿ ತ್ಯಾಜ್ಯ, ದನದ ಸಗಣಿ ಸ್ಲರಿ, ಜರಡಿ ಹಿಡಿದ ಒಣ ಮಣ್ಣು ಮತ್ತು ನೀರು.
• **ತಪ್ಪಿಸಿ:** ರೋಗಗ್ರಸ್ತ ಸಸ್ಯಗಳು, ಬಲಿತ ಕಳೆ ಬೀಜಗಳು, ಮಾಂಸ/ಎಣ್ಣೆ/ಹಾಲಿನ ಆಹಾರ ತ್ಯಾಜ್ಯ, ಪ್ಲಾಸ್ಟಿಕ್, ಗಾಜು ಮತ್ತು ರಾಸಾಯನಿಕ ಲೇಪಿತ ಮರ.

**2. ಸ್ಥಳ ಆಯ್ಕೆ ಮತ್ತು NADEP ತೊಟ್ಟಿ/ಗುಂಡಿ ತಯಾರಿಕೆ:**
• ನೀರು ನಿಲ್ಲದ, ನೆರಳಿರುವ ಮತ್ತು ಕುಡಿಯುವ ನೀರಿನ ಮೂಲದಿಂದ ದೂರವಿರುವ ಸ್ಥಳವನ್ನು ಆರಿಸಿ.
• **NADEP ವಿಧಾನ (MANAGE):** ಗಾಳಿಯಾಡಲು ಗೋಡೆಯಲ್ಲಿ ರಂಧ್ರಗಳಿರುವ ಇಟ್ಟಿಗೆ ತೊಟ್ಟಿ (3ಮೀ × 2ಮೀ × 1ಮೀ) ನಿರ್ಮಿಸಿ.
• **ಪದರ ಹಾಕುವ ಕ್ರಮ:**
  1. 15 ಸೆಂ.ಮೀ ಕತ್ತರಿಸಿದ ಒಣ ಬೆಳೆ ತ್ಯಾಜ್ಯ
  2. 4–5 ಕೆಜಿ ಸಗಣಿಯನ್ನು 50–60 ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಕಲಸಿ ಸಿಂಪಡಿಸಿ
  3. 5–6 ಸೆಂ.ಮೀ ಒಣ ಮಣ್ಣಿನ ಪದರ ಹಾಕಿ
  4. ತೊಟ್ಟಿಯ ಅಂಚಿಗಿಂತ 1 ಅಡಿ ಎತ್ತರಕ್ಕೆ ತುಂಬಿ ಸಗಣಿ-ಮಣ್ಣಿನಿಂದ ಮುಚ್ಚಿ.

**3. ಪ್ರಾಯೋಗಿಕ ಉದಾಹರಣೆ (ಪ್ರಮಾಣಿತ NADEP ತೊಟ್ಟಿ — MANAGE):**
• **ಸಾಮಗ್ರಿ:** ~1,400–1,500 ಕೆಜಿ ಒಣ ಕೃಷಿ ತ್ಯಾಜ್ಯ + ~100 ಕೆಜಿ ದನದ ಸಗಣಿ (ಸ್ಲರಿಗೆ) + ~1,700–1,750 ಕೆಜಿ ಮಣ್ಣು + ~1,500 ಲೀಟರ್ ನೀರು.
• **ಸಣ್ಣ ಮನೆ/ತೋಟದ ಬ್ಯಾಚ್:** ಇದೇ ಅನುಪಾತದಲ್ಲಿ ಸಣ್ಣ ತೊಟ್ಟಿ/ಗುಂಡಿಯಲ್ಲಿ (~100 ಕೆಜಿ ಒಣ ಎಲೆ/ಹುಲ್ಲು + 10 ಕೆಜಿ ಸಗಣಿ ಸ್ಲರಿ) ತಯಾರಿಸಬಹುದು.

**4. ತೇವಾಂಶ, ಗಾಳಿ ಮತ್ತು ತಿರುವಿ ಹಾಕುವುದು:**
• **ಶೇ.50–60 ತೇವಾಂಶ** ಕಾಪಾಡಿ (ಕೈಯಲ್ಲಿ ಹಿಂಡಿದಾಗ ನೀರು ತೊಟ್ಟಿಕ್ಕಬಾರದು, ಒದ್ದೆ ಸ್ಪಂಜ್‌ನಂತಿರಬೇಕು). ತೆರೆದ ರಾಶಿಗಳನ್ನು ಪ್ರತಿ 2–3 ವಾರಕ್ಕೊಮ್ಮೆ ತಿರುವಿ ಹಾಕಿ.

**5. ಬಳಸುವ ಮುನ್ನ ಪಕ್ವತೆ (Maturity) ಪರೀಕ್ಷೆ:**
• **ಮುಖ್ಯ ಸೂಚನೆ:** ಕಾಂಪೋಸ್ಟ್ ಸಿದ್ಧತೆ ಕೇವಲ ದಿನಗಳ ಮೇಲಲ್ಲ (ಸಾಮಾನ್ಯವಾಗಿ **90–120 ದಿನಗಳು**), ಅದರ **ಪಕ್ವತೆಯ** ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿದೆ.
• ಸಿದ್ಧವಾದ ಗೊಬ್ಬರ **ಗಾಢ ಕಂದು/ಕಪ್ಪು ಬಣ್ಣ**, **ಪುಡಿಪುಡಿಯಾಗಿ**, **ಮಣ್ಣಿನ ಸುವಾಸನೆ** ಹೊಂದಿದ್ದು, ರಾಶಿಯ ಒಳಗೆ **ತಂಪಾಗಿರಬೇಕು** (ಬಿಸಿ ಇರಬಾರದು).

**6. ಸಮಸ್ಯೆಗಳಿಗೆ ಪರಿಹಾರ:**
• **ಕೆಟ್ಟ ವಾಸನೆ ಬಂದರೆ:** ತೇವಾಂಶ ಹೆಚ್ಚು ಅಥವಾ ಗಾಳಿ ಕಡಿಮೆ → ತಕ್ಷಣ ತಿರುವಿ ಹಾಕಿ ಒಣ ಎಲೆ/ಹುಲ್ಲು ಬೆರೆಸಿ.
• **ಹೆಚ್ಚು ಒದ್ದೆಯಾದರೆ:** ಮಳೆಯಿಂದ ಮುಚ್ಚಿ ಮತ್ತು ಒಣ ಹುಲ್ಲು ಸೇರಿಸಿ.
• **ಒಣಗಿ ತಂಪಾದರೆ:** ತಿರುವಿ ಹಾಕುತ್ತಾ ನೀರು ಚಿಮುಕಿಸಿ ಒದ್ದೆ ಗೋಣಿಚೀಲದಿಂದ ಮುಚ್ಚಿ.

**7. ಬಳಕೆ ಮತ್ತು ಶೇಖರಣೆ:**
• ಸಿದ್ಧ ಗೊಬ್ಬರವನ್ನು ಬಿಸಿಲು ಮತ್ತು ಮಳೆಯಿಂದ ರಕ್ಷಿಸಿ ನೆರಳಿನಲ್ಲಿ ಮುಚ್ಚಿ ಸಂಗ್ರಹಿಸಿ. ಬಿತ್ತನೆಗೆ 2–3 ವಾರ ಮುನ್ನ ಮಣ್ಣಿಗೆ ಸೇರಿಸಿ.`,
    },
  },
  {
    id: 'vermicompost',
    emoji: '🪱',
    color: 'amber',
    title: { en: 'Vermicompost Preparation', kn: 'ಎರೆಹುಳು ಗೊಬ್ಬರ ತಯಾರಿಕೆ' },
    summary: {
      en: 'Pre-composting dung & bedding before adding worms, ongoing moisture care, and harvesting.',
      kn: 'ಎರೆಹುಳು ಬಿಡುವ ಮುನ್ನ ಸಗಣಿ ಮತ್ತು ಹಾಸಿಗೆ ತಯಾರಿಕೆ, ನಿರಂತರ ಆರೈಕೆ ಮತ್ತು ಕೊಯ್ಲು ವಿಧಾನ.',
    },
    sources: [
      { title: 'NCONF (Ministry of Agriculture) — Organic Farm Management & Vermicomposting', url: 'https://nconf.dac.gov.in/OrganicFarmManagement' },
      { title: 'MANAGE — Natural Farming Portal & Soil Biology Resources', url: 'https://www.manage.gov.in/nf/nf.asp' },
    ],
    content: {
      en: `**1. Pre-Composting Dung & Preparing Bedding BEFORE Adding Earthworms (Critical):**
• **Never put earthworms into fresh cattle dung!** Fresh dung generates high heat and ammonia during early breakdown, which kills earthworms.
• Mix cattle dung and chopped dry agricultural/vegetable waste in roughly a **3:1 ratio** and let it pre-decompose (cool down) in a heap for **15–20 days**, sprinkling water and turning once or twice.
• Choose a **shaded, cool, well-ventilated** bed or tank protected from direct sunlight, heavy rain, and ants.
• Lay a **15–20 cm bedding layer** of chopped dry leaves, paddy husk, or coconut coir pith at the bottom for drainage and aeration.

**2. Adding Earthworms:**
• Once the pre-decomposed mixture feels cool to the touch, fill the bed 1.5–2 ft high and release **Eisenia fetida** (Red Wigglers) or **Eudrilus eugeniae** (~1,500–2,000 worms per square meter).
• Cover the bed immediately with moist gunny (jute) bags.

**3. Ongoing Care:**
• Maintain **40–60% moisture** by sprinkling water gently (do not flood or waterlog).
• Keep temperature cool under shade; avoid citrus peels, spicy/oily food, meat, and chemical-treated waste.

**4. When & How to Harvest:**
• Castings become dark, fine, and granular in **45–60 days** (readiness depends on worm activity and temperature).
• Stop watering 2–3 days before harvest so earthworms migrate downward into the moister bottom layer.
• Scoop the top finished vermicompost into small conical heaps in shade/light to let any remaining worms crawl down, then sieve the castings and store in shade.`,
      kn: `**1. ಎರೆಹುಳು ಬಿಡುವ ಮುನ್ನ ಸಗಣಿ ಮತ್ತು ಹಾಸಿಗೆ ತಯಾರಿಕೆ (ಅತ್ಯಂತ ಮುಖ್ಯ):**
• **ತಾಜಾ ಸಗಣಿಗೆ ಎರೆಹುಳುಗಳನ್ನು ಎಂದಿಗೂ ಬಿಡಬೇಡಿ!** ತಾಜಾ ಸಗಣಿಯಲ್ಲಿ ಹೆಚ್ಚಿನ ಶಾಖ ಮತ್ತು ಅಮೋನಿಯಾ ಉತ್ಪತ್ತಿಯಾಗಿ ಹುಳುಗಳು ಸಾಯುತ್ತವೆ.
• ದನದ ಸಗಣಿ ಮತ್ತು ಕತ್ತರಿಸಿದ ಒಣ ಕೃಷಿ ತ್ಯಾಜ್ಯವನ್ನು **3:1 ಅನುಪಾತದಲ್ಲಿ** ಬೆರೆಸಿ, ನೀರು ಚಿಮುಕಿಸಿ **15–20 ದಿನಗಳ ಕಾಲ** ತಂಪಾಗಲು ಬಿಡಿ (Pre-composting).
• ನೇರ ಬಿಸಿಲು, ಮಳೆ ಮತ್ತು ಇರುವೆಗಳಿಂದ ರಕ್ಷಿತವಾದ ನೆರಳಿನ ಜಾಗವನ್ನು ಆರಿಸಿ.
• ತಳದಲ್ಲಿ ನೀರು ಬಸಿದುಹೋಗಲು **15–20 ಸೆಂ.ಮೀ** ಒಣ ಎಲೆ, ಭತ್ತದ ಹೊಟ್ಟು ಅಥವಾ ತೆಂಗಿನ ನಾರಿನ ಹಾಸಿಗೆ ಹಾಕಿ.

**2. ಎರೆಹುಳುಗಳನ್ನು ಬಿಡುವುದು:**
• ಮಿಶ್ರಣ ತಂಪಾದ ನಂತರ 1.5–2 ಅಡಿ ಎತ್ತರಕ್ಕೆ ತುಂಬಿ, ಪ್ರತಿ ಚದರ ಮೀಟರ್‌ಗೆ ಸುಮಾರು **1,500–2,000 ಕೆಂಪು ಎರೆಹುಳುಗಳನ್ನು** (*Eisenia fetida* / *Eudrilus eugeniae*) ಬಿಡಿ. ಒದ್ದೆ ಗೋಣಿಚೀಲದಿಂದ ಮುಚ್ಚಿ.

**3. ನಿರಂತರ ಆರೈಕೆ:**
• **ಶೇ.40–60 ತೇವಾಂಶ** ಕಾಪಾಡಲು ನಿಯಮಿತವಾಗಿ ನೀರು ಚಿಮುಕಿಸಿ (ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿಕೊಳ್ಳಿ). ಎಣ್ಣೆ, ಮಸಾಲೆ, ಮಾಂಸ ಮತ್ತು ನಿಂಬೆ ಸಿಪ್ಪೆ ಹಾಕಬೇಡಿ.

**4. ಕೊಯ್ಲು ಮಾಡುವ ಸಮಯ ಮತ್ತು ವಿಧಾನ:**
• **45–60 ದಿನಗಳಲ್ಲಿ** ಮೇಲ್ಭಾಗದಲ್ಲಿ ಗಾಢ ಕಂದು ಬಣ್ಣದ ಚಹಾ ಪುಡಿಯಂತಹ ಎರೆಹುಳು ಗೊಬ್ಬರ ಸಿದ್ಧವಾಗುತ್ತದೆ.
• ಕೊಯ್ಲಿಗೆ 2–3 ದಿನ ಮುನ್ನ ನೀರು ಹಾಕುವುದನ್ನು ನಿಲ್ಲಿಸಿ — ಹುಳುಗಳು ತಳಕ್ಕೆ ಹೋಗುತ್ತವೆ. ಮೇಲಿನ ಗೊಬ್ಬರವನ್ನು ತೆಗೆದು ಶಂಕುವಿನಾಕಾರದ ರಾಶಿ ಮಾಡಿ, ಉಳಿದ ಹುಳುಗಳನ್ನು ಬೇರ್ಪಡಿಸಿ ಜರಡಿ ಹಿಡಿದು ನೆರಳಿನಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ.`,
    },
  },
  {
    id: 'cattle-urine-pest',
    emoji: '🐄',
    color: 'emerald',
    title: { en: 'Cattle-Urine-Based Pest Management', kn: 'ಗೋಮೂತ್ರ ಆಧಾರಿತ ಕೀಟ ನಿರ್ವಹಣೆ' },
    summary: {
      en: 'Check crop- and pest-specific traditional cattle-urine preparations, handling precautions, and official sources.',
      kn: 'ಬೆಳೆ ಮತ್ತು ಕೀಟ-ನಿರ್ದಿಷ್ಟ ಗೋಮೂತ್ರ ಆಧಾರಿತ ಸಾಂಪ್ರದಾಯಿಕ ವಿಧಾನಗಳು, ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು ಮತ್ತು ಅಧಿಕೃತ ಮೂಲಗಳು.',
    },
    isCattleUrineInteractive: true,
    content: {
      en: 'Select a crop and target pest below to check whether a documented traditional cattle-urine preparation exists.',
      kn: 'ದೃಢೀಕೃತ ಸಾಂಪ್ರದಾಯಿಕ ಗೋಮೂತ್ರ ತಯಾರಿಕೆ ಇದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಲು ಕೆಳಗೆ ಬೆಳೆ ಮತ್ತು ಕೀಟವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    },
  },
  {
    id: 'pest-natural',
    emoji: '🐞',
    color: 'red',
    title: { en: 'Natural Pest Management', kn: 'ನೈಸರ್ಗಿಕ ಕೀಟ ನಿರ್ವಹಣೆ' },
    summary: {
      en: 'Control pests naturally with beneficial insects, companion planting, and traps.',
      kn: 'ಪ್ರಯೋಜನಕಾರಿ ಕೀಟಗಳು, ಸಂಗಾತಿ ನೆಡುವಿಕೆ ಮತ್ತು ಬಲೆಗಳೊಂದಿಗೆ ನೈಸರ್ಗಿಕವಾಗಿ ಕೀಟಗಳನ್ನು ನಿಯಂತ್ರಿಸಿ.',
    },
    content: {
      en: `**🐞 Beneficial Insects:**
• Ladybugs – eat aphids (up to 50/day)
• Lacewings – consume whiteflies, mealybugs
• Trichogramma wasps – parasitize moth eggs
• Spiders – general predators

**🌻 Companion Planting:**
• Marigold with tomatoes → repels whiteflies
• Basil with peppers → repels aphids
• Garlic with roses → repels beetles
• Sunflower borders → attract beneficial insects away from crops

**🪤 Natural Traps:**
• Yellow sticky traps for whiteflies and aphids
• Pheromone traps for fruit borers and bollworms
• Light traps for moths and flying insects

**🌿 Cultural Practices:**
• Remove and destroy infected plant parts
• Maintain field hygiene
• Use healthy, disease-free seeds
• Practice crop rotation to break pest cycles`,
      kn: `**ಪ್ರಯೋಜನಕಾರಿ ಕೀಟಗಳು:**
• ಲೇಡಿಬಗ್‌ಗಳು – ಹೇನುಗಳನ್ನು ತಿನ್ನುತ್ತವೆ
• ಲೇಸ್‌ವಿಂಗ್‌ಗಳು – ಬಿಳಿನೊಣಗಳನ್ನು ನಿಯಂತ್ರಿಸುತ್ತವೆ

**ಸಂಗಾತಿ ನೆಡುವಿಕೆ:**
• ಟೊಮೆಟೊದೊಂದಿಗೆ ಚೆಂಡು ಹೂವು
• ಮೆಣಸಿನಕಾಯಿಯೊಂದಿಗೆ ತುಳಸಿ`,
    },
  },
  {
    id: 'neem',
    emoji: '🌿',
    color: 'teal',
    title: { en: 'Neem-based Pest Management', kn: 'ಬೇವಿನ ಆಧಾರಿತ ಕೀಟ ನಿರ್ವಹಣೆ' },
    summary: {
      en: 'Use neem oil, neem cake, and preparations for effective pest control.',
      kn: 'ಪರಿಣಾಮಕಾರಿ ಕೀಟ ನಿಯಂತ್ರಣಕ್ಕಾಗಿ ಬೇವಿನ ಎಣ್ಣೆ, ಬೇವಿನ ಹಿಂಡಿ ಬಳಸಿ.',
    },
    content: {
      en: `**Why Neem?**
Neem (Azadirachta indica) contains Azadirachtin, a natural insecticide that disrupts insect feeding, growth, and reproduction. It's safe for humans, animals, and beneficial insects when used correctly.

**🫒 Neem Oil Spray:**
• Mix 5ml neem oil + 1ml liquid soap in 1L water
• Shake well and spray on affected plants
• Best applied in early morning or late evening
• Effective against: aphids, whiteflies, mites, caterpillars

**🧱 Neem Cake Application:**
• Apply 250 kg/hectare to soil before planting
• Acts as both fertilizer and pest deterrent
• Controls soil-borne pests: nematodes, grubs, termites
• Slowly releases nutrients (NPK: 5-1-2)

**📋 Neem Seed Kernel Extract (NSKE 5%):**
• Crush 500g neem seed kernels
• Soak in 10L water overnight
• Filter and spray – most potent neem preparation`,
      kn: `**ಏಕೆ ಬೇವು?**
ಬೇವು ಅಜಾಡಿರಾಕ್ಟಿನ್ ಅನ್ನು ಹೊಂದಿದೆ, ಇದು ನೈಸರ್ಗಿಕ ಕೀಟನಾಶಕ.

**ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪರಣೆ:**
• 5ml ಬೇವಿನ ಎಣ್ಣೆ + 1ml ಸೋಪ್ 1L ನೀರಿನಲ್ಲಿ

**ಬೇವಿನ ಹಿಂಡಿ:**
• ನಾಟಿ ಮಾಡುವ ಮೊದಲು ಮಣ್ಣಿಗೆ ಹಾಕಿ`,
    },
  },
  {
    id: 'crop-rotation',
    emoji: '🔄',
    color: 'blue',
    title: { en: 'Crop Rotation', kn: 'ಬೆಳೆ ಸರದಿ' },
    summary: {
      en: 'Maintain soil health and break pest cycles with smart crop rotation plans.',
      kn: 'ಬುದ್ಧಿವಂತ ಬೆಳೆ ಸರದಿ ಯೋಜನೆಗಳೊಂದಿಗೆ ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾಪಾಡಿ.',
    },
    content: {
      en: `**Benefits of Crop Rotation:**
• Breaks pest and disease cycles
• Improves soil structure and fertility
• Reduces weed pressure
• Better nutrient utilization
• Higher overall yield

**Example Rotations for Karnataka:**
🌾 **Rice-based (Irrigated):** Season 1 (Kharif): Rice → Season 2 (Rabi): Pulses/Groundnut → Season 3 (Summer): Green manure/Sunflower
🌽 **Dryland Rotation:** Year 1: Jowar/Ragi → Year 2: Groundnut/Redgram → Year 3: Sunflower + Intercrop pulses`,
      kn: `**ಬೆಳೆ ಸರದಿಯ ಪ್ರಯೋಜನಗಳು:**
• ಕೀಟ ಮತ್ತು ರೋಗ ಚಕ್ರಗಳನ್ನು ಮುರಿಯುತ್ತದೆ
• ಮಣ್ಣಿನ ಫಲವತ್ತತೆ ಸುಧಾರಿಸುತ್ತದೆ

**ಕರ್ನಾಟಕಕ್ಕೆ ಉದಾಹರಣೆ:**
ಭತ್ತ → ಬೇಳೆಕಾಳುಗಳು → ಹಸಿರೆಲೆ ಗೊಬ್ಬರ`,
    },
  },
  {
    id: 'intercropping',
    emoji: '🌾',
    color: 'lime',
    title: { en: 'Intercropping', kn: 'ಅಂತರ ಬೆಳೆ' },
    summary: {
      en: 'Grow compatible crops together for maximum land use and natural pest control.',
      kn: 'ಗರಿಷ್ಠ ಭೂಬಳಕೆ ಮತ್ತು ನೈಸರ್ಗಿಕ ಕೀಟ ನಿಯಂತ್ರಣಕ್ಕಾಗಿ ಹೊಂದಿಕೊಳ್ಳುವ ಬೆಳೆಗಳನ್ನು ಒಟ್ಟಿಗೆ ಬೆಳೆಸಿ.',
    },
    content: {
      en: `**Compatible Crop Pairs for Karnataka:**
🌽 Maize + Redgram (Tur dal) – 4:2 row ratio
🥜 Groundnut + Sunflower – 6:1 row ratio
🌾 Ragi + Field beans (Avare) – 8:1 row ratio
🍅 Tomato + Marigold – pest repellent border`,
      kn: `**ಹೊಂದಿಕೊಳ್ಳುವ ಬೆಳೆ ಜೋಡಿಗಳು:**
• ಮೆಕ್ಕೆಜೋಳ + ತೊಗರಿ
• ಕಡಲೆಕಾಯಿ + ಸೂರ್ಯಕಾಂತಿ
• ರಾಗಿ + ಅವರೆಕಾಳು`,
    },
  },
  {
    id: 'soil-health',
    emoji: '🪨',
    color: 'stone',
    title: { en: 'Soil Health', kn: 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ' },
    summary: {
      en: 'Test, improve, and maintain your soil for best crop performance.',
      kn: 'ಉತ್ತಮ ಬೆಳೆ ಕಾರ್ಯಕ್ಷಮತೆಗಾಗಿ ನಿಮ್ಮ ಮಣ್ಣನ್ನು ಪರೀಕ್ಷಿಸಿ ಮತ್ತು ಸುಧಾರಿಸಿ.',
    },
    content: {
      en: `**🔬 Soil Testing:**
• Get soil tested at nearest Krishi Vigyan Kendra (KVK) or Soil Testing Lab
• Ideal pH for most crops: 6.0-7.5

**🌱 Soil Improvement:**
• Green Manure (Dhaincha, Sunhemp) at flowering (45–60 days)
• Mulching: 5–10 cm crop residue layer
• Bio-fertilizers: Rhizobium, Azospirillum, PSB`,
      kn: `**ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ:**
• ಹತ್ತಿರದ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರ (KVK) ನಲ್ಲಿ ಮಣ್ಣು ಪರೀಕ್ಷಿಸಿ

**ಹಸಿರೆಲೆ ಗೊಬ್ಬರ:**
• ಡೈಂಚಾ ಅಥವಾ ಸಣಹೆಂಪ್ ಬೆಳೆಸಿ ಹೂಬಿಡುವ ಹಂತದಲ್ಲಿ ಮಣ್ಣಿಗೆ ಸೇರಿಸಿ`,
    },
  },
  {
    id: 'benefits',
    emoji: '✨',
    color: 'emerald',
    title: { en: 'Benefits of Organic Farming', kn: 'ಸಾವಯವ ಕೃಷಿಯ ಪ್ರಯೋಜನಗಳು' },
    summary: {
      en: 'Health, environmental, and economic advantages of going organic.',
      kn: 'ಸಾವಯವಕ್ಕೆ ಹೋಗುವ ಆರೋಗ್ಯ, ಪರಿಸರ ಮತ್ತು ಆರ್ಥಿಕ ಪ್ರಯೋಜನಗಳು.',
    },
    content: {
      en: `**🏥 Health & Environmental Benefits:**
• Chemical-free produce and safer farmer working conditions
• Better soil carbon and water conservation
• Group certification via PGS (Participatory Guarantee System)`,
      kn: `**ಆರೋಗ್ಯ ಮತ್ತು ಆರ್ಥಿಕ ಪ್ರಯೋಜನಗಳು:**
• ರಾಸಾಯನಿಕ-ಮುಕ್ತ ಆಹಾರ
• ಮಣ್ಣಿನ ಸಾವಯವ ಇಂಗಾಲ ಮತ್ತು ನೀರಿನ ಸಂರಕ್ಷಣೆ`,
    },
  },
];

const colorMap = {
  green: { bg: 'bg-green-50', border: 'border-green-200', header: 'bg-green-600', text: 'text-green-700', ring: 'ring-green-300' },
  amber: { bg: 'bg-amber-50', border: 'border-amber-200', header: 'bg-amber-600', text: 'text-amber-700', ring: 'ring-amber-300' },
  yellow: { bg: 'bg-yellow-50', border: 'border-yellow-200', header: 'bg-yellow-600', text: 'text-yellow-700', ring: 'ring-yellow-300' },
  red: { bg: 'bg-red-50', border: 'border-red-200', header: 'bg-red-600', text: 'text-red-700', ring: 'ring-red-300' },
  teal: { bg: 'bg-teal-50', border: 'border-teal-200', header: 'bg-teal-600', text: 'text-teal-700', ring: 'ring-teal-300' },
  blue: { bg: 'bg-blue-50', border: 'border-blue-200', header: 'bg-blue-600', text: 'text-blue-700', ring: 'ring-blue-300' },
  lime: { bg: 'bg-lime-50', border: 'border-lime-200', header: 'bg-lime-600', text: 'text-lime-700', ring: 'ring-lime-300' },
  stone: { bg: 'bg-stone-50', border: 'border-stone-200', header: 'bg-stone-600', text: 'text-stone-700', ring: 'ring-stone-300' },
  emerald: { bg: 'bg-emerald-50', border: 'border-emerald-200', header: 'bg-emerald-600', text: 'text-emerald-700', ring: 'ring-emerald-300' },
};

const FALLBACK_CROPS = [
  { id: 'rice', name: { en: 'Rice (Paddy)', kn: 'ಭತ್ತ' }, commonPests: [{ id: 'rice_stem_borer', name: { en: 'Yellow Stem Borer', kn: 'ಹಳದಿ ಕಾಂಡ ಕೊರಕ' } }, { id: 'rice_blast', name: { en: 'Rice Blast Disease', kn: 'ಭತ್ತದ ಬೆಂಕಿ ರೋಗ' } }] },
  { id: 'cotton', name: { en: 'Cotton', kn: 'ಹತ್ತಿ' }, commonPests: [{ id: 'cotton_aphid', name: { en: 'Aphids / Jassids (Sucking Pests)', kn: 'ಹೇನು / ಜಿಗಿಹುಳು' } }, { id: 'cotton_pink_bollworm', name: { en: 'Pink Bollworm', kn: 'ಗುಲಾಬಿ ಕಾಯಿಕೊರಕ' } }] },
  { id: 'tomato', name: { en: 'Tomato', kn: 'ಟೊಮೇಟೊ' }, commonPests: [{ id: 'tomato_whitefly', name: { en: 'Whiteflies / Aphids', kn: 'ಬಿಳಿನೊಣ / ಹೇನು' } }, { id: 'tomato_fruit_borer', name: { en: 'Fruit Borer', kn: 'ಕಾಯಿಕೊರಕ' } }] },
  { id: 'brinjal', name: { en: 'Brinjal', kn: 'ಬದನೆಕಾಯಿ' }, commonPests: [{ id: 'brinjal_shoot_borer', name: { en: 'Shoot & Fruit Borer', kn: 'ಕಾಂಡ ಮತ್ತು ಕಾಯಿ ಕೊರಕ' } }] },
  { id: 'chilli', name: { en: 'Chilli', kn: 'ಮೆಣಸಿನಕಾಯಿ' }, commonPests: [{ id: 'chilli_thrips', name: { en: 'Thrips / Mites', kn: 'ಥ್ರಿಪ್ಸ್ / ನುಸಿ' } }] },
  { id: 'ragi', name: { en: 'Ragi (Finger Millet)', kn: 'ರಾಗಿ' }, commonPests: [{ id: 'ragi_blast', name: { en: 'Ragi Blast Disease', kn: 'ರಾಗಿ ಬೆಂಕಿ ರೋಗ' } }] },
];

export default function OrganicFarming() {
  const { t, language } = useLanguage();
  const isKn = language === 'kn';
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [slideIndex, setSlideIndex] = useState(0);

  // Cattle-urine pest selector state
  const [cropsCatalog, setCropsCatalog] = useState(FALLBACK_CROPS);
  const [selectedCropId, setSelectedCropId] = useState('');
  const [selectedPestId, setSelectedPestId] = useState('');

  const cardRefs = useRef({});

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let mounted = true;
    apiFetch('/api/pesticides/crops')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (mounted && json?.data && Array.isArray(json.data) && json.data.length > 0) {
          setCropsCatalog(json.data);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const selectedCropObj = useMemo(
    () => cropsCatalog.find((c) => c.id === selectedCropId) || null,
    [cropsCatalog, selectedCropId]
  );

  const availablePests = useMemo(
    () => selectedCropObj?.commonPests || [],
    [selectedCropObj]
  );

  const selectedPestObj = useMemo(
    () => availablePests.find((p) => p.id === selectedPestId) || null,
    [availablePests, selectedPestId]
  );

  const matchedCattleUrineGuide = useMemo(() => {
    if (!selectedCropObj || !selectedPestObj) return null;
    const cropIdLower = selectedCropObj.id.toLowerCase();
    const pestHaystack = `${selectedPestObj.id} ${selectedPestObj.name?.en || ''} ${selectedPestObj.name?.kn || ''}`.toLowerCase();

    return (
      VERIFIED_CATTLE_URINE_GUIDES.find(
        (g) =>
          g.cropIds.includes(cropIdLower) &&
          g.pestKeywords.some((kw) => pestHaystack.includes(kw.toLowerCase()))
      ) || null
    );
  }, [selectedCropObj, selectedPestObj]);

  const filtered = TOPICS.filter((topic) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      topic.title.en.toLowerCase().includes(q) ||
      topic.title.kn.includes(q) ||
      topic.summary.en.toLowerCase().includes(q) ||
      topic.summary.kn.includes(q)
    );
  });

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const openDetailedCardFromSlide = (targetId) => {
    setSearch('');
    setExpandedId(targetId);
    setTimeout(() => {
      const el = cardRefs.current[targetId];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner />
      </div>
    );
  }

  const activeSlide = FEATURED_SLIDES[slideIndex];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-green-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-green-700 via-green-600 to-emerald-600 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 left-8 text-8xl">🌱</div>
          <div className="absolute top-12 right-16 text-7xl">🌿</div>
          <div className="absolute bottom-4 left-1/3 text-6xl">🍃</div>
          <div className="absolute bottom-8 right-8 text-8xl">🌻</div>
        </div>
        <div className="relative max-w-5xl mx-auto px-4 py-12 sm:py-16 text-center">
          <div className="text-6xl mb-4">🌾</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3">
            {isKn ? 'ಸಾವಯವ ಕೃಷಿ ಅನ್ವೇಷಿಸಿ' : 'Discover Organic Farming'}
          </h1>
          <p className="text-lg sm:text-xl text-green-100 max-w-2xl mx-auto mb-6">
            {isKn
              ? 'ಆರೋಗ್ಯಕರ ಆಹಾರ, ಆರೋಗ್ಯಕರ ಭೂಮಿ, ಉತ್ತಮ ಜೀವನ'
              : 'Healthy food, healthy land, better living — your complete guide to organic farming'}
          </p>
          <div className="flex flex-wrap gap-3 justify-center text-sm">
            <span className="bg-white/20 backdrop-blur px-4 py-1.5 rounded-full">🌱 {isKn ? '10 ವಿಷಯಗಳು' : '10 Topics'}</span>
            <span className="bg-white/20 backdrop-blur px-4 py-1.5 rounded-full">🎧 {isKn ? 'ಧ್ವನಿ ಬೆಂಬಲ' : 'Voice Support'}</span>
            <span className="bg-white/20 backdrop-blur px-4 py-1.5 rounded-full">🌐 {isKn ? 'ಕನ್ನಡ + English' : 'English + ಕನ್ನಡ'}</span>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="max-w-5xl mx-auto px-4 -mt-6 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg p-4">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder={isKn ? 'ವಿಷಯಗಳನ್ನು ಹುಡುಕಿ...' : 'Search topics...'}
          />
        </div>
      </div>

      {/* Featured Slide Guide: Cattle Waste in Organic Farming */}
      <div className="max-w-5xl mx-auto px-4 pt-8">
        <section className="bg-white rounded-3xl border-2 border-green-200 shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-green-800 to-emerald-700 px-5 py-4 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold">{t('organic.slideGuideTitle')}</h2>
              <p className="text-xs sm:text-sm text-green-100 mt-0.5">{t('organic.slideGuideSubtitle')}</p>
            </div>
            <span className="self-start sm:self-center text-xs font-bold bg-white/20 px-3 py-1 rounded-full shrink-0">
              {t('organic.slideOf')} {slideIndex + 1} / {FEATURED_SLIDES.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
            <div className="md:col-span-5 bg-gray-100 relative aspect-[4/3] md:aspect-auto md:min-h-[260px]">
              <img
                src={activeSlide.image}
                alt={isKn ? activeSlide.title.kn : activeSlide.title.en}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <span className="inline-block text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900">
                  {isKn ? activeSlide.badge.kn : activeSlide.badge.en}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900">
                  {isKn ? activeSlide.title.kn : activeSlide.title.en}
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {isKn ? activeSlide.caption.kn : activeSlide.caption.en}
                </p>
              </div>

              <div className="pt-2 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSlideIndex((prev) => (prev === 0 ? FEATURED_SLIDES.length - 1 : prev - 1))}
                    className="px-3.5 py-2 rounded-xl border border-gray-300 bg-gray-50 hover:bg-gray-100 text-xs sm:text-sm font-bold text-gray-800 transition-colors"
                  >
                    ← {t('organic.prevSlide')}
                  </button>
                  <div className="flex items-center gap-1.5 px-1">
                    {FEATURED_SLIDES.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        aria-label={`Slide ${idx + 1}`}
                        onClick={() => setSlideIndex(idx)}
                        className={`h-2.5 rounded-full transition-all ${
                          idx === slideIndex ? 'w-6 bg-green-700' : 'w-2.5 bg-gray-300 hover:bg-gray-400'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSlideIndex((prev) => (prev + 1) % FEATURED_SLIDES.length)}
                    className="px-3.5 py-2 rounded-xl border border-gray-300 bg-gray-50 hover:bg-gray-100 text-xs sm:text-sm font-bold text-gray-800 transition-colors"
                  >
                    {t('organic.nextSlide')} →
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => openDetailedCardFromSlide(activeSlide.targetCardId)}
                  className="px-4 py-2 rounded-xl bg-green-700 hover:bg-green-800 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
                >
                  {t('organic.openDetailedCard')} ↓
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Topics Grid */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-lg">{isKn ? 'ಯಾವುದೇ ವಿಷಯಗಳು ಕಂಡುಬಂದಿಲ್ಲ' : 'No topics found'}</p>
            <p className="text-sm mt-1">{isKn ? 'ನಿಮ್ಮ ಹುಡುಕಾಟವನ್ನು ಬದಲಿಸಿ ಪ್ರಯತ್ನಿಸಿ' : 'Try adjusting your search'}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((topic) => {
              const colors = colorMap[topic.color] || colorMap.green;
              const isExpanded = expandedId === topic.id;

              return (
                <div
                  key={topic.id}
                  ref={(el) => { cardRefs.current[topic.id] = el; }}
                  className={`col-span-1 ${isExpanded ? 'sm:col-span-2 lg:col-span-3' : ''}`}
                >
                  <div
                    className={`rounded-2xl border-2 ${colors.border} ${colors.bg} overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 ${
                      isExpanded ? 'ring-2 ' + colors.ring : ''
                    }`}
                  >
                    {/* Card Header */}
                    <button
                      type="button"
                      onClick={() => toggleExpand(topic.id)}
                      className="w-full text-left p-5 focus:outline-none focus:ring-2 focus:ring-green-400 rounded-t-2xl"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-3xl flex-shrink-0">{topic.emoji}</span>
                        <div className="flex-1 min-w-0">
                          <h3 className={`font-bold text-lg ${colors.text}`}>
                            {topic.title[language]}
                          </h3>
                          <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                            {topic.summary[language]}
                          </p>
                        </div>
                        <svg
                          className={`w-5 h-5 mt-1 flex-shrink-0 text-gray-400 transition-transform duration-300 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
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
                        isExpanded ? 'max-h-[3200px] opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="px-5 pb-5 border-t border-gray-200/50 space-y-4">
                        <div className="flex items-center justify-between mt-4">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${colors.header} text-white`}>
                            {topic.emoji} {isKn ? 'ವಿವರವಾದ ಮಾರ್ಗದರ್ಶಿ' : 'Detailed Guide'}
                          </span>
                          <VoiceButton text={topic.content[language]} lang={isKn ? 'kn-IN' : 'en-IN'} />
                        </div>

                        {topic.isCattleUrineInteractive ? (
                          <div className="space-y-4">
                            <p className="text-xs sm:text-sm text-gray-700 font-medium">
                              {t('organic.separateNote')}
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white p-4 rounded-xl border border-emerald-200">
                              <div>
                                <label className="block text-xs font-bold text-gray-700 mb-1">
                                  {t('organic.selectCropLabel')}
                                </label>
                                <select
                                  value={selectedCropId}
                                  onChange={(e) => {
                                    setSelectedCropId(e.target.value);
                                    setSelectedPestId('');
                                  }}
                                  className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm bg-white focus:ring-2 focus:ring-emerald-500"
                                >
                                  <option value="">{t('organic.chooseCropPlaceholder')}</option>
                                  {cropsCatalog.map((c) => (
                                    <option key={c.id} value={c.id}>
                                      {c.emoji || '🌱'} {isKn ? c.name?.kn || c.name?.en : c.name?.en}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              <div>
                                <label className="block text-xs font-bold text-gray-700 mb-1">
                                  {t('organic.selectPestLabel')}
                                </label>
                                <select
                                  value={selectedPestId}
                                  onChange={(e) => setSelectedPestId(e.target.value)}
                                  disabled={!selectedCropId}
                                  className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm bg-white disabled:bg-gray-100 focus:ring-2 focus:ring-emerald-500"
                                >
                                  <option value="">{t('organic.choosePestPlaceholder')}</option>
                                  {availablePests.map((p) => (
                                    <option key={p.id} value={p.id}>
                                      {isKn ? p.name?.kn || p.name?.en : p.name?.en}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>

                            {selectedCropId && selectedPestId && (
                              matchedCattleUrineGuide ? (
                                <div className="bg-white rounded-2xl border border-emerald-300 p-5 space-y-3 shadow-sm">
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <h4 className="text-base sm:text-lg font-extrabold text-emerald-950">
                                      {isKn ? matchedCattleUrineGuide.preparationName.kn : matchedCattleUrineGuide.preparationName.en}
                                    </h4>
                                    <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                                      {t('organic.traditionalBadge')}
                                    </span>
                                  </div>
                                  <p className="text-xs font-semibold text-emerald-800">
                                    {isKn ? matchedCattleUrineGuide.evidenceLabel.kn : matchedCattleUrineGuide.evidenceLabel.en}
                                  </p>

                                  <div className="space-y-2.5 text-xs sm:text-sm text-gray-800">
                                    <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-100">
                                      <div className="font-bold text-emerald-950 mb-0.5">{t('organic.inspectFirstHeading')}</div>
                                      <p>{isKn ? matchedCattleUrineGuide.inspectFirst.kn : matchedCattleUrineGuide.inspectFirst.en}</p>
                                    </div>
                                    <div className="p-3 rounded-xl bg-gray-50 border border-gray-200">
                                      <div className="font-bold text-gray-900 mb-0.5">{t('organic.preparationHeading')}</div>
                                      <p>{isKn ? matchedCattleUrineGuide.preparationDetails.kn : matchedCattleUrineGuide.preparationDetails.en}</p>
                                    </div>
                                    <div className="p-3 rounded-xl bg-blue-50/50 border border-blue-100">
                                      <div className="font-bold text-blue-950 mb-0.5">{t('organic.monitorOutcomeHeading')}</div>
                                      <p>{isKn ? matchedCattleUrineGuide.monitorOutcome.kn : matchedCattleUrineGuide.monitorOutcome.en}</p>
                                    </div>
                                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-950">
                                      <div className="font-bold mb-0.5">{t('organic.precautionsHeading')}</div>
                                      <p>{isKn ? matchedCattleUrineGuide.precautions.kn : matchedCattleUrineGuide.precautions.en}</p>
                                    </div>
                                  </div>

                                  <div className="pt-2 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                                    <span className="text-gray-600 font-medium">{matchedCattleUrineGuide.sourceTitle}</span>
                                    <a
                                      href={matchedCattleUrineGuide.sourceUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-emerald-700 hover:text-emerald-900 font-bold underline"
                                    >
                                      {t('organic.officialSource')} ↗
                                    </a>
                                  </div>
                                </div>
                              ) : (
                                <div className="bg-amber-50 border border-amber-300 rounded-2xl p-5 space-y-3">
                                  <div className="font-extrabold text-sm sm:text-base text-amber-950">
                                    {t('organic.noMatchMessage')}
                                  </div>
                                  <p className="text-xs sm:text-sm text-amber-900">
                                    {t('organic.noMatchSubtext')}
                                  </p>
                                  <div className="flex flex-wrap gap-2 pt-1">
                                    <Link
                                      to="/crop-diseases"
                                      className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold"
                                    >
                                      {t('organic.linkCropDiseases')} →
                                    </Link>
                                    <Link
                                      to="/pesticide-advisory"
                                      className="px-3.5 py-2 rounded-xl bg-white border border-emerald-300 text-emerald-900 hover:bg-emerald-50 text-xs font-bold"
                                    >
                                      {t('organic.linkIpmGuide')} →
                                    </Link>
                                  </div>
                                </div>
                              )
                            )}
                          </div>
                        ) : (
                          <>
                            <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-line leading-relaxed">
                              {topic.content[language]}
                            </div>
                            {Array.isArray(topic.sources) && topic.sources.length > 0 && (
                              <div className="pt-3 border-t border-gray-200/70 space-y-1.5">
                                <div className="text-xs font-bold uppercase text-gray-600">
                                  {t('organic.officialSource')}
                                </div>
                                <div className="flex flex-wrap gap-2">
                                  {topic.sources.map((src, sIdx) => (
                                    <a
                                      key={sIdx}
                                      href={src.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-xs font-bold text-green-800 hover:bg-green-50 underline"
                                    >
                                      <span>{src.title}</span>
                                      <span>↗</span>
                                    </a>
                                  ))}
                                </div>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-12 text-center bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-8">
          <div className="text-4xl mb-3">🌍</div>
          <h3 className="text-xl font-bold text-green-800 mb-2">
            {isKn ? 'ಸಾವಯವ ಕೃಷಿ ಪ್ರಾರಂಭಿಸಿ!' : 'Start Your Organic Journey!'}
          </h3>
          <p className="text-green-700 max-w-lg mx-auto">
            {isKn
              ? 'ನಿಮ್ಮ ಹತ್ತಿರದ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರ (KVK) ಅನ್ನು ಸಂಪರ್ಕಿಸಿ ಉಚಿತ ತರಬೇತಿ ಪಡೆಯಿರಿ.'
              : 'Contact your nearest Krishi Vigyan Kendra (KVK) for free training on organic farming practices.'}
          </p>
        </div>
      </div>
    </div>
  );
}
