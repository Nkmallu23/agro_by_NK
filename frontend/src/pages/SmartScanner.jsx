import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { apiFetch } from '../config/api';
import SeedReportSection from '../components/SeedReportSection';
import FertilizerReportSection from '../components/FertilizerReportSection';
import {
  CameraIcon,
  PhotoIcon,
  ArrowPathIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  PrinterIcon,
  XMarkIcon,
  ArrowLeftIcon,
  SparklesIcon,
  ViewfinderCircleIcon,
  ShieldCheckIcon,
  DocumentArrowDownIcon,
  BeakerIcon,
  BugAntIcon,
  SunIcon,
  ArrowRightIcon,
  CheckBadgeIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  ClipboardDocumentCheckIcon,
  ChatBubbleLeftRightIcon,
  ShieldExclamationIcon,
  NoSymbolIcon,
  LightBulbIcon,
  MagnifyingGlassIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

// The 4 Specialized Agricultural Categories
const CATEGORIES = [
  {
    id: 'plant',
    enumId: 'PLANT',
    icon: '🌱',
    en: {
      name: 'Scan Plant / Crop',
      subtitle: 'Crop Health, Leaf Disease & Pest Diagnostics',
      desc: 'Scan leaves, stems, fruits, or insects to identify crops, diagnose diseases, pest damage, and get verified CIBRC & IPM solutions.'
    },
    kn: {
      name: 'ಸಸ್ಯ / ಬೆಳೆ ಸ್ಕ್ಯಾನರ್',
      subtitle: 'ಬೆಳೆ ಆರೋಗ್ಯ, ಎಲೆ ರೋಗ ಮತ್ತು ಕೀಟ ತಪಾಸಣೆ',
      desc: 'ಬೆಳೆಯ ಎಲೆ, ಕಾಂಡ, ಹಣ್ಣು ಅಥವಾ ಕೀಟವನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ರೋಗ, ಕೀಟ ಬಾಧೆ ಗುರುತಿಸಿ ಮತ್ತು CIBRC ಹಾಗೂ IPM ಪರಿಹಾರಗಳನ್ನು ಪಡೆಯಿರಿ.'
    },
    badge: 'Crops & Pests',
    border: 'border-emerald-300',
    accentBg: 'bg-emerald-50',
    textColor: 'text-emerald-700'
  },
  {
    id: 'soil',
    enumId: 'SOIL',
    icon: '🟤',
    en: {
      name: 'Scan Soil',
      subtitle: 'Texture, Structure & Soil Health Analysis',
      desc: 'Analyze visible soil color, texture crumbs, moisture retention, organic residue, and get mandatory laboratory testing guidance.'
    },
    kn: {
      name: 'ಮಣ್ಣು ಸ್ಕ್ಯಾನರ್',
      subtitle: 'ರಚನೆ, ಬಣ್ಣ ಮತ್ತು ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಣೆ',
      desc: 'ಮಣ್ಣಿನ ಬಣ್ಣ, ರಚನೆ, ತೇವಾಂಶ ಮತ್ತು ಸಾವಯವ ಅಂಶದ ಲಕ್ಷಣಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ ಹಾಗೂ ಕಡ್ಡಾಯ ಲ್ಯಾಬ್ ಪರೀಕ್ಷೆಗಳ ವಿವರ ಪಡೆಯಿರಿ.'
    },
    badge: 'Farmland Soil',
    border: 'border-amber-300',
    accentBg: 'bg-amber-50',
    textColor: 'text-amber-800'
  },
  {
    id: 'fertilizer',
    enumId: 'FERTILIZER_PRODUCT',
    icon: '🧪',
    en: {
      name: 'Scan Fertilizer / Product',
      subtitle: 'Packaging OCR, NPK Ratio & Safe Dosage',
      desc: 'Read labels on fertilizer bags, pesticide bottles, fungicides, or biopesticides to verify active ingredients, crops, and PPE safety.'
    },
    kn: {
      name: 'ರಸಗೊಬ್ಬರ / ಕೃಷಿ ಉತ್ಪನ್ನ ಸ್ಕ್ಯಾನರ್',
      subtitle: 'ಲೇಬಲ್ ಓದುವಿಕೆ, NPK ಪೋಷಕಾಂಶ & ಸುರಕ್ಷಿತ ಬಳಕೆ',
      desc: 'ಗೊಬ್ಬರದ ಚೀಲ ಅಥವಾ ಕೀಟನಾಶಕದ ಬಾಟಲ್ ಲೇಬಲ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ NPK ಅನುಪಾತ, ಬಳಸುವ ಬೆಳೆಗಳು ಮತ್ತು ಸುರಕ್ಷತಾ ನಿಯಮ ತಿಳಿಯಿರಿ.'
    },
    badge: 'Fertilizers & Pesticides',
    border: 'border-blue-300',
    accentBg: 'bg-blue-50',
    textColor: 'text-blue-700'
  },
  {
    id: 'seed',
    enumId: 'SEED',
    icon: '🌾',
    en: {
      name: 'Scan Seeds',
      subtitle: 'Seed Variety, Packet Tags & Sowing Guide',
      desc: 'Scan agricultural seed packets or grains for crop variety, physical purity, germination guidelines, seed treatment, and storage.'
    },
    kn: {
      name: 'ಬೀಜ ಸ್ಕ್ಯಾನರ್',
      subtitle: 'ತಳಿ ವಿವರ, ಪ್ಯಾಕೆಟ್ ಚೀಟಿ & ಬಿತ್ತನೆ ಮಾರ್ಗದರ್ಶಿ',
      desc: 'ಬೀಜದ ಪ್ಯಾಕೆಟ್ ಅಥವಾ ಕಾಳುಗಳನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ತಳಿ ವಿವರ, ಪ್ರಮಾಣೀಕರಣ ಚೀಟಿ, ಮೊಳಕೆ ಸಾಮರ್ಥ್ಯ ಮತ್ತು ಬಿತ್ತನೆ ಕ್ರಮ ತಿಳಿಯಿರಿ.'
    },
    badge: 'Seeds & Packets',
    border: 'border-purple-300',
    accentBg: 'bg-purple-50',
    textColor: 'text-purple-700'
  }
];

// Supported Plant Parts
const PLANT_PARTS = [
  { id: 'leaf', name: { en: 'Leaf / Foliage', kn: 'ಎಲೆ / ಚಿಗುರು' }, icon: '🍃' },
  { id: 'stem', name: { en: 'Stem / Branch', kn: 'ಕಾಂಡ / ಕೊಂಬೆ' }, icon: '🪵' },
  { id: 'root', name: { en: 'Root / Crown', kn: 'ಬೇರು' }, icon: '🥕' },
  { id: 'flower', name: { en: 'Flower / Bud', kn: 'ಹೂವು / ಮೊಗ್ಗು' }, icon: '🌸' },
  { id: 'fruit', name: { en: 'Fruit / Pod / Grain', kn: 'ಕಾಯಿ / ಹಣ್ಣು / ತೆನೆ' }, icon: '🍎' },
  { id: 'insect', name: { en: 'Insect / Pest Specimen', kn: 'ಕೀಟ / ಹುಳು' }, icon: '🐛' },
  { id: 'whole_plant', name: { en: 'Whole Plant / Canopy', kn: 'ಸಂಪೂರ್ಣ ಸಸ್ಯ / ಗಿಡ' }, icon: '🪴' }
];

// Multi-Perspective Diagnostic Capture Slots (Up to 4 angles for enhanced accuracy)
const MULTI_PERSPECTIVE_SLOTS = [
  {
    id: 'leaf_close_up',
    required: true,
    name: { en: 'Leaf Close-Up', kn: 'ಎಲೆಯ ಹತ್ತಿರದ ಚಿತ್ರ' },
    subtitle: { en: 'Primary macro view of lesions, spots or curling', kn: 'ಕಲೆಗಳು, ರಂಧ್ರಗಳು ಅಥವಾ ಮುದುಡುವಿಕೆಯ ಮುಖ್ಯ ನೋಟ' },
    icon: '🍃'
  },
  {
    id: 'leaf_underside',
    required: false,
    name: { en: 'Leaf Underside', kn: 'ಎಲೆಯ ಹಿಂಭಾಗ' },
    subtitle: { en: 'Crucial for spider mites, whiteflies & downy mildew', kn: 'ನುಸಿ, ಬಿಳಿ ನೊಣ ಹಾಗೂ ಶಿಲೀಂಧ್ರಗಳನ್ನು ಪತ್ತೆಹಚ್ಚಲು' },
    icon: '🔍'
  },
  {
    id: 'entire_plant',
    required: false,
    name: { en: 'Whole Plant Canopy', kn: 'ಸಂಪೂರ್ಣ ಸಸ್ಯ / ಗಿಡ' },
    subtitle: { en: 'Evaluates wilting pattern, stunting & viral symptoms', kn: 'ಸೊರಗು, ಬೆಳವಣಿಗೆ ಕುಂಠಿತ ಹಾಗೂ ವೈರಸ್ ಲಕ್ಷಣ ಪರಿಶೀಲನೆ' },
    icon: '🪴'
  },
  {
    id: 'stem_or_fruit',
    required: false,
    name: { en: 'Stem / Fruit / Crown', kn: 'ಕಾಂಡ / ಹಣ್ಣು / ಬುಡ' },
    subtitle: { en: 'Inspects borer holes, collar rot, cankers & fruit spots', kn: 'ಕಾಂಡ ಕೊರೆಯುವ ಹುಳು, ಬುಡ ಕೊಳೆ ಹಾಗೂ ಹಣ್ಣಿನ ಕಲೆಗಳು' },
    icon: '🪵'
  }
];

const SEED_CAPTURE_SLOTS = [
  {
    id: 'entire_seed_sample',
    required: true,
    name: { en: 'Entire Seed Sample', kn: 'ಸಂಪೂರ್ಣ ಬೀಜದ ಮಾದರಿ' },
    subtitle: { en: 'Single non-overlapping layer on plain background', kn: 'ಸರಳ ಹಿನ್ನೆಲೆಯಲ್ಲಿ ಒಂದೇ ಪದರದಲ್ಲಿ ಹರಡಿದ ಬೀಜಗಳು' },
    icon: '🌾'
  },
  {
    id: 'individual_seed_closeup',
    required: false,
    name: { en: 'Individual Seed Close-Up', kn: 'ಪ್ರತ್ಯೇಕ ಬೀಜದ ಹತ್ತಿರದ ನೋಟ' },
    subtitle: { en: 'Sharp macro focus (+ optional ruler for size)', kn: 'ಸ್ಪಷ್ಟ ಮ್ಯಾಕ್ರೋ ನೋಟ (+ ಅಗತ್ಯವಿದ್ದರೆ ಅಳತೆಪಟ್ಟಿ)' },
    icon: '🔍'
  },
  {
    id: 'opposite_or_damaged_closeup',
    required: false,
    name: { en: 'Opposite / Damaged Seed', kn: 'ಹಿಂಭಾಗ / ಹಾನಿಗೊಳಗಾದ ಬೀಜ' },
    subtitle: { en: 'Cracked coats, insect holes, shrivelled or mouldy seeds', kn: 'ಬಿರುಕು, ಕೀಟ ರಂಧ್ರ, ಸುಕ್ಕು ಅಥವಾ ಬೂಷ್ಟು ನೋಟ' },
    icon: '🔬'
  },
  {
    id: 'seed_packet_or_label',
    required: false,
    name: { en: 'Seed Packet / Label', kn: 'ಬೀಜದ ಪ್ಯಾಕೆಟ್ / ಟ್ಯಾಗ್' },
    subtitle: { en: 'Lot number, dates, variety & certification tag', kn: 'ಲಾಟ್ ಸಂಖ್ಯೆ, ದಿನಾಂಕ, ತಳಿ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರ ಟ್ಯಾಗ್' },
    icon: '🏷️'
  }
];

const SEED_CAPTURE_TIPS = [
  { en: 'Clean plain background', kn: 'ಶುದ್ಧ ಸರಳ ಹಿನ್ನೆಲೆ' },
  { en: 'Good natural light', kn: 'ಉತ್ತಮ ನೈಸರ್ಗಿಕ ಬೆಳಕು' },
  { en: 'Single layer (no overlap)', kn: 'ಒಂದೇ ಪದರ (ಮೇಲೆ ಬೀಳದಂತೆ)' },
  { en: 'Focused close-up + ruler', kn: 'ಹತ್ತಿರದ ಸ್ಪಷ್ಟ ನೋಟ + ಅಳತೆಪಟ್ಟಿ' }
];

const FERTILIZER_CAPTURE_SLOTS = [
  {
    id: 'front_packaging',
    required: true,
    name: { en: 'Front Packaging', kn: 'ಮುಂಭಾಗದ ಪ್ಯಾಕೇಜಿಂಗ್' },
    subtitle: { en: 'Brand, product name & bag/bottle front', kn: 'ಬ್ರ್ಯಾಂಡ್, ಗೊಬ್ಬರದ ಹೆಸರು ಮತ್ತು ಮುಂಭಾಗ' },
    icon: '🛍️'
  },
  {
    id: 'nutrient_composition_grade',
    required: false,
    name: { en: 'Nutrient Composition & Grade', kn: 'ಪೋಷಕಾಂಶ ವಿವರ ಮತ್ತು ಗ್ರೇಡ್' },
    subtitle: { en: 'Printed N-P-K numbers & % table', kn: 'ಮುದ್ರಿತ N-P-K ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಶೇಕಡಾವಾರು' },
    icon: '📊'
  },
  {
    id: 'back_label_instructions',
    required: false,
    name: { en: 'Back Label Instructions', kn: 'ಹಿಂಭಾಗದ ಬಳಕೆ ಮಾರ್ಗದರ್ಶಿ' },
    subtitle: { en: 'Recommended crops & directions', kn: 'ಶಿಫಾರಸು ಬೆಳೆಗಳು ಮತ್ತು ಬಳಸುವ ವಿಧಾನ' },
    icon: '📋'
  },
  {
    id: 'additional_label_closeup',
    required: false,
    name: { en: 'Additional Label Close-Up', kn: 'ಹೆಚ್ಚುವರಿ ಲೇಬಲ್ ನೋಟ' },
    subtitle: { en: 'Weight/volume, FCO mark or warnings', kn: 'ತೂಕ, FCO ವಿವರ ಅಥವಾ ಎಚ್ಚರಿಕೆಗಳು' },
    icon: '🔍'
  }
];

const FERTILIZER_CAPTURE_TIPS = [
  { en: 'Sharp focus on printed grade (e.g. 18-46-0)', kn: 'ಮುದ್ರಿತ ಗ್ರೇಡ್ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣಲಿ' },
  { en: 'Flat lighting (avoid plastic glare)', kn: 'ಪ್ಲಾಸ್ಟಿಕ್ ಹೊಳಪು ತಪ್ಪಿಸಿ' },
  { en: 'Include front & back nutrient labels', kn: 'ಮುಂಭಾಗ ಮತ್ತು ಹಿಂಭಾಗದ ಲೇಬಲ್ ಸೇರಿಸಿ' },
  { en: 'Do not upload unlabelled loose granules', kn: 'ಲೇಬಲ್ ಇಲ್ಲದ ಬರಿ ಹರಳುಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ' }
];

// Problem type category badges and labels
const PROBLEM_TYPE_META = {
  insect_pest: {
    en: 'Insect Pest',
    kn: 'ಕೀಟ ಬಾಧೆ',
    icon: '🐛',
    bg: 'bg-amber-100 text-amber-900 border-amber-300'
  },
  mite: {
    en: 'Mite Pest',
    kn: 'ನುಸಿ ಬಾಧೆ',
    icon: '🕷️',
    bg: 'bg-orange-100 text-orange-900 border-orange-300'
  },
  nematode: {
    en: 'Nematode',
    kn: 'ನೆಮಟೋಡ್ / ಜಂತುಹುಳು',
    icon: '🪱',
    bg: 'bg-yellow-100 text-yellow-900 border-yellow-300'
  },
  fungal_disease: {
    en: 'Fungal Disease',
    kn: 'ಶಿಲೀಂಧ್ರ ರೋಗ',
    icon: '🍄',
    bg: 'bg-indigo-100 text-indigo-900 border-indigo-300'
  },
  bacterial_disease: {
    en: 'Bacterial Disease',
    kn: 'ಬ್ಯಾಕ್ಟೀರಿಯಾ ರೋಗ',
    icon: '🦠',
    bg: 'bg-cyan-100 text-cyan-900 border-cyan-300'
  },
  viral_disease: {
    en: 'Viral Disease',
    kn: 'ವೈರಸ್ ರೋಗ',
    icon: '🧬',
    bg: 'bg-purple-100 text-purple-900 border-purple-300'
  },
  phytoplasma_disease: {
    en: 'Phytoplasma Disease',
    kn: 'ಫೈಟೋಪ್ಲಾಸ್ಮಾ ರೋಗ',
    icon: '🧬',
    bg: 'bg-pink-100 text-pink-900 border-pink-300'
  },
  nutrient_deficiency: {
    en: 'Nutrient Deficiency',
    kn: 'ಪೋಷಕಾಂಶಗಳ ಕೊರತೆ',
    icon: '🧪',
    bg: 'bg-emerald-100 text-emerald-900 border-emerald-300'
  },
  physiological_disorder: {
    en: 'Physiological Disorder',
    kn: 'ಶಾರೀರಿಕ / ಪರಿಸರ ಅಸ್ವಸ್ಥತೆ',
    icon: '☀️',
    bg: 'bg-rose-100 text-rose-900 border-rose-300'
  }
};

// Helper to scale & compress images client-side only when dimensions or size require it
function optimizeImage(dataUrl, fileSizeBytes = 0, maxDimension = 1600, quality = 0.92) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let width = img.width;
      let height = img.height;
      const needsResize = width > maxDimension || height > maxDimension;
      const isSmallJpeg =
        !needsResize &&
        dataUrl.startsWith('data:image/jpeg') &&
        fileSizeBytes > 0 &&
        fileSizeBytes <= 512 * 1024;

      // Preserve original bytes for small JPEGs (e.g. 117 KB WhatsApp photos) to keep fine seed detail
      if (isSmallJpeg) {
        resolve(dataUrl);
        return;
      }

      if (needsResize) {
        if (width > height) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

// Generate realistic synthetic canvas sample images for testing
function createSampleImage(sampleType = 'rice_blast') {
  const canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 450;
  const ctx = canvas.getContext('2d');

  if (sampleType === 'rice_blast') {
    // Rice leaf with spindle-shaped blast lesions
    const grad = ctx.createLinearGradient(0, 0, 600, 450);
    grad.addColorStop(0, '#2e7d32');
    grad.addColorStop(1, '#1b5e20');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 600, 450);

    // Rice leaf blade
    ctx.fillStyle = '#43a047';
    ctx.beginPath();
    ctx.moveTo(50, 225);
    ctx.bezierCurveTo(150, 120, 450, 130, 550, 225);
    ctx.bezierCurveTo(450, 320, 150, 330, 50, 225);
    ctx.fill();

    // Spindle / eye-shaped blast lesions
    const lesions = [
      [220, 210, 45, 18],
      [310, 220, 55, 22],
      [410, 215, 38, 16],
      [150, 230, 32, 14]
    ];
    lesions.forEach(([x, y, w, h]) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      ctx.ellipse(0, 0, w, h, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#8d6e63';
      ctx.fill();
      ctx.strokeStyle = '#3e2723';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Grey center
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 0.55, h * 0.55, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#cfd8dc';
      ctx.fill();
      ctx.restore();
    });

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('Rice Leaf: Spindle-shaped Blast Lesions (ಭತ್ತದ ಬೆಂಕಿ ರೋಗ)', 30, 420);

  } else if (sampleType === 'bengal_gram_pod_borer') {
    // Chickpea pods with circular entry hole
    const grad = ctx.createLinearGradient(0, 0, 600, 450);
    grad.addColorStop(0, '#558b2f');
    grad.addColorStop(1, '#33691e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 600, 450);

    // Pod
    ctx.fillStyle = '#7cb342';
    ctx.beginPath();
    ctx.ellipse(300, 225, 140, 80, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#558b2f';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Borer Entry Hole
    ctx.beginPath();
    ctx.arc(280, 220, 22, 0, Math.PI * 2);
    ctx.fillStyle = '#212121';
    ctx.fill();
    ctx.strokeStyle = '#4e342e';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Caterpiller body entering hole
    ctx.fillStyle = '#8bc34a';
    ctx.beginPath();
    ctx.ellipse(340, 240, 50, 16, 0.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('Bengal Gram: Pod Borer Damage Hole (Helicoverpa armigera)', 30, 420);

  } else if (sampleType === 'tomato_early_blight') {
    // Tomato foliage with concentric rings
    ctx.fillStyle = '#2e7d32';
    ctx.fillRect(0, 0, 600, 450);

    // Leaf
    ctx.fillStyle = '#388e3c';
    ctx.beginPath();
    ctx.ellipse(300, 225, 200, 130, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Concentric target spot
    const rings = [50, 40, 30, 20, 10];
    rings.forEach((r, idx) => {
      ctx.beginPath();
      ctx.arc(280, 210, r, 0, Math.PI * 2);
      ctx.fillStyle = idx % 2 === 0 ? '#4e342e' : '#6d4c41';
      ctx.fill();
    });

    // Yellow halo around spot
    ctx.beginPath();
    ctx.arc(280, 210, 65, 0, Math.PI * 2);
    ctx.strokeStyle = '#fbc02d';
    ctx.lineWidth = 8;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('Tomato Leaf: Alternaria Target-Spot Blight (ಟೊಮೇಟೊ ಆರಂಭಿಕ ಕರಕಲು)', 30, 420);

  } else if (sampleType === 'nitrogen_deficiency') {
    // Chlorosis of older leaves (yellowing from tip inward)
    ctx.fillStyle = '#fbc02d';
    ctx.fillRect(0, 0, 600, 450);

    ctx.fillStyle = '#7cb342';
    ctx.beginPath();
    ctx.moveTo(100, 225);
    ctx.bezierCurveTo(200, 100, 400, 100, 500, 225);
    ctx.bezierCurveTo(400, 350, 200, 350, 100, 225);
    ctx.fill();

    // V-shaped chlorosis
    ctx.fillStyle = '#fff59d';
    ctx.beginPath();
    ctx.moveTo(500, 225);
    ctx.lineTo(250, 180);
    ctx.lineTo(250, 270);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#212121';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('Crop Foliage: V-shaped Chlorosis (Nitrogen Deficiency)', 30, 420);

  } else if (sampleType === 'soil') {
    const grad = ctx.createLinearGradient(0, 0, 600, 450);
    grad.addColorStop(0, '#5d4037');
    grad.addColorStop(1, '#8d6e63');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 600, 450);

    for (let i = 0; i < 400; i++) {
      ctx.fillStyle = ['#3e2723', '#4e342e', '#a1887f', '#d7ccc8', '#c2185b'][i % 5];
      ctx.beginPath();
      ctx.arc(Math.random() * 600, Math.random() * 450, Math.random() * 6 + 1, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('Sample Red Sandy Loam Soil (ಕೆಂಪು ಗೋಡು ಮಣ್ಣು)', 30, 420);

  } else if (sampleType === 'fertilizer') {
    ctx.fillStyle = '#eceff1';
    ctx.fillRect(0, 0, 600, 450);

    ctx.fillStyle = '#1565c0';
    ctx.fillRect(80, 40, 440, 370);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(100, 60, 400, 330);

    ctx.fillStyle = '#0d47a1';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('IFFCO COMPLEX NPK FERTILIZER', 130, 110);

    ctx.fillStyle = '#d32f2f';
    ctx.font = 'bold 44px sans-serif';
    ctx.fillText('19 : 19 : 19', 170, 180);

    ctx.fillStyle = '#37474f';
    ctx.font = '16px sans-serif';
    ctx.fillText('100% Water Soluble Foliar / Drip Grade', 140, 220);
    ctx.fillText('Total Nitrogen: 19% | Available P2O5: 19% | K2O: 19%', 120, 260);
    ctx.fillText('Net Weight: 25 kg | Govt. FCO Approved', 150, 300);

    ctx.fillStyle = '#2e7d32';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('Sample Fertilizer Packaging', 30, 435);

  } else {
    // Seeds
    ctx.fillStyle = '#fff8e1';
    ctx.fillRect(0, 0, 600, 450);

    ctx.fillStyle = '#6a1b9a';
    ctx.fillRect(90, 30, 420, 390);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(110, 50, 380, 350);

    ctx.fillStyle = '#1976d2';
    ctx.fillRect(130, 70, 340, 50);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('CERTIFIED SEED TAG (ಪ್ರಮಾಣಿತ ಬೀಜ)', 150, 102);

    ctx.fillStyle = '#212121';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('HYBRID RAGI (GPU-28)', 160, 170);

    ctx.fillStyle = '#424242';
    ctx.font = '16px sans-serif';
    ctx.fillText('Min. Germination: 80% | Physical Purity: 98%', 130, 220);
    ctx.fillText('Season: Kharif / Late Kharif (ಮುಂಗಾರು)', 130, 260);
    ctx.fillText('Seed Treatment: Treated with Thiram 75% WP', 130, 300);
    ctx.fillText('Karnataka State Seeds Corporation Ltd.', 140, 350);
  }

  return canvas.toDataURL('image/jpeg', 0.9);
}

// Generate sample non-agricultural image (e.g. car) for negative gatekeeper testing
function createSampleNonAgriImage() {
  const canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 450;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#cfd8dc';
  ctx.fillRect(0, 0, 600, 450);

  ctx.fillStyle = '#37474f';
  ctx.fillRect(50, 350, 500, 10);

  ctx.fillStyle = '#d32f2f';
  ctx.beginPath();
  ctx.moveTo(100, 300);
  ctx.lineTo(160, 220);
  ctx.lineTo(360, 220);
  ctx.lineTo(440, 270);
  ctx.lineTo(490, 300);
  ctx.lineTo(490, 330);
  ctx.lineTo(100, 330);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#212121';
  ctx.beginPath();
  ctx.arc(180, 330, 35, 0, Math.PI * 2);
  ctx.arc(410, 330, 35, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('Non-Agricultural Subject: Passenger Vehicle', 60, 120);

  return canvas.toDataURL('image/jpeg', 0.9);
}

export default function SmartScanner() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const { categoryId } = useParams();

  // Core Category State
  const [selectedCategory, setSelectedCategory] = useState(categoryId || 'plant');
  const [activeTab, setActiveTab] = useState('upload'); // 'upload' | 'camera' | 'sample'
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  // Multi-Perspective Diagnostic Capture Slots (Up to 4 slots)
  const [activeSlotId, setActiveSlotId] = useState('leaf_close_up');
  const [slotImages, setSlotImages] = useState({
    leaf_close_up: null,
    leaf_underside: null,
    entire_plant: null,
    stem_or_fruit: null
  });

  // New Crop & Plant Part State for 75 crops
  const [cropsList, setCropsList] = useState([]);
  const [selectedCropId, setSelectedCropId] = useState('');
  const [cropSearchQuery, setCropSearchQuery] = useState('');
  const [isCropDropdownOpen, setIsCropDropdownOpen] = useState(false);
  const [selectedPlantPart, setSelectedPlantPart] = useState('leaf');

  // Seed Scanner Context & Manual Fallback State
  const [seedIntendedUse, setSeedIntendedUse] = useState('not_sure'); // 'stored_grain' | 'pre_sowing_seed' | 'not_sure'
  const [manualSeedObservations, setManualSeedObservations] = useState({
    holes: false,
    powderyDebris: false,
    webbing: false,
    insects: false,
    discoloration: false,
    moldLikeGrowth: false
  });
  const [manualSeedNotes, setManualSeedNotes] = useState('');

  // Camera State
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState(null);
  const [facingMode, setFacingMode] = useState('environment');
  const [capturedFromCamera, setCapturedFromCamera] = useState(false);

  // Analysis & Result State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStepIndex, setAnalysisStepIndex] = useState(0);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const [apiConfig, setApiConfig] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [copied, setCopied] = useState(false);

  // References
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);
  const printableAreaRef = useRef(null);
  const cropSelectContainerRef = useRef(null);

  // Sync category param
  useEffect(() => {
    if (categoryId && CATEGORIES.some((c) => c.id === categoryId)) {
      setSelectedCategory(categoryId);
    }
  }, [categoryId]);

  useEffect(() => {
    setActiveSlotId(
      selectedCategory === 'seed'
        ? 'entire_seed_sample'
        : selectedCategory === 'fertilizer'
        ? 'front_packaging'
        : 'leaf_close_up'
    );
    setErrorMessage(null);
    setAnalysisResult(null);
  }, [selectedCategory]);

  // Fetch Crops & Scanner Config on Mount
  useEffect(() => {
    // 1. Fetch scanner config
    apiFetch('/api/scanner/config')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.success) setApiConfig(data);
      })
      .catch((e) => console.log('Scanner config check:', e.message));

    // 2. Fetch all 75 crops for crop selector
    apiFetch('/api/scanner/crops')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.crops) {
          setCropsList(data.crops);
        } else {
          // Fallback to /api/crops
          apiFetch('/api/crops')
            .then((r) => (r.ok ? r.json() : []))
            .then((cr) => {
              if (Array.isArray(cr)) setCropsList(cr);
            })
            .catch(() => {});
        }
      })
      .catch((e) => console.log('Crops fetch error:', e.message));
  }, []);

  // Close crop dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (cropSelectContainerRef.current && !cropSelectContainerRef.current.contains(event.target)) {
        setIsCropDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Cleanup camera stream and speech on unmount
  useEffect(() => {
    return () => {
      stopCameraStream();
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    };
  }, []);

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const startCamera = async (mode = facingMode) => {
    setCameraError(null);
    stopCameraStream();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError(
        language === 'kn'
          ? 'ಈ ಸಾಧನದಲ್ಲಿ ಅಥವಾ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಲೈವ್ ಕ್ಯಾಮೆರಾ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.'
          : 'Live camera is not supported on this device or browser. Please use Upload Photo.'
      );
      setIsCameraActive(false);
      return;
    }
    try {
      const constraints = {
        video: {
          facingMode: { ideal: mode },
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      };
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setIsCameraActive(true);
    } catch (err) {
      console.error('Camera access error:', err);
      setCameraError(
        language === 'kn'
          ? 'ಕ್ಯಾಮೆರಾ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ ಅಥವಾ ಕ್ಯಾಮೆರಾ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.'
          : 'Camera permission denied or camera unavailable. Please upload a photo instead.'
      );
      setIsCameraActive(false);
    }
  };

  // Multi-Perspective slot helpers
  const setSlotImageData = (slotId, dataUrl, fileName = 'image.jpg') => {
    setSlotImages((prev) => ({
      ...prev,
      [slotId]: dataUrl
    }));
    setImagePreview(dataUrl);
    setImageFile({ name: fileName, size: Math.round(dataUrl.length * 0.75) });
    setErrorMessage(null);
    setAnalysisResult(null);
  };

  const handleSelectSlot = (slotId) => {
    setActiveSlotId(slotId);
    if (slotImages[slotId]) {
      setImagePreview(slotImages[slotId]);
    } else {
      setImagePreview(null);
      setImageFile(null);
    }
  };

  const handleClearSlot = (slotId, e) => {
    e?.stopPropagation();
    setSlotImages((prev) => {
      const updated = { ...prev, [slotId]: null };
      if (activeSlotId === slotId || imagePreview === prev[slotId]) {
        const remaining = Object.entries(updated).find(([_, v]) => Boolean(v));
        setImagePreview(remaining ? remaining[1] : null);
      }
      return updated;
    });
  };

  const handleCapturePhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 1280;
    canvas.height = videoRef.current.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.92);

    setCapturedFromCamera(true);
    setSlotImageData(activeSlotId, dataUrl, `capture_${activeSlotId}_${Date.now()}.jpg`);
    stopCameraStream();
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.match(/^image\/(jpeg|png|webp|jpg)$/i)) {
      setErrorMessage(
        language === 'kn'
          ? 'ಬೆಂಬಲಿಸದ ಫೈಲ್ ಸ್ವರೂಪ. ದಯವಿಟ್ಟು JPG, PNG ಅಥವಾ WEBP ಬಳಸಿ.'
          : 'Unsupported file format. Please upload JPG, PNG, or WEBP.'
      );
      return;
    }

    setErrorMessage(null);
    setAnalysisResult(null);

    const reader = new FileReader();
    reader.onload = async (event) => {
      const rawDataUrl = event.target.result;
      const optimized = await optimizeImage(rawDataUrl, file.size || 0, 1600, 0.92);
      setSlotImageData(activeSlotId, optimized, file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileUpload({ target: { files: [file] } });
    }
  };

  // Sample image selection
  const handleSelectSample = (sampleType) => {
    const dataUrl = createSampleImage(sampleType);
    setSlotImageData(activeSlotId, dataUrl, `${sampleType}_sample.jpg`);

    // Auto-align crop context for known agricultural samples
    if (sampleType === 'rice_blast') setSelectedCropId('rice');
    if (sampleType === 'bengal_gram_pod_borer') setSelectedCropId('bengal_gram');
    if (sampleType === 'tomato_early_blight') setSelectedCropId('tomato');
  };

  const handleSelectNonAgriSample = () => {
    const dataUrl = createSampleNonAgriImage();
    setSlotImageData(activeSlotId, dataUrl, 'negative_test_vehicle.jpg');
  };

  // Execute AI Analysis
  const handleAnalyze = async () => {
    if (isAnalyzing) return;
    const populatedSlots = Object.entries(slotImages)
      .filter(([_, img]) => Boolean(img))
      .map(([slot, img]) => ({
        slot,
        image: img,
        mimeType: 'image/jpeg'
      }));

    const primaryImage = imagePreview || populatedSlots[0]?.image;
    if (!primaryImage) return;

    setIsAnalyzing(true);
    setAnalysisStepIndex(0);
    setErrorMessage(null);
    setAnalysisResult(null);

    const stepTimer = setInterval(() => {
      setAnalysisStepIndex((prev) => (prev < 3 ? prev + 1 : prev));
    }, 850);

    try {
      const response = await apiFetch('/api/scanner/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: selectedCategory === 'seed' ? 'SEED' : selectedCategory || 'plant',
          cropId: selectedCropId || null,
          plantPart: selectedCategory === 'plant' ? (selectedPlantPart || 'leaf') : undefined,
          seedIntendedUse: selectedCategory === 'seed' ? seedIntendedUse : undefined,
          image: primaryImage,
          images: populatedSlots.length > 1 ? populatedSlots : null,
          mimeType: imageFile?.type || 'image/jpeg',
          language: language
        })
      });

      clearInterval(stepTimer);

      if (!response.ok) {
        const errJson = await response.json().catch(() => null);
        const rawMsg = errJson?.message;
        const localizedMsg =
          typeof rawMsg === 'object' && rawMsg !== null
            ? (language === 'kn' ? rawMsg.kn || rawMsg.en : rawMsg.en || rawMsg.kn)
            : typeof rawMsg === 'string'
            ? rawMsg
            : null;
        const hasAgroGuidePayload = Boolean(errJson && (errJson.errorType || localizedMsg));

        if (localizedMsg && hasAgroGuidePayload) {
          throw new Error(localizedMsg);
        }
        if (response.status === 400) {
          throw new Error(
            language === 'kn'
              ? 'ಚಿತ್ರದ ವಿನ್ಯಾಸ ಅಥವಾ ವಿವರಗಳು ಸರಿಯಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟ JPEG/PNG ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.'
              : 'Invalid image or request details. Please upload a valid JPEG/PNG photo.'
          );
        }
        if (response.status === 503 || response.status === 429) {
          throw new Error(
            language === 'kn'
              ? 'AI ದೃಷ್ಟಿ ವಿಶ್ಲೇಷಣಾ ಸೇವೆ ಪ್ರಸ್ತುತ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಕೈಯಾರೆ ಬೀಜ ಪರಿಶೀಲನೆ ಬಳಸಿ.'
              : 'AI Vision service is currently unavailable. Please retry or use Manual Seed Check.'
          );
        }
        if (response.status >= 502) {
          throw new Error(
            language === 'kn'
              ? 'ಬ್ಯಾಕೆಂಡ್ ಸರ್ವರ್ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಸರ್ವರ್ ಚಾಲನೆಯಲ್ಲಿದೆಯೇ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಕೈಯಾರೆ ಬೀಜ ಪರಿಶೀಲನೆ ಬಳಸಿ.'
              : 'Could not reach the backend server. Please verify the server is running or use Manual Seed Check.'
          );
        }
        throw new Error(
          language === 'kn'
            ? `ಸರ್ವರ್ ದೋಷ (HTTP ${response.status}). ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.`
            : `Server error (HTTP ${response.status}). Please try again.`
        );
      }

      const json = await response.json();
      setAnalysisResult(json);

      // If category mismatch detected, sync category UI
      if (json.category && ['PLANT', 'SOIL', 'FERTILIZER_PRODUCT', 'SEED'].includes(json.category)) {
        const mappedId = json.category === 'FERTILIZER_PRODUCT' ? 'fertilizer' : json.category.toLowerCase();
        setSelectedCategory(mappedId);
      }
    } catch (err) {
      console.error('Scan error:', err);
      const isNetworkErr =
        err instanceof TypeError || /failed to fetch|networkerror|network request failed/i.test(err?.message || '');
      setErrorMessage(
        isNetworkErr
          ? (language === 'kn'
              ? 'ಬ್ಯಾಕೆಂಡ್ ಸರ್ವರ್ ಸಂಪರ್ಕ ಕಡಿತಗೊಂಡಿದೆ. ದಯವಿಟ್ಟು ಸರ್ವರ್ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಕೈಯಾರೆ ಬೀಜ ಪರಿಶೀಲನೆ ಬಳಸಿ.'
              : 'Cannot connect to the backend server. Please check connectivity or use Manual Seed Check.')
          : (language === 'kn'
              ? `ವಿಶ್ಲೇಷಣೆ ವಿಫಲವಾಗಿದೆ: ${err.message}`
              : `Analysis failed: ${err.message}`)
      );
    } finally {
      clearInterval(stepTimer);
      setIsAnalyzing(false);
    }
  };

  // Manual Seed Check (fallback when camera/service unavailable)
  const handleManualSeedAnalyze = async () => {
    if (isAnalyzing) return;
    setIsAnalyzing(true);
    setErrorMessage(null);
    setAnalysisResult(null);
    try {
      const response = await apiFetch('/api/scanner/seed-manual', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          seedCropId: selectedCropId || 'not_sure',
          seedIntendedUse: seedIntendedUse || 'not_sure',
          observations: manualSeedObservations,
          notes: manualSeedNotes,
          language
        })
      });
      if (!response.ok) {
        const errJson = await response.json().catch(() => null);
        throw new Error(errJson?.message || 'Manual seed check failed');
      }
      const json = await response.json();
      setAnalysisResult(json);
    } catch (err) {
      setErrorMessage(
        language === 'kn'
          ? `ಕೈಯಾರೆ ಬೀಜ ಪರಿಶೀಲನೆ ವಿಫಲವಾಗಿದೆ: ${err.message}`
          : `Manual seed check failed: ${err.message}`
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Reset
  const handleResetImage = () => {
    setImagePreview(null);
    setImageFile(null);
    setSlotImages({
      leaf_close_up: null,
      leaf_underside: null,
      entire_plant: null,
      stem_or_fruit: null,
      entire_seed_sample: null,
      individual_seed_closeup: null,
      opposite_or_damaged_closeup: null,
      seed_packet_or_label: null,
      front_packaging: null,
      nutrient_composition_grade: null,
      back_label_instructions: null,
      additional_label_closeup: null
    });
    setAnalysisResult(null);
    setErrorMessage(null);
    stopCameraStream();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  // Speech read-aloud
  const toggleSpeech = () => {
    if (!('speechSynthesis' in window) || !analysisResult) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const name = language === 'kn'
      ? analysisResult.fertilizerAnalysis?.identifiedName?.kn || analysisResult.seedAnalysis?.identifiedName?.kn || analysisResult.diagnosis?.problemName?.kn || analysisResult.identifiedName?.kn || 'ಕೃಷಿ ತಪಾಸಣೆ'
      : analysisResult.fertilizerAnalysis?.identifiedName?.en || analysisResult.seedAnalysis?.identifiedName?.en || analysisResult.diagnosis?.problemName?.en || analysisResult.identifiedName?.en || 'Crop Diagnosis';

    let summaryText = `${name}. `;
    if (analysisResult.fertilizerAnalysis?.whatIsItUsedFor?.summary) {
      summaryText += `${language === 'kn' ? analysisResult.fertilizerAnalysis.whatIsItUsedFor.summary.kn : analysisResult.fertilizerAnalysis.whatIsItUsedFor.summary.en}. `;
    } else if (analysisResult.diagnosis?.diagnosticEvidence) {
      summaryText += `${language === 'kn' ? analysisResult.diagnosis.diagnosticEvidence.kn : analysisResult.diagnosis.diagnosticEvidence.en}. `;
    }
    if (analysisResult.chemicalControls && analysisResult.chemicalControls.length > 0) {
      const chem = analysisResult.chemicalControls[0];
      summaryText += `CIBRC chemical control: ${chem.activeIngredient} at ${chem.dosage} ${chem.unit}. `;
    }

    const utterance = new SpeechSynthesisUtterance(summaryText);
    utterance.lang = language === 'kn' ? 'kn-IN' : 'en-IN';
    utterance.rate = 0.92;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  // Copy summary
  const handleCopySummary = () => {
    if (!analysisResult) return;
    const diagName = language === 'kn'
      ? analysisResult.fertilizerAnalysis?.identifiedName?.kn || analysisResult.seedAnalysis?.identifiedName?.kn || analysisResult.diagnosis?.problemName?.kn || analysisResult.identifiedName?.kn
      : analysisResult.fertilizerAnalysis?.identifiedName?.en || analysisResult.seedAnalysis?.identifiedName?.en || analysisResult.diagnosis?.problemName?.en || analysisResult.identifiedName?.en;
    const sciName = analysisResult.diagnosis?.scientificName || '';
    const conf = Math.round((analysisResult.confidence || 0.85) * 100);
    const summary = `AgroGuide 2.5 Crop Diagnostic Report:\nDiagnosis: ${diagName} (${sciName})\nCategory: ${analysisResult.diagnosis?.problemType || analysisResult.category}\nConfidence: ${conf}%\nDatabase Verified: ${analysisResult.databaseVerification?.verified ? 'YES' : 'NO'}\nProvider: ${analysisResult.provider}`;
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Ask question in AI Farmer Assistant
  const handleAskInAssistant = (questionText) => {
    const diag = analysisResult?.diagnosis?.problemName?.en || analysisResult?.identifiedName?.en || '';
    const query = questionText || `How should I manage ${diag} safely?`;
    navigate(`/assistant?q=${encodeURIComponent(query)}`);
  };

  const handlePrint = () => {
    window.print();
  };

  // Filtered crops for searchable dropdown
  const filteredCrops = useMemo(() => {
    if (!cropSearchQuery.trim()) return cropsList;
    const q = cropSearchQuery.toLowerCase().trim();
    return cropsList.filter((c) => {
      const enName = (c.name?.en || '').toLowerCase();
      const knName = (c.name?.kn || '').toLowerCase();
      const id = (c.id || '').toLowerCase();
      return enName.includes(q) || knName.includes(q) || id.includes(q);
    });
  }, [cropsList, cropSearchQuery]);

  const selectedCropObj = useMemo(() => {
    return cropsList.find((c) => c.id === selectedCropId) || null;
  }, [cropsList, selectedCropId]);

  const currentCategoryData = CATEGORIES.find((c) => c.id === selectedCategory) || CATEGORIES[0];

  const analysisSteps = [
    language === 'kn' ? 'ಚಿತ್ರವನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...' : 'Validating image quality and foliage...',
    language === 'kn' ? 'AI ರೋಗ ಮತ್ತು ಕೀಟ ಮಾದರಿಗಳ ವಿಶ್ಲೇಷಣೆ...' : 'Running multimodal vision pest & disease models...',
    language === 'kn' ? 'CIBRC ಮತ್ತು ICAR ಡೇಟಾಬೇಸ್ ಜಾಲಾಡಲಾಗುತ್ತಿದೆ...' : 'Cross-referencing verified CIBRC & ICAR records...',
    language === 'kn' ? 'ರೈತಸ್ನೇಹಿ ಸಲಹಾ ವರದಿ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...' : 'Formulating safe IPM and label-verified advisory...'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-emerald-50/20 to-gray-50 py-6 sm:py-10 px-3 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8">

        {/* HERO TITLE BANNER */}
        <div className="bg-gradient-to-r from-emerald-800 via-green-800 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-emerald-700/50">
          <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 text-xs font-bold border border-emerald-400/30">
                <SparklesIcon className="w-3.5 h-3.5" />
                <span>{t('scanner.badge') || 'AI Powered Vision'}</span>
                <span>•</span>
                <span>AgroGuide 2.5</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                {language === 'kn' ? 'ಸ್ಮಾರ್ಟ್ ಕೃಷಿ & ಬೆಳೆ ರೋಗ ಸ್ಕ್ಯಾನರ್' : 'Crop Pest & Disease Smart Scanner'}
              </h1>
              <p className="text-sm sm:text-base text-emerald-100 max-w-2xl font-medium">
                {language === 'kn'
                  ? 'ನಿಮ್ಮ ಬೆಳೆಗಳ ಎಲೆ, ಕಾಂಡ, ಹಣ್ಣು ಅಥವಾ ಕೀಟವನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಅಧಿಕೃತ CIBRC & ICAR ದತ್ತಸಂಚಯದೊಂದಿಗೆ ರೋಗ/ಕೀಟ ಬಾಧೆಗಳನ್ನು ನಿಖರವಾಗಿ ಪತ್ತೆಹಚ್ಚಿ.'
                  : 'Scan leaves, stems, fruits, or insects across all 75 crops. Cross-checked with verified CIBRC pesticide labels and ICAR IPM advisories.'}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/crops')}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold backdrop-blur-sm transition-all"
              >
                {t('nav.crops') || 'View 75 Crops'}
              </button>
              <button
                onClick={() => navigate('/pesticides')}
                className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-lg transition-all"
              >
                {t('nav.pesticideAdvisory') || 'Pesticide Advisory'}
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* CATEGORY SELECTOR CARDS */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  handleResetImage();
                }}
                className={`p-4 rounded-2xl border-2 text-left transition-all duration-200 flex flex-col justify-between ${
                  isSelected
                    ? `${cat.border} ${cat.accentBg} shadow-md scale-[1.02] ring-2 ring-emerald-500/20`
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50/80 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <span className="text-2xl sm:text-3xl">{cat.icon}</span>
                  <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                    isSelected ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {cat.badge}
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-gray-900 leading-snug">
                    {language === 'kn' ? cat.kn.name : cat.en.name}
                  </h3>
                  <p className="text-[11px] text-gray-500 line-clamp-1 mt-0.5">
                    {language === 'kn' ? cat.kn.subtitle : cat.en.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* ========================================================================= */}
        {/* CROP & PLANT PART SELECTION (PRIMARY FOCUS FOR PLANT SCANNER) */}
        {/* ========================================================================= */}
        {selectedCategory === 'plant' && (
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-100 shadow-sm space-y-5 animate-fade-in">
            {/* 1. Crop Selection Row */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs sm:text-sm font-bold text-gray-800 flex items-center gap-1.5">
                  <span className="text-emerald-600 font-extrabold">1.</span>
                  <span>{language === 'kn' ? 'ಬೆಳೆ ಆಯ್ಕೆಮಾಡಿ (೭೫ ಬೆಳೆಗಳು)' : 'Select Target Crop (75 Supported Crops)'}</span>
                </label>
                <span className="text-[11px] text-gray-500 font-medium">
                  {selectedCropObj
                    ? `${language === 'kn' ? selectedCropObj.name?.kn : selectedCropObj.name?.en} (${selectedCropObj.scientificName || selectedCropObj.id})`
                    : (language === 'kn' ? 'ಸ್ವಯಂ ಪತ್ತೆ / ಎಲ್ಲಾ ಬೆಳೆಗಳು' : 'Auto-Detect / All Crops')}
                </span>
              </div>

              {/* Quick Crop Chips + Dropdown Combo */}
              <div className="space-y-3" ref={cropSelectContainerRef}>
                <div className="flex flex-wrap items-center gap-2">
                  {/* Auto-detect pill */}
                  <button
                    onClick={() => {
                      setSelectedCropId('');
                      setIsCropDropdownOpen(false);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                      selectedCropId === ''
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <span>🔍</span>
                    <span>{language === 'kn' ? 'ಸ್ವಯಂ ಪತ್ತೆ (ಎಲ್ಲಾ ಬೆಳೆಗಳು)' : 'Auto-Detect (All Crops)'}</span>
                  </button>

                  {/* Popular Karnataka crops chips */}
                  {[
                    { id: 'rice', name: { en: 'Rice', kn: 'ಭತ್ತ' }, emoji: '🌾' },
                    { id: 'bengal_gram', name: { en: 'Bengal Gram', kn: 'ಕಡಲೆ' }, emoji: '🫘' },
                    { id: 'tomato', name: { en: 'Tomato', kn: 'ಟೊಮೇಟೊ' }, emoji: '🍅' },
                    { id: 'maize', name: { en: 'Maize', kn: 'ಮೆಕ್ಕೆಜೋಳ' }, emoji: '🌽' },
                    { id: 'chilli', name: { en: 'Chilli', kn: 'ಮೆಣಸಿನಕಾಯಿ' }, emoji: '🌶️' },
                    { id: 'cotton', name: { en: 'Cotton', kn: 'ಹತ್ತಿ' }, emoji: '☁️' }
                  ].map((pop) => (
                    <button
                      key={pop.id}
                      onClick={() => {
                        setSelectedCropId(pop.id);
                        setIsCropDropdownOpen(false);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                        selectedCropId === pop.id
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200'
                      }`}
                    >
                      <span>{pop.emoji}</span>
                      <span>{language === 'kn' ? pop.name.kn : pop.name.en}</span>
                    </button>
                  ))}

                  {/* Search / Browse All 75 Dropdown Trigger */}
                  <div className="relative flex-1 min-w-[200px]">
                    <div
                      onClick={() => setIsCropDropdownOpen(!isCropDropdownOpen)}
                      className="w-full flex items-center justify-between px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-xl text-xs cursor-pointer hover:border-emerald-500 transition-colors"
                    >
                      <span className="text-gray-700 font-medium truncate">
                        {selectedCropObj
                          ? `${selectedCropObj.emoji || '🌱'} ${language === 'kn' ? selectedCropObj.name?.kn : selectedCropObj.name?.en}`
                          : (language === 'kn' ? '...ಇತರ ೭೫ ಬೆಳೆಗಳನ್ನು ಹುಡುಕಿ' : '...Search all 75 crops')}
                      </span>
                      <MagnifyingGlassIcon className="w-3.5 h-3.5 text-gray-500 ml-1 flex-shrink-0" />
                    </div>

                    {/* Searchable Dropdown Menu */}
                    {isCropDropdownOpen && (
                      <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-2xl shadow-2xl p-2 z-50 max-h-64 overflow-y-auto space-y-1">
                        <div className="p-1">
                          <input
                            type="text"
                            placeholder={language === 'kn' ? 'ಬೆಳೆ ಹೆಸರು ಹುಡುಕಿ...' : 'Search crop name...'}
                            value={cropSearchQuery}
                            onChange={(e) => setCropSearchQuery(e.target.value)}
                            className="w-full px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-500"
                            autoFocus
                          />
                        </div>
                        <div className="divide-y divide-gray-100">
                          <div
                            onClick={() => {
                              setSelectedCropId('');
                              setIsCropDropdownOpen(false);
                            }}
                            className="p-2 hover:bg-emerald-50 rounded-lg cursor-pointer text-xs font-semibold text-emerald-800 flex items-center gap-2"
                          >
                            <span>🔍</span>
                            <span>{language === 'kn' ? 'ಸ್ವಯಂ ಪತ್ತೆ / ಯಾವುದೇ ಬೆಳೆ' : 'Auto-Detect / Any Crop'}</span>
                          </div>
                          {filteredCrops.map((c) => (
                            <div
                              key={c.id}
                              onClick={() => {
                                setSelectedCropId(c.id);
                                setIsCropDropdownOpen(false);
                              }}
                              className={`p-2 hover:bg-emerald-50 rounded-lg cursor-pointer text-xs flex items-center justify-between ${
                                selectedCropId === c.id ? 'bg-emerald-50 font-bold text-emerald-900' : 'text-gray-700'
                              }`}
                            >
                              <span className="flex items-center gap-2">
                                <span>{c.emoji || '🌱'}</span>
                                <span>{language === 'kn' ? c.name?.kn : c.name?.en}</span>
                                {c.scientificName && (
                                  <span className="text-[10px] text-gray-400 italic">({c.scientificName})</span>
                                )}
                              </span>
                              <span className="text-[10px] text-gray-400 uppercase">{c.category}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Target Plant Part Selection */}
            <div className="space-y-2 pt-2 border-t border-gray-100">
              <label className="text-xs sm:text-sm font-bold text-gray-800 flex items-center gap-1.5">
                <span className="text-emerald-600 font-extrabold">2.</span>
                <span>{language === 'kn' ? 'ಬಾಧಿತ ಸಸ್ಯದ ಭಾಗ / ಕೀಟ' : 'Select Affected Plant Part / Specimen'}</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                {PLANT_PARTS.map((part) => {
                  const isPartActive = selectedPlantPart === part.id;
                  return (
                    <button
                      key={part.id}
                      onClick={() => setSelectedPlantPart(part.id)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                        isPartActive
                          ? 'bg-emerald-700 text-white shadow-md scale-105'
                          : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200'
                      }`}
                    >
                      <span>{part.icon}</span>
                      <span>{language === 'kn' ? part.name.kn : part.name.en}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* IMAGE INPUT WORKSPACE (UPLOAD / CAMERA / SAMPLES) */}
        {/* ========================================================================= */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-6">

          {/* MULTI-PERSPECTIVE CAPTURE TRAY (1 TO 4 PERSPECTIVES FOR PLANT, SEED OR FERTILIZER) */}
          {(selectedCategory === 'plant' || selectedCategory === 'seed' || selectedCategory === 'fertilizer') && (
            <div className="bg-gradient-to-r from-emerald-50/90 via-teal-50/80 to-green-50/90 border border-emerald-200 rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{selectedCategory === 'seed' ? '🌾' : selectedCategory === 'fertilizer' ? '🧪' : '📸'}</span>
                    <h3 className="font-extrabold text-xs sm:text-sm text-emerald-950">
                      {selectedCategory === 'seed'
                        ? (language === 'kn' ? 'ಬಹು-ಕೋನ ಬೀಜ ಪರೀಕ್ಷಾ ಸಂಗ್ರಹ (೧ ರಿಂದ ೪ ಕೋನಗಳು)' : 'Multi-Perspective Seed Capture (1 to 4 Views)')
                        : selectedCategory === 'fertilizer'
                        ? (language === 'kn' ? 'ಬಹು-ಕೋನ ಗೊಬ್ಬರ ಪ್ಯಾಕೇಜಿಂಗ್ ಸಂಗ್ರಹ (೧ ರಿಂದ ೪ ಕೋನಗಳು)' : 'Multi-Perspective Fertilizer Label Capture (1 to 4 Views)')
                        : (language === 'kn' ? 'ಬಹು-ಕೋನ ಛಾಯಾಚಿತ್ರ ಸಂಗ್ರಹ (೧ ರಿಂದ ೪ ಕೋನಗಳು)' : 'Multi-Perspective Diagnostic Capture (1 to 4 Angles)')}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-200 text-emerald-900">
                      {(selectedCategory === 'seed' ? SEED_CAPTURE_SLOTS : selectedCategory === 'fertilizer' ? FERTILIZER_CAPTURE_SLOTS : MULTI_PERSPECTIVE_SLOTS).filter((s) => Boolean(slotImages[s.id])).length} / 4 {language === 'kn' ? 'ಸಿದ್ಧವಿದೆ' : 'Captured'}
                    </span>
                  </div>
                  <p className="text-[11px] text-emerald-800 font-medium mt-0.5">
                    {selectedCategory === 'seed'
                      ? (language === 'kn'
                        ? 'ಬೀಜ ಗುರುತಿಸುವಿಕೆ ಮತ್ತು ಗುಣಮಟ್ಟ ತಪಾಸಣೆಗೆ: ಸರಳ ಹಿನ್ನೆಲೆ, ನೈಸರ್ಗಿಕ ಬೆಳಕು, ಒಂದೇ ಪದರ (ಒಂದರ ಮೇಲೊಂದು ಬೀಳದಂತೆ) ಹಾಗೂ ಪ್ಯಾಕೆಟ್ ಲೇಬಲ್ ಫೋಟೋ ಸೇರಿಸಿ.'
                        : 'Spread seeds in a single non-overlapping layer on a plain background in natural light; add close-ups and packet/certification tag for best screening.')
                      : selectedCategory === 'fertilizer'
                      ? (language === 'kn'
                        ? 'ಮುಂಭಾಗದ ಪ್ಯಾಕೇಜಿಂಗ್, N-P-K ಗ್ರೇಡ್ ಮತ್ತು ಹಿಂಭಾಗದ ಬೆಳೆ ಮಾರ್ಗದರ್ಶಿ ಫೋಟೋಗಳನ್ನು ಸೇರಿಸುವುದರಿಂದ ನಿಖರ ಗೊಬ್ಬರ ಗುರುತಿಸುವಿಕೆ ಸಾಧ್ಯವಾಗುತ್ತದೆ.'
                        : 'Add front bag/bottle, printed N-P-K grade table, and back label instructions for accurate nutrient extraction and crop suitability.')
                      : (language === 'kn'
                        ? 'ಎಲೆಯ ಹಿಂಭಾಗ, ಸಸ್ಯದ ಕ್ಯಾನೋಪಿ ಅಥವಾ ಕಾಂಡದ ಫೋಟೋ ಸೇರಿಸುವುದರಿಂದ ನುಸಿ, ವೈರಸ್ ಮತ್ತು ಸೊರಗು ರೋಗಗಳ ಪತ್ತೆ ನಿಖರತೆ ಹೆಚ್ಚುತ್ತದೆ.'
                        : 'Add leaf underside or whole canopy photos to corroborate physical symptoms and rule out false diagnoses.')}
                  </p>
                  {(selectedCategory === 'seed' || selectedCategory === 'fertilizer') && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {(selectedCategory === 'seed' ? SEED_CAPTURE_TIPS : FERTILIZER_CAPTURE_TIPS).map((tip, i) => (
                        <span key={i} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/80 border border-emerald-200 text-emerald-900">
                          ✓ {language === 'kn' ? tip.kn : tip.en}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* 4 Perspective Slot Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
                {(selectedCategory === 'seed' ? SEED_CAPTURE_SLOTS : selectedCategory === 'fertilizer' ? FERTILIZER_CAPTURE_SLOTS : MULTI_PERSPECTIVE_SLOTS).map((slot) => {
                  const isCurrentActive = activeSlotId === slot.id;
                  const hasImage = Boolean(slotImages[slot.id]);
                  return (
                    <div
                      key={slot.id}
                      onClick={() => handleSelectSlot(slot.id)}
                      className={`p-3 rounded-xl border text-left cursor-pointer transition-all flex flex-col justify-between relative ${
                        isCurrentActive
                          ? 'border-emerald-600 bg-white ring-2 ring-emerald-500/20 shadow-md scale-[1.02]'
                          : hasImage
                          ? 'border-emerald-300 bg-emerald-50/60 hover:bg-emerald-50'
                          : 'border-dashed border-gray-300 bg-white/70 hover:border-gray-400'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xl">{slot.icon}</span>
                        {hasImage ? (
                          <div className="flex items-center gap-1">
                            <span className="text-[9px] bg-emerald-600 text-white font-bold px-1.5 py-0.5 rounded">✓ Ready</span>
                            <button
                              onClick={(e) => handleClearSlot(slot.id, e)}
                              className="p-0.5 hover:bg-red-100 text-red-600 rounded-full"
                              title="Clear photo"
                            >
                              <XMarkIcon className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded ${
                            slot.required ? 'bg-amber-100 text-amber-800 font-bold' : 'bg-gray-100 text-gray-500'
                          }`}>
                            {slot.required ? (language === 'kn' ? 'ಮುಖ್ಯ' : 'Primary') : (language === 'kn' ? 'ಐಚ್ಛಿಕ' : 'Optional')}
                          </span>
                        )}
                      </div>
                      <div className="mt-2">
                        <h4 className="font-bold text-xs text-gray-900 leading-tight">
                          {language === 'kn' ? slot.name.kn : slot.name.en}
                        </h4>
                        <p className="text-[10px] text-gray-500 mt-0.5 line-clamp-2">
                          {language === 'kn' ? slot.subtitle.kn : slot.subtitle.en}
                        </p>
                      </div>
                      {isCurrentActive && (
                        <div className="mt-2 text-[10px] font-bold text-emerald-700 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping" />
                          <span>{language === 'kn' ? 'ಆಯ್ಕೆಯಾದ ಕೋನ' : 'Active Target'}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SEED TYPE & INTENDED USE CONFIRMATION (FOR SEED SCANNER) */}
          {selectedCategory === 'seed' && (
            <div className="bg-purple-50/80 border border-purple-200 rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-extrabold text-purple-950">
                    {t('seedScanner.confirmContextTitle')}
                  </h3>
                  <p className="text-xs text-purple-800 mt-0.5">
                    {t('seedScanner.confirmContextDesc')}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Seed Type */}
                <div>
                  <label className="block text-xs font-bold text-purple-900 mb-1">
                    {t('seedScanner.seedTypeLabel')}
                  </label>
                  <select
                    value={selectedCropId || 'not_sure'}
                    onChange={(e) => setSelectedCropId(e.target.value === 'not_sure' ? '' : e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-purple-300 bg-white text-sm font-medium text-gray-800 focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="not_sure">{t('seedScanner.notSureOption')}</option>
                    {cropsList.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.emoji || '🌾'} {language === 'kn' ? c.name?.kn || c.name?.en : c.name?.en}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Intended Use */}
                <div>
                  <label className="block text-xs font-bold text-purple-900 mb-1">
                    {t('seedScanner.intendedUseLabel')}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'pre_sowing_seed', label: t('seedScanner.useSowing') },
                      { id: 'stored_grain', label: t('seedScanner.useStored') },
                      { id: 'not_sure', label: t('seedScanner.notSureOption') }
                    ].map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => setSeedIntendedUse(u.id)}
                        className={`px-2.5 py-2 rounded-xl border text-xs font-bold transition-all ${
                          seedIntendedUse === u.id
                            ? 'bg-purple-700 text-white border-purple-700 shadow-sm'
                            : 'bg-white text-purple-900 border-purple-200 hover:bg-purple-100/60'
                        }`}
                      >
                        {u.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TABS HEADER */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 pb-4">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setActiveTab('upload');
                  stopCameraStream();
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'upload'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <PhotoIcon className="w-4 h-4" />
                <span>{t('scanner.uploadTab')}</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('camera');
                  setCameraError(null);
                  setCapturedFromCamera(false);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'camera'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <CameraIcon className="w-4 h-4" />
                <span>{t('scanner.cameraTab')}</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('sample');
                  stopCameraStream();
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab === 'sample'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <BeakerIcon className="w-4 h-4" />
                <span>{t('scanner.sampleTab')}</span>
              </button>

              {selectedCategory === 'seed' && (
                <button
                  onClick={() => {
                    setActiveTab('manual');
                    stopCameraStream();
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    activeTab === 'manual'
                      ? 'bg-purple-700 text-white shadow-sm'
                      : 'bg-purple-50 text-purple-800 border border-purple-200 hover:bg-purple-100'
                  }`}
                >
                  <ClipboardDocumentCheckIcon className="w-4 h-4" />
                  <span>{t('seedScanner.manualTab')}</span>
                </button>
              )}
            </div>

            {imagePreview && (
              <button
                onClick={handleResetImage}
                className="text-xs text-red-600 hover:text-red-800 font-semibold flex items-center gap-1"
              >
                <XMarkIcon className="w-4 h-4" />
                <span>{t('scanner.removeImage')}</span>
              </button>
            )}
          </div>

          {/* TAB 1: UPLOAD WORKSPACE */}
          {activeTab === 'upload' && !imagePreview && (
            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-emerald-300 hover:border-emerald-500 rounded-3xl p-8 sm:p-12 text-center cursor-pointer bg-emerald-50/20 hover:bg-emerald-50/50 transition-all space-y-4"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handleFileUpload}
              />
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-inner">
                <PhotoIcon className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <p className="text-base sm:text-lg font-bold text-gray-800">
                  {t('scanner.dragDropText')}
                </p>
                <p className="text-xs text-gray-500 font-medium">
                  {t('scanner.formatsAllowed')}
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: LIVE CAMERA WORKSPACE */}
          {activeTab === 'camera' && !imagePreview && (
            <div className="relative rounded-3xl overflow-hidden bg-slate-900 aspect-video sm:aspect-[4/3] max-w-lg mx-auto flex items-center justify-center shadow-lg">
              {cameraError ? (
                <div className="p-6 text-center text-white space-y-3">
                  <ExclamationTriangleIcon className="w-10 h-10 text-amber-400 mx-auto" />
                  <p className="text-sm font-semibold">{cameraError}</p>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => startCamera()}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 rounded-xl text-xs font-bold"
                    >
                      {t('common.retry') || 'Retry'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        stopCameraStream();
                        setActiveTab('upload');
                      }}
                      className="px-4 py-2 bg-white text-slate-900 hover:bg-gray-100 rounded-xl text-xs font-bold"
                    >
                      {language === 'kn' ? 'ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ' : 'Upload Photo'}
                    </button>
                  </div>
                </div>
              ) : !isCameraActive ? (
                <div className="p-6 text-center text-white space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-600/20 border border-emerald-400/40 flex items-center justify-center mx-auto">
                    <CameraIcon className="w-8 h-8 text-emerald-300" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm sm:text-base font-bold">
                      {language === 'kn' ? 'ಲೈವ್ ಕ್ಯಾಮೆರಾ ಬಳಸಲು ಅನುಮತಿ ನೀಡಿ' : 'Tap to Start Rear Camera'}
                    </p>
                    <p className="text-xs text-slate-300">
                      {language === 'kn'
                        ? 'ಫೋಟೋ ತೆಗೆಯಲು ನಿಮ್ಮ ಸಾಧನದ ಕ್ಯಾಮೆರಾ ಪ್ರವೇಶವನ್ನು ಕೇಳಲಾಗುತ್ತದೆ.'
                        : 'Camera permission is requested only after you tap the button below.'}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => startCamera('environment')}
                      className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs sm:text-sm font-bold shadow"
                    >
                      {language === 'kn' ? 'ಕ್ಯಾಮೆರಾ ಪ್ರಾರಂಭಿಸಿ' : 'Start Camera'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('upload')}
                      className="px-4 py-2.5 bg-white/15 hover:bg-white/25 text-white rounded-xl text-xs font-semibold"
                    >
                      {language === 'kn' ? 'ಬದಲಿಗೆ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ' : 'Use Upload Photo'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full relative">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  {/* Viewfinder crosshairs */}
                  <div className="absolute inset-8 sm:inset-12 border-2 border-white/50 rounded-2xl pointer-events-none" />

                  {/* Camera Action Buttons */}
                  <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        const nextMode = facingMode === 'environment' ? 'user' : 'environment';
                        setFacingMode(nextMode);
                        startCamera(nextMode);
                      }}
                      className="p-3 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white transition-all"
                      title={language === 'kn' ? 'ಕ್ಯಾಮೆರಾ ಬದಲಿಸಿ (ಮುಂಭಾಗ / ಹಿಂಭಾಗ)' : 'Switch Camera (Front / Rear)'}
                    >
                      <ArrowPathIcon className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleCapturePhoto}
                      className="px-5 py-3 rounded-full bg-white text-emerald-700 hover:scale-105 shadow-2xl transition-all flex items-center gap-2 font-bold text-xs sm:text-sm"
                      title={t('scanner.takePhoto')}
                    >
                      <CameraIcon className="w-6 h-6" />
                      <span>{language === 'kn' ? 'ಸೆರೆಹಿಡಿಯಿರಿ' : 'Capture'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={stopCameraStream}
                      className="p-3 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white transition-all"
                      title={t('scanner.stopCamera')}
                    >
                      <XMarkIcon className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: REALISTIC SAMPLES WORKSPACE */}
          {activeTab === 'sample' && !imagePreview && (
            <div className="space-y-4">
              <p className="text-xs sm:text-sm text-gray-600">
                {t('scanner.sampleImagesNote') || 'Select a real-world agricultural test specimen to test the identification engine:'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <button
                  onClick={() => handleSelectSample('rice_blast')}
                  className="p-4 rounded-2xl border-2 border-emerald-200 bg-emerald-50/50 hover:bg-emerald-100 text-left transition-all"
                >
                  <div className="text-2xl mb-1">🌾</div>
                  <div className="font-bold text-xs sm:text-sm text-gray-900">Rice Blast Lesions</div>
                  <div className="text-[11px] text-gray-500">Magnaporthe oryzae (Fungal)</div>
                </button>

                <button
                  onClick={() => handleSelectSample('bengal_gram_pod_borer')}
                  className="p-4 rounded-2xl border-2 border-amber-200 bg-amber-50/50 hover:bg-amber-100 text-left transition-all"
                >
                  <div className="text-2xl mb-1">🫘</div>
                  <div className="font-bold text-xs sm:text-sm text-gray-900">Gram Pod Borer Hole</div>
                  <div className="text-[11px] text-gray-500">Helicoverpa armigera (Insect)</div>
                </button>

                <button
                  onClick={() => handleSelectSample('tomato_early_blight')}
                  className="p-4 rounded-2xl border-2 border-rose-200 bg-rose-50/50 hover:bg-rose-100 text-left transition-all"
                >
                  <div className="text-2xl mb-1">🍅</div>
                  <div className="font-bold text-xs sm:text-sm text-gray-900">Tomato Early Blight</div>
                  <div className="text-[11px] text-gray-500">Alternaria solani (Concentric)</div>
                </button>

                <button
                  onClick={() => handleSelectSample('nitrogen_deficiency')}
                  className="p-4 rounded-2xl border-2 border-yellow-200 bg-yellow-50/50 hover:bg-yellow-100 text-left transition-all"
                >
                  <div className="text-2xl mb-1">🧪</div>
                  <div className="font-bold text-xs sm:text-sm text-gray-900">Nitrogen Deficiency</div>
                  <div className="text-[11px] text-gray-500">V-shaped foliar chlorosis</div>
                </button>
              </div>

              {/* Other input samples */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <button
                  onClick={() => handleSelectSample('soil')}
                  className="p-3 rounded-xl border border-amber-200 bg-amber-50 text-left text-xs font-semibold text-amber-900"
                >
                  🟤 Red Sandy Loam Soil Sample
                </button>
                <button
                  onClick={() => handleSelectSample('fertilizer')}
                  className="p-3 rounded-xl border border-blue-200 bg-blue-50 text-left text-xs font-semibold text-blue-900"
                >
                  🧪 NPK 19:19:19 Fertilizer Bag
                </button>
                <button
                  onClick={() => handleSelectSample('seed')}
                  className="p-3 rounded-xl border border-purple-200 bg-purple-50 text-left text-xs font-semibold text-purple-900"
                >
                  🌾 Certified Hybrid Ragi Seed Tag
                </button>
              </div>

              {/* Negative Gatekeeper Test */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <div className="text-xs text-gray-500">
                  <span className="font-bold text-gray-700">🔬 Gatekeeper Validation Test: </span>
                  <span>Test rejection of non-agricultural subjects (Vehicle / Car):</span>
                </div>
                <button
                  onClick={handleSelectNonAgriSample}
                  className="px-3 py-1.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold transition-colors"
                >
                  🚗 Test Non-Agri Rejection
                </button>
              </div>
            </div>
          )}

          {/* MANUAL SEED CHECK TAB */}
          {selectedCategory === 'seed' && activeTab === 'manual' && (
            <div className="p-5 sm:p-6 rounded-2xl bg-purple-50/50 border border-purple-200 space-y-4">
              <div>
                <h3 className="text-base font-extrabold text-purple-950">
                  {t('seedScanner.manualHeading')}
                </h3>
                <p className="text-xs sm:text-sm text-purple-800 mt-0.5">
                  {t('seedScanner.manualDesc')}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {[
                  { key: 'holes', label: t('seedScanner.obsHoles') },
                  { key: 'powderyDebris', label: t('seedScanner.obsPowder') },
                  { key: 'webbing', label: t('seedScanner.obsWebbing') },
                  { key: 'insects', label: t('seedScanner.obsInsects') },
                  { key: 'discoloration', label: t('seedScanner.obsDiscoloration') },
                  { key: 'moldLikeGrowth', label: t('seedScanner.obsMold') }
                ].map((obs) => {
                  const checked = Boolean(manualSeedObservations[obs.key]);
                  return (
                    <label
                      key={obs.key}
                      className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer text-xs sm:text-sm font-semibold transition-all ${
                        checked
                          ? 'bg-purple-100 border-purple-500 text-purple-950'
                          : 'bg-white border-gray-200 text-gray-700 hover:border-purple-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) =>
                          setManualSeedObservations((prev) => ({
                            ...prev,
                            [obs.key]: e.target.checked
                          }))
                        }
                        className="w-4 h-4 text-purple-700 rounded focus:ring-purple-500"
                      />
                      <span>{obs.label}</span>
                    </label>
                  );
                })}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  {t('seedScanner.manualNotesLabel')}
                </label>
                <input
                  type="text"
                  value={manualSeedNotes}
                  onChange={(e) => setManualSeedNotes(e.target.value)}
                  placeholder={t('seedScanner.manualNotesPlaceholder')}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <button
                type="button"
                onClick={handleManualSeedAnalyze}
                disabled={isAnalyzing}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-sm font-bold shadow transition-colors disabled:opacity-50"
              >
                <ClipboardDocumentCheckIcon className="w-5 h-5" />
                <span>{t('seedScanner.manualSubmitBtn')}</span>
              </button>
            </div>
          )}

          {/* IMAGE PREVIEW & ANALYZE TRIGGER */}
          {imagePreview && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="relative w-full md:w-1/2 max-w-md aspect-video sm:aspect-square rounded-2xl overflow-hidden border border-gray-200 shadow-md bg-gray-100 flex items-center justify-center">
                  <img
                    src={imagePreview}
                    alt="Scan Target"
                    className="w-full h-full object-contain"
                  />
                  <button
                    onClick={handleResetImage}
                    disabled={isAnalyzing}
                    className="absolute top-3 right-3 p-2 bg-red-600 text-white rounded-full shadow-lg hover:bg-red-700 transition-colors disabled:opacity-50"
                    title={t('scanner.removeImage')}
                  >
                    <XMarkIcon className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex-1 space-y-4 w-full">
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-2">
                    <div className="text-xs font-semibold text-gray-500 uppercase">
                      {language === 'kn' ? 'ಆಯ್ಕೆಮಾಡಿದ ವಿಶ್ಲೇಷಣಾ ವಿವರ' : 'Selected Diagnostic Context'}
                    </div>
                    <div className="text-sm font-bold text-gray-800 flex flex-wrap items-center gap-2">
                      <span>{currentCategoryData?.icon}</span>
                      <span>{language === 'kn' ? currentCategoryData?.kn.name : currentCategoryData?.en.name}</span>
                      {selectedCategory === 'seed' ? (
                        <>
                          <span className="text-xs bg-purple-100 text-purple-900 px-2 py-0.5 rounded-md font-semibold">
                            {language === 'kn' ? 'ಬೀಜ: ' : 'Seed: '}
                            {selectedCropObj
                              ? `${selectedCropObj.emoji || '🌾'} ${language === 'kn' ? selectedCropObj.name.kn : selectedCropObj.name.en}`
                              : t('seedScanner.notSureOption')}
                          </span>
                          <span className="text-xs bg-amber-100 text-amber-900 px-2 py-0.5 rounded-md font-semibold">
                            {language === 'kn' ? 'ಬಳಕೆ: ' : 'Use: '}
                            {seedIntendedUse === 'pre_sowing_seed'
                              ? t('seedScanner.useSowing')
                              : seedIntendedUse === 'stored_grain'
                              ? t('seedScanner.useStored')
                              : t('seedScanner.notSureOption')}
                          </span>
                        </>
                      ) : (
                        <>
                          {selectedCropObj && (
                            <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md font-semibold">
                              {selectedCropObj.emoji} {language === 'kn' ? selectedCropObj.name.kn : selectedCropObj.name.en}
                            </span>
                          )}
                          {selectedCategory === 'plant' && (
                            <span className="text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded-md capitalize font-semibold">
                              {selectedPlantPart}
                            </span>
                          )}
                        </>
                      )}
                    </div>
                    {imageFile && (
                      <div className="text-xs text-gray-500">
                        {imageFile.name} {imageFile.size ? `(${(imageFile.size / 1024).toFixed(0)} KB)` : ''}
                      </div>
                    )}
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={handleAnalyze}
                      disabled={isAnalyzing}
                      className="flex-1 min-w-[180px] flex items-center justify-center gap-2 px-5 py-3.5 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
                    >
                      <SparklesIcon className="w-5 h-5 text-lime-200 animate-spin-slow" />
                      <span>
                        {capturedFromCamera
                          ? (language === 'kn' ? 'ಈ ಫೋಟೋ ಬಳಸಿ ಮತ್ತು ವಿಶ್ಲೇಷಿಸಿ' : 'Use This Photo & Analyze')
                          : t('scanner.confirmImage')}
                      </span>
                    </button>

                    {capturedFromCamera ? (
                      <button
                        type="button"
                        onClick={() => {
                          setImagePreview(null);
                          setCapturedFromCamera(false);
                          setActiveTab('camera');
                          startCamera(facingMode);
                        }}
                        disabled={isAnalyzing}
                        className="px-4 py-3.5 bg-amber-100 hover:bg-amber-200 text-amber-900 font-semibold rounded-xl transition-colors disabled:opacity-50 text-xs sm:text-sm"
                      >
                        {language === 'kn' ? 'ಮತ್ತೆ ಫೋಟೋ ತೆಗೆಯಿರಿ' : 'Retake'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isAnalyzing}
                        className="px-4 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold rounded-xl transition-colors disabled:opacity-50 text-xs sm:text-sm"
                      >
                        {language === 'kn' ? 'ಫೋಟೋ ಬದಲಿಸಿ' : 'Replace Photo'}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setCapturedFromCamera(false);
                        handleResetImage();
                      }}
                      disabled={isAnalyzing}
                      className="px-4 py-3.5 bg-red-50 hover:bg-red-100 text-red-700 font-semibold rounded-xl transition-colors disabled:opacity-50 text-xs sm:text-sm"
                    >
                      {language === 'kn' ? 'ತೆಗೆದುಹಾಕಿ' : 'Remove'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PROGRESS INDICATOR */}
          {isAnalyzing && (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                <span className="font-bold text-sm text-emerald-900">
                  {analysisSteps[analysisStepIndex]}
                </span>
              </div>
              <div className="w-full bg-emerald-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-emerald-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${((analysisStepIndex + 1) / 4) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* ERROR ALERT */}
          {errorMessage && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-xs sm:text-sm text-red-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2">
                <InformationCircleIcon className="w-5 h-5 flex-shrink-0 text-red-500 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {imagePreview && (
                  <button
                    type="button"
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition-colors"
                  >
                    {language === 'kn' ? 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ' : 'Retry Scan'}
                  </button>
                )}
                {selectedCategory === 'seed' && (
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMessage(null);
                      setActiveTab('manual');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs transition-colors"
                  >
                    {t('seedScanner.switchToManualBtn')}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* FARMER SAFETY & IMAGE PRIVACY NOTICE */}
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-start gap-2.5">
            <ShieldCheckIcon className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-0.5 leading-relaxed">
              <span className="font-bold text-slate-800">
                {language === 'kn' ? 'ರೈತರ ಸುರಕ್ಷತೆ ಮತ್ತು ಗೌಪ್ಯತೆ ಸೂಚನೆ:' : 'Farmer Advisory & Third-Party AI Privacy Notice:'}
              </span>{' '}
              {language === 'kn'
                ? 'AI ವಿಶ್ಲೇಷಣೆಯು ಪ್ರಾಥಮಿಕ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ, ದೃಢೀಕೃತ ರೋಗ ನಿರ್ಣಯವಲ್ಲ. ಯಾವುದೇ ರಾಸಾಯನಿಕ ಸಿಂಪಡಿಸುವ ಮುನ್ನ ಸ್ಥಳೀಯ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರದ (KVK) ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ. ನೀವು ಅಪ್‌ಲೋಡ್ ಮಾಡುವ ಫೋಟೋಗಳನ್ನು ನೈಜ-ಸಮಯದ ದೃಶ್ಯ ವಿಶ್ಲೇಷಣೆಗಾಗಿ HTTPS ಮೂಲಕ Google Gemini API (ಮೂರನೇ ವ್ಯಕ್ತಿಯ ಕ್ಲೌಡ್ AI ಸೇವೆ) ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ; ಅಗ್ರೋಗೈಡ್ ನಿಮ್ಮ ಫೋಟೋಗಳನ್ನು ಶಾಶ್ವತವಾಗಿ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ (ದಯವಿಟ್ಟು ವ್ಯಕ್ತಿಗಳ ಅಥವಾ ವೈಯಕ್ತಿಕ ಗುರುತಿನ ಫೋಟೋಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ).'
                : 'AI observations are decision-support only and NOT a confirmed agricultural diagnosis. Always confirm with your local Krishi Vigyan Kendra (KVK) or extension officer before applying chemical pesticides. Uploaded photos are transmitted securely over HTTPS to the Google Gemini API (third-party cloud AI processor) solely for real-time visual analysis; AgroGuide does not permanently store your images or collect personal identity (please avoid uploading photos containing people or personal documents).'}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* REJECTION CARD: NON-AGRICULTURAL OR UNCERTAIN IMAGE DETECTED */}
        {/* ========================================================================= */}
        {analysisResult && analysisResult.validation?.status === 'NON_AGRICULTURAL' && (
          <div className="bg-amber-50/90 border-2 border-amber-300 rounded-3xl p-6 sm:p-8 shadow-lg space-y-5 animate-fade-in">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-amber-500 text-white rounded-2xl shadow-md">
                <NoSymbolIcon className="w-8 h-8" />
              </div>
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-900">
                    Validation Gatekeeper
                  </span>
                  <span className="text-xs text-gray-500">
                    Confidence: {Math.round((analysisResult.validation.confidence || 0.95) * 100)}%
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-amber-950">
                  {t('scanner.nonAgriculturalTitle') || 'Non-Agricultural Subject Detected'}
                </h2>
                <p className="text-sm text-amber-900 leading-relaxed font-medium">
                  {language === 'kn'
                    ? analysisResult.validation.rejectionReason?.kn
                    : analysisResult.validation.rejectionReason?.en}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                onClick={handleResetImage}
                className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow transition-colors flex items-center gap-2"
              >
                <ArrowPathIcon className="w-4 h-4" />
                <span>{t('scanner.tryAgriculturalImage')}</span>
              </button>
            </div>
          </div>
        )}

        {analysisResult && analysisResult.validation?.status === 'UNCERTAIN' && (
          <div className="bg-gray-50 border-2 border-gray-300 rounded-3xl p-6 sm:p-8 shadow-lg space-y-5 animate-fade-in">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gray-600 text-white rounded-2xl shadow-md">
                <ExclamationTriangleIcon className="w-8 h-8" />
              </div>
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-gray-200 text-gray-800">
                    Quality Gatekeeper
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
                  {t('scanner.uncertainTitle') || 'Unclear or Ambiguous Subject'}
                </h2>
                <p className="text-sm text-gray-700 leading-relaxed font-medium">
                  {language === 'kn'
                    ? analysisResult.validation.rejectionReason?.kn
                    : analysisResult.validation.rejectionReason?.en}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                onClick={handleResetImage}
                className="px-6 py-3 rounded-xl bg-gray-800 hover:bg-gray-900 text-white font-bold text-sm shadow transition-colors flex items-center gap-2"
              >
                <CameraIcon className="w-4 h-4" />
                <span>{t('scanner.takeClearerPhoto')}</span>
              </button>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* COMPREHENSIVE DIAGNOSTIC RESULTS REPORT */}
        {/* ========================================================================= */}
        {analysisResult && analysisResult.success && (analysisResult.validation?.status === 'VALID_AGRICULTURAL' || (analysisResult.category === 'SEED' && analysisResult.seedAnalysis)) && (
          <div ref={printableAreaRef} className="space-y-6 animate-fade-in">
            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-gray-200 shadow-sm print:hidden">
              <div className="flex items-center gap-2">
                <CheckCircleIcon className="w-6 h-6 text-emerald-600" />
                <span className="font-bold text-gray-800">
                  {t('scanner.resultsTitle') || 'Diagnostic Report'}
                </span>
                <span className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-semibold">
                  {analysisResult.provider}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={toggleSpeech}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    isSpeaking
                      ? 'bg-emerald-600 text-white border-emerald-600 animate-pulse'
                      : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border-gray-200'
                  }`}
                  title={isSpeaking ? t('scanner.stopAudio') : t('scanner.readAloud')}
                >
                  {isSpeaking ? <SpeakerXMarkIcon className="w-4 h-4" /> : <SpeakerWaveIcon className="w-4 h-4" />}
                  <span>{isSpeaking ? t('scanner.stopAudio') : t('scanner.readAloud')}</span>
                </button>

                <button
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 rounded-xl text-xs font-semibold transition-all"
                  title={t('scanner.copyResults')}
                >
                  <ClipboardDocumentCheckIcon className="w-4 h-4" />
                  <span>{copied ? t('scanner.copied') : t('scanner.copyResults')}</span>
                </button>

                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 rounded-xl text-xs font-semibold transition-all"
                  title={t('scanner.printReport')}
                >
                  <PrinterIcon className="w-4 h-4 text-gray-600" />
                  <span>{t('scanner.printReport')}</span>
                </button>

                <button
                  onClick={handleResetImage}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-xs shadow transition-colors"
                >
                  <ArrowPathIcon className="w-4 h-4" />
                  <span>{t('scanner.scanAgain')}</span>
                </button>
              </div>
            </div>

            {/* MAIN DIAGNOSTIC REPORT CARD */}
            {analysisResult.category === 'SEED' && analysisResult.seedAnalysis ? (
              <SeedReportSection result={analysisResult} language={language} />
            ) : analysisResult.category === 'FERTILIZER_PRODUCT' && analysisResult.fertilizerAnalysis ? (
              <FertilizerReportSection result={analysisResult} imagePreview={imagePreview} language={language} />
            ) : (
            <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden print:shadow-none print:border-none">

              {/* HERO DIAGNOSIS BANNER */}
              <div className="bg-gradient-to-r from-emerald-900 via-green-800 to-teal-800 text-white p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-lime-200 text-xs font-bold uppercase tracking-wider">
                      <span>{currentCategoryData?.icon}</span>
                      <span>{analysisResult.category}</span>
                      {analysisResult.diagnosis?.problemType && (
                        <>
                          <span>•</span>
                          <span className="px-2 py-0.5 rounded-full bg-white/20 text-white font-bold">
                            {PROBLEM_TYPE_META[analysisResult.diagnosis.problemType]?.[language] ||
                              analysisResult.diagnosis.problemType}
                          </span>
                        </>
                      )}
                      {analysisResult.diagnosis?.severity && (
                        <span className={`px-2 py-0.5 rounded-full text-xs font-extrabold ${
                          analysisResult.diagnosis.severity === 'Critical'
                            ? 'bg-red-500 text-white'
                            : analysisResult.diagnosis.severity === 'High'
                            ? 'bg-amber-500 text-white'
                            : 'bg-emerald-600 text-white'
                        }`}>
                          {analysisResult.diagnosis.severity} Severity
                        </span>
                      )}
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold">
                      {language === 'kn'
                        ? analysisResult.diagnosis?.problemName?.kn || analysisResult.identifiedName?.kn
                        : analysisResult.diagnosis?.problemName?.en || analysisResult.identifiedName?.en}
                    </h2>

                    {analysisResult.diagnosis?.scientificName && (
                      <p className="text-sm sm:text-base text-emerald-200 italic font-medium">
                        {analysisResult.diagnosis.scientificName}
                      </p>
                    )}
                  </div>

                  {/* Confidence Gauge Meter & Calibration Notice */}
                  <div className="flex flex-col sm:items-end space-y-1">
                    <div className="bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20 text-center min-w-[140px]">
                      <div className="text-[10px] text-emerald-200 uppercase font-semibold">
                        {t('scanner.confidence')}
                      </div>
                      <div className="text-2xl font-black text-lime-300">
                        {Math.round((analysisResult.confidence || 0.88) * 100)}%
                      </div>
                      <div className="text-[10px] text-white/80 font-bold mt-0.5">
                        {analysisResult.confidence >= 0.8
                          ? (language === 'kn' ? 'ಉನ್ನತ ಖಚಿತತೆ' : 'High Confidence')
                          : analysisResult.confidence >= 0.6
                          ? (language === 'kn' ? 'ಮಧ್ಯಮ ಖಚಿತತೆ' : 'Moderate Confidence')
                          : (language === 'kn' ? 'ಕಡಿಮೆ ಖಚಿತತೆ' : 'Low Confidence')}
                      </div>
                    </div>
                    {analysisResult.calibrationNote && (
                      <span className="text-[9px] text-emerald-200/80 max-w-[180px] text-right font-normal">
                        {language === 'kn' ? analysisResult.calibrationNote.kn : analysisResult.calibrationNote.en}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* REPORT BODY */}
              <div className="p-6 sm:p-8 space-y-8">

                {/* 1. THREE-TIER DATABASE AUDIT STATUS LABEL */}
                {analysisResult.diagnosticLabel && (
                  <div className={`p-4 rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    analysisResult.statusKey === 'MATCHED_REFERENCE'
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : (analysisResult.statusKey === 'NO_VISIBLE_SYMPTOMS' || analysisResult.statusKey === 'HEALTHY_PLANT')
                      ? 'bg-teal-50 border-teal-300 text-teal-950'
                      : analysisResult.statusKey === 'AI_OBSERVATIONAL'
                      ? 'bg-amber-50 border-amber-300 text-amber-950'
                      : 'bg-gray-100 border-gray-300 text-gray-900'
                  }`}>
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-xl text-white ${
                        analysisResult.statusKey === 'MATCHED_REFERENCE'
                          ? 'bg-emerald-600'
                          : (analysisResult.statusKey === 'NO_VISIBLE_SYMPTOMS' || analysisResult.statusKey === 'HEALTHY_PLANT')
                          ? 'bg-teal-600'
                          : analysisResult.statusKey === 'AI_OBSERVATIONAL'
                          ? 'bg-amber-600'
                          : 'bg-gray-600'
                      }`}>
                        {analysisResult.statusKey === 'MATCHED_REFERENCE' ? (
                          <ShieldCheckIcon className="w-6 h-6" />
                        ) : (analysisResult.statusKey === 'NO_VISIBLE_SYMPTOMS' || analysisResult.statusKey === 'HEALTHY_PLANT') ? (
                          <CheckCircleIcon className="w-6 h-6" />
                        ) : analysisResult.statusKey === 'AI_OBSERVATIONAL' ? (
                          <InformationCircleIcon className="w-6 h-6" />
                        ) : (
                          <ExclamationTriangleIcon className="w-6 h-6" />
                        )}
                      </div>
                      <div>
                        <div className="text-[11px] font-extrabold uppercase tracking-wider">
                          {analysisResult.statusKey === 'MATCHED_REFERENCE'
                            ? (language === 'kn' ? 'ದತ್ತಸಂಚಯ ಪರಿಶೀಲನೆ' : 'Database Verification Status')
                            : (analysisResult.statusKey === 'NO_VISIBLE_SYMPTOMS' || analysisResult.statusKey === 'HEALTHY_PLANT')
                            ? (language === 'kn' ? 'ಬೆಳೆ ಆರೋಗ್ಯ ಸ್ಥಿತಿ' : 'Crop Health Evaluation')
                            : analysisResult.statusKey === 'AI_OBSERVATIONAL'
                            ? (language === 'kn' ? 'ವೀಕ್ಷಣಾ ರೋಗ ನಿರ್ಣಯ' : 'AI Diagnostic Status')
                            : (language === 'kn' ? 'ಗುಣಮಟ್ಟ ತಪಾಸಣೆ' : 'Quality Evaluation')}
                        </div>
                        <h4 className="font-extrabold text-sm sm:text-base mt-0.5">
                          {language === 'kn' ? analysisResult.diagnosticLabel.kn : analysisResult.diagnosticLabel.en}
                        </h4>
                        {analysisResult.databaseVerification?.matchedCropName && (
                          <p className="text-xs text-gray-600 mt-1">
                            Target Crop: {language === 'kn'
                              ? analysisResult.databaseVerification.matchedCropName.kn
                              : analysisResult.databaseVerification.matchedCropName.en}
                            {analysisResult.databaseVerification.matchedRecordId && ` • ID: ${analysisResult.databaseVerification.matchedRecordId}`}
                          </p>
                        )}
                        {analysisResult.databaseVerification?.cropDiseaseLink && (
                          <button
                            onClick={() => navigate(analysisResult.databaseVerification.cropDiseaseLink)}
                            className="mt-2 mr-3 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 underline"
                          >
                            <span>📚</span>
                            <span>{language === 'kn' ? 'ಬೆಳೆ ರೋಗಗಳ ಜ್ಞಾನ ಭಂಡಾರದಲ್ಲಿ ಪೂರ್ಣ ವಿವರ ನೋಡಿ' : 'View Full Record in Crop Diseases Knowledge Base'}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            navigate('/spraying-advisory', {
                              state: {
                                fromScanner: true,
                                prefillCropId:
                                  analysisResult.databaseVerification?.matchedCropId ||
                                  selectedCropId ||
                                  '',
                                prefillPestName:
                                  (language === 'kn'
                                    ? analysisResult.diagnosis?.problemName?.kn ||
                                      analysisResult.identifiedName?.kn
                                    : analysisResult.diagnosis?.problemName?.en ||
                                      analysisResult.identifiedName?.en) || '',
                                prefillSymptoms:
                                  (language === 'kn'
                                    ? analysisResult.diagnosis?.diagnosticEvidence?.kn
                                    : analysisResult.diagnosis?.diagnosticEvidence?.en) || ''
                              }
                            })
                          }
                          className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-green-700 hover:bg-green-800 text-white text-xs font-bold shadow-sm transition-colors"
                        >
                          <BeakerIcon className="w-4 h-4" />
                          <span>{t('spraying.openFromScannerBtn')}</span>
                        </button>
                      </div>
                    </div>

                    {analysisResult.databaseVerification?.sourceReferences?.length > 0 && (
                      <div className="text-xs text-emerald-800 font-semibold self-start sm:self-center">
                        📚 {analysisResult.databaseVerification.sourceReferences.length} Institutional Sources
                      </div>
                    )}
                  </div>
                )}

                {/* 2. STRICT SAFETY GATE OR SUPERVISED DEMO MODE WARNING */}
                {(analysisResult.databaseVerification?.isLowConfidence || analysisResult.databaseVerification?.supervisedDemoMode) && analysisResult.databaseVerification?.safetyAdvisory && (
                  <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 flex items-start gap-3">
                    <ShieldExclamationIcon className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <div className="text-xs font-extrabold uppercase tracking-wide text-amber-800">
                        {analysisResult.databaseVerification?.supervisedDemoMode
                          ? (language === 'kn' ? 'ಮೇಲ್ವಿಚಾರಣಾ ಪ್ರದರ್ಶನ ಮೋಡ್ — ರಾಸಾಯನಿಕ ಶಿಫಾರಸು ನಿಷ್ಕ್ರಿಯ' : 'Supervised Demonstration Mode — Auto-Chemicals Disabled')
                          : (language === 'kn' ? 'ಸುರಕ್ಷತಾ ಎಚ್ಚರಿಕೆ' : 'Agricultural Chemical Safety Warning')}
                      </div>
                      <p className="text-xs sm:text-sm font-semibold leading-relaxed">
                        {language === 'kn'
                          ? analysisResult.databaseVerification.safetyAdvisory?.kn
                          : analysisResult.databaseVerification.safetyAdvisory?.en}
                      </p>
                    </div>
                  </div>
                )}

                {/* MULTI-PERSPECTIVE SYNTHESIS CARD */}
                {analysisResult.multiImageSynthesis && (
                  <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50/80 to-green-50 border-2 border-emerald-300 shadow-sm space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">🔬</span>
                        <h4 className="font-extrabold text-sm text-emerald-950">
                          {language === 'kn' ? 'ಬಹು-ಕೋನ ಛಾಯಾಚಿತ್ರ ಸಂಶ್ಲೇಷಣೆ' : 'Multi-Perspective Synthesis Findings'}
                        </h4>
                      </div>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-200 text-emerald-900">
                        {analysisResult.multiImageSynthesis.imageCount || (analysisResult.multiImageSynthesis.perspectivesAnalyzed?.length || 2)} Perspectives Analyzed
                      </span>
                    </div>

                    {/* Badges for perspectives analyzed */}
                    <div className="flex flex-wrap gap-2">
                      {(analysisResult.multiImageSynthesis.perspectivesAnalyzed || ['leaf_close_up']).map((slotKey, sIdx) => {
                        const slotDef = MULTI_PERSPECTIVE_SLOTS.find((s) => s.id === slotKey);
                        return (
                          <span key={sIdx} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-emerald-200 text-xs font-bold text-emerald-900 shadow-xs">
                            <span>{slotDef?.icon || '📷'}</span>
                            <span>{slotDef ? (language === 'kn' ? slotDef.name.kn : slotDef.name.en) : slotKey}</span>
                          </span>
                        );
                      })}
                    </div>

                    {/* Synthesis Notes */}
                    {analysisResult.multiImageSynthesis.synthesisNotes && (
                      <p className="text-xs sm:text-sm text-emerald-950 font-medium leading-relaxed bg-white/80 p-3.5 rounded-xl border border-emerald-100">
                        {language === 'kn'
                          ? (analysisResult.multiImageSynthesis.synthesisNotes.kn || analysisResult.multiImageSynthesis.synthesisNotes.en)
                          : (analysisResult.multiImageSynthesis.synthesisNotes.en || analysisResult.multiImageSynthesis.synthesisNotes.kn)}
                      </p>
                    )}

                    {/* Corroborations across perspectives if present */}
                    {analysisResult.multiImageSynthesis.consistentObservations?.length > 0 && (
                      <div className="space-y-1 pt-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                          {language === 'kn' ? 'ದೃಢೀಕರಿಸಿದ ಸ್ಥಿರ ಲಕ್ಷಣಗಳು' : 'Cross-Angle Corroborated Observations'}:
                        </span>
                        <ul className="text-xs text-emerald-950 space-y-0.5 pl-2">
                          {analysisResult.multiImageSynthesis.consistentObservations.map((obs, oIdx) => (
                            <li key={oIdx} className="flex items-center gap-1.5">
                              <span className="text-emerald-600 font-bold">✓</span>
                              <span>{typeof obs === 'object' ? (language === 'kn' ? obs.kn : obs.en) : obs}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* 3. SYMPTOMS & DIAGNOSTIC EVIDENCE */}
                <div className="space-y-4 pb-6 border-b border-gray-200">
                  <h3 className="text-sm font-extrabold text-emerald-950 uppercase tracking-wider flex items-center gap-2">
                    <ViewfinderCircleIcon className="w-5 h-5 text-emerald-600" />
                    <span>{language === 'kn' ? 'ಚಿತ್ರದಲ್ಲಿ ಕಂಡುಬಂದ ರೋಗ / ಕೀಟ ಲಕ್ಷಣಗಳು' : 'Visible Symptoms & Evidence'}</span>
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Symptoms */}
                    <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-2">
                      <span className="text-xs font-bold text-gray-700 uppercase">
                        {language === 'kn' ? 'ಕಂಡುಬಂದ ರೋಗ ಲಕ್ಷಣಗಳು' : 'Visible Diagnostic Symptoms'}
                      </span>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-gray-800">
                        {(analysisResult.diagnosis?.visibleSymptoms || []).map((sym, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-2">
                            <span className="text-emerald-600 font-bold">•</span>
                            <span>{language === 'kn' ? sym.kn || sym.en : sym.en || sym.kn}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Evidence & Affected Parts */}
                    <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
                      <div>
                        <span className="text-xs font-bold text-gray-700 uppercase">
                          {language === 'kn' ? 'ಬಾಧಿತ ಸಸ್ಯದ ಭಾಗಗಳು' : 'Affected Plant Parts'}
                        </span>
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          {(analysisResult.diagnosis?.affectedPlantParts || ['leaf']).map((part, pIdx) => (
                            <span key={pIdx} className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 text-xs font-bold capitalize">
                              {part}
                            </span>
                          ))}
                        </div>
                      </div>

                      {analysisResult.diagnosis?.diagnosticEvidence && (
                        <div>
                          <span className="text-xs font-bold text-gray-700 uppercase">
                            {language === 'kn' ? 'ರೋಗ ನಿರ್ಣಯದ ಆಧಾರ' : 'Diagnostic Evidence'}
                          </span>
                          <p className="text-xs sm:text-sm text-gray-800 mt-1">
                            {language === 'kn'
                              ? analysisResult.diagnosis.diagnosticEvidence.kn
                              : analysisResult.diagnosis.diagnosticEvidence.en}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* 4. DIFFERENTIAL DIAGNOSES (ALTERNATIVE POSSIBILITIES) */}
                {analysisResult.diagnosis?.differentialDiagnoses?.length > 0 && (
                  <div className="space-y-3 pb-6 border-b border-gray-200">
                    <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                      <LightBulbIcon className="w-5 h-5 text-amber-500" />
                      <span>{language === 'kn' ? 'ಪರ್ಯಾಯ ಸಂಭವನೀಯ ರೋಗ / ಕೀಟ ಬಾಧೆಗಳು' : 'Alternative Differential Diagnoses'}</span>
                    </h3>
                    <p className="text-xs text-gray-500">
                      {language === 'kn'
                        ? 'ರೋಗ ಲಕ್ಷಣಗಳು ಒಂದಕ್ಕೊಂದು ಹೋಲುವುದರಿಂದ ಈ ಕೆಳಗಿನ ಪರ್ಯಾಯ ಕಾರಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ:'
                        : 'Field symptoms may overlap with these alternative possibilities:'}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {analysisResult.diagnosis.differentialDiagnoses.map((diff, dIdx) => (
                        <div key={dIdx} className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-xs text-gray-900">
                              {language === 'kn' ? diff.problemName?.kn || diff.problemName?.en : diff.problemName?.en}
                            </span>
                            <span className="text-[10px] bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full font-bold">
                              {Math.round((diff.confidence || 0.35) * 100)}%
                            </span>
                          </div>
                          {diff.scientificName && (
                            <p className="text-[11px] text-gray-500 italic">{diff.scientificName}</p>
                          )}
                          {diff.distinguishingFeatures && (
                            <p className="text-xs text-gray-700">
                              <span className="font-semibold text-gray-900">Distinction: </span>
                              {language === 'kn' ? diff.distinguishingFeatures.kn : diff.distinguishingFeatures.en}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5. TIERED INTEGRATED PEST MANAGEMENT (IPM) */}
                <div className="space-y-4 pb-6 border-b border-gray-200">
                  <h3 className="text-sm font-extrabold text-emerald-950 uppercase tracking-wider flex items-center gap-2">
                    <SparklesIcon className="w-5 h-5 text-emerald-600" />
                    <span>{language === 'kn' ? 'ಸಮಗ್ರ ರೋಗ & ಕೀಟ ನಿರ್ವಹಣೆ (IPM)' : 'Integrated Pest Management (IPM)'}</span>
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Cultural Management */}
                    <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-2">
                      <span className="text-xs font-bold text-emerald-900 uppercase">
                        🌾 {language === 'kn' ? 'ಬೇಸಾಯ ಕ್ರಮಗಳು' : 'Cultural Management'}
                      </span>
                      <ul className="space-y-1.5 text-xs text-emerald-950">
                        {(analysisResult.management?.cultural || []).map((item, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-emerald-600 font-bold">•</span>
                            <span>{language === 'kn' ? item.kn || item.en : item.en || item.kn}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Mechanical Controls */}
                    <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 space-y-2">
                      <span className="text-xs font-bold text-blue-900 uppercase">
                        🪤 {language === 'kn' ? 'ಯಾಂತ್ರಿಕ & ಭೌತಿಕ ಕ್ರಮಗಳು' : 'Mechanical Controls'}
                      </span>
                      <ul className="space-y-1.5 text-xs text-blue-950">
                        {(analysisResult.management?.mechanical || []).map((item, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-blue-600 font-bold">•</span>
                            <span>{language === 'kn' ? item.kn || item.en : item.en || item.kn}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Biological & Organic Remedies */}
                    <div className="p-4 rounded-2xl bg-lime-50/60 border border-lime-200 space-y-2">
                      <span className="text-xs font-bold text-lime-900 uppercase">
                        🌿 {language === 'kn' ? 'ಜೈವಿಕ ಮತ್ತು ಬೇವಿನ ಕಷಾಯ' : 'Biological & Botanicals'}
                      </span>
                      <ul className="space-y-1.5 text-xs text-lime-950">
                        {(analysisResult.management?.biological || []).concat(analysisResult.management?.organic || []).slice(0, 4).map((item, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-lime-700 font-bold">•</span>
                            <span>{language === 'kn' ? item.kn || item.en : item.en || item.kn}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* 6. CIBRC APPROVED CHEMICAL CONTROLS (ONLY WHEN VERIFIED & CONFIDENCE >= 60%) */}
                <div className="space-y-4 pb-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-blue-950 uppercase tracking-wider flex items-center gap-2">
                      <BeakerIcon className="w-5 h-5 text-blue-600" />
                      <span>{language === 'kn' ? 'CIBRC ಅನುಮೋದಿತ ರಾಸಾಯನಿಕ ಕೀಟನಾಶಕಗಳು' : 'CIBRC Approved Chemical Formulations'}</span>
                    </h3>
                    {analysisResult.chemicalControls?.length > 0 && (
                      <span className="text-xs bg-blue-100 text-blue-900 px-2.5 py-0.5 rounded-full font-bold">
                        {analysisResult.chemicalControls.length} Approved Formulations
                      </span>
                    )}
                  </div>

                  {analysisResult.chemicalControls && analysisResult.chemicalControls.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {analysisResult.chemicalControls.map((chem, cIdx) => (
                        <div
                          key={cIdx}
                          className="p-5 rounded-2xl border-2 border-blue-200 bg-white hover:border-blue-400 transition-all shadow-sm space-y-3"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-extrabold text-base text-gray-900">
                                {chem.activeIngredient}
                              </h4>
                              {chem.tradeName && (
                                <p className="text-xs font-semibold text-blue-700">
                                  Trade Names: {chem.tradeName}
                                </p>
                              )}
                            </div>
                            <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${
                              chem.toxicityBand?.includes('Green')
                                ? 'bg-green-100 text-green-900 border-green-300'
                                : chem.toxicityBand?.includes('Blue')
                                ? 'bg-blue-100 text-blue-900 border-blue-300'
                                : 'bg-yellow-100 text-yellow-900 border-yellow-300'
                            }`}>
                              {chem.toxicityBand || 'Govt Registered'}
                            </span>
                          </div>

                          <div className="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-gray-50 border border-gray-100 text-center">
                            <div>
                              <span className="text-[10px] text-gray-500 uppercase font-semibold block">Dosage</span>
                              <span className="text-xs font-extrabold text-gray-900">{chem.dosage} {chem.unit}</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-gray-500 uppercase font-semibold block flex items-center justify-center gap-1">
                                <ClockIcon className="w-3 h-3 text-amber-500" />
                                <span>PHI</span>
                              </span>
                              <span className="text-xs font-extrabold text-amber-900">{chem.phi} Days</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-gray-500 uppercase font-semibold block flex items-center justify-center gap-1">
                                <ShieldCheckIcon className="w-3 h-3 text-emerald-600" />
                                <span>REI</span>
                              </span>
                              <span className="text-xs font-extrabold text-emerald-900">{chem.rei || '24h'}</span>
                            </div>
                          </div>

                          {chem.safetyNotes && (
                            <p className="text-xs text-gray-600 leading-relaxed font-medium">
                              <span className="font-bold text-gray-700">Safety & PPE: </span>
                              {chem.safetyNotes}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-gray-700 flex items-center gap-2 font-medium">
                      <InformationCircleIcon className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      <span>
                        {analysisResult.databaseVerification?.isLowConfidence
                          ? (language === 'kn'
                              ? 'ಕಡಿಮೆ ಖಚಿತತೆಯ ಕಾರಣ ರಾಸಾಯನಿಕ ಶಿಫಾರಸುಗಳನ್ನು ತಡೆಹಿಡಿಯಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟವಾದ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.'
                              : 'Chemical recommendations withheld for safety due to low diagnostic confidence. Please capture a clearer photo.')
                          : (language === 'kn'
                              ? 'ಈ ಹಂತದಲ್ಲಿ ರಾಸಾಯನಿಕ ಸಿಂಪಡಣೆ ಶಿಫಾರಸು ಮಾಡಲಾಗಿಲ್ಲ; ಸಾವಯವ ಮತ್ತು ಬೇಸಾಯ ಕ್ರಮಗಳನ್ನು ಅನುಸರಿಸಿ.'
                              : 'No chemical pesticide application required or recommended; rely on organic and cultural IPM methods.')}
                      </span>
                    </div>
                  )}
                </div>

                {/* 7. INSTITUTIONAL CITATIONS & EVIDENCE SOURCES */}
                {analysisResult.databaseVerification?.sourceReferences?.length > 0 && (
                  <div className="space-y-3 pb-6 border-b border-gray-200">
                    <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                      <DocumentArrowDownIcon className="w-5 h-5 text-gray-600" />
                      <span>{language === 'kn' ? 'ಸಂಸ್ಥೆಯ ಅಧಿಕೃತ ಉಲ್ಲೇಖಗಳು' : 'Institutional Source References'}</span>
                    </h3>

                    <div className="space-y-2">
                      {analysisResult.databaseVerification.sourceReferences.map((refItem, rIdx) => (
                        <div key={rIdx} className="p-3 rounded-xl bg-gray-50 border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                          <div>
                            <span className="font-bold text-gray-900">{refItem.institution}</span>: {refItem.documentTitle}
                            {refItem.supportedFacts && (
                              <p className="text-[11px] text-gray-500 mt-0.5">{refItem.supportedFacts}</p>
                            )}
                          </div>
                          {refItem.sourceUrl && (
                            <a
                              href={refItem.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-emerald-700 hover:text-emerald-900 font-semibold underline flex-shrink-0"
                            >
                              Verify Source ↗
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 8. FOLLOW-UP QUESTIONS & ASK IN AI FARMER ASSISTANT */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-sm font-extrabold text-emerald-950 uppercase tracking-wider flex items-center gap-2">
                    <ChatBubbleLeftRightIcon className="w-5 h-5 text-emerald-600" />
                    <span>{t('scanner.section6Title')}</span>
                  </h3>
                  <p className="text-xs text-gray-500">
                    {language === 'kn'
                      ? 'ಈ ಫಲಿತಾಂಶದ ಬಗ್ಗೆ ಕೃಷಿ ಮಿತ್ರನಿಗೆ ನೇರವಾಗಿ ಪ್ರಶ್ನೆ ಕೇಳಲು ಕೆಳಗಿನ ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ:'
                      : 'Click any suggested inquiry below to ask the Farmer Assistant with this scan context:'}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {analysisResult.suggestedQuestions && analysisResult.suggestedQuestions.length > 0 ? (
                      analysisResult.suggestedQuestions.map((qObj, qIdx) => {
                        const question = language === 'kn' ? qObj.kn || qObj.en : qObj.en || qObj.kn;
                        return (
                          <button
                            key={qIdx}
                            onClick={() => handleAskInAssistant(question)}
                            className="text-xs bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 font-medium shadow-sm"
                          >
                            <LightBulbIcon className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                            <span>{question}</span>
                          </button>
                        );
                      })
                    ) : (
                      <button
                        onClick={() => handleAskInAssistant()}
                        className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl transition-all font-bold shadow"
                      >
                        {t('scanner.askInAssistant')} →
                      </button>
                    )}
                  </div>
                </div>

              </div>
            </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
