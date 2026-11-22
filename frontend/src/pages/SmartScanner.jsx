import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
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
  LightBulbIcon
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
      desc: 'Scan leaves, stems, or fruits to identify crops, diagnose visible diseases, pest damage, and get organic IPM remedies.'
    },
    kn: {
      name: 'ಸಸ್ಯ / ಬೆಳೆ ಸ್ಕ್ಯಾನರ್',
      subtitle: 'ಬೆಳೆ ಆರೋಗ್ಯ, ಎಲೆ ರೋಗ ಮತ್ತು ಕೀಟ ತಪಾಸಣೆ',
      desc: 'ಬೆಳೆಯ ಎಲೆ, ಕಾಂಡ ಅಥವಾ ಹಣ್ಣುಗಳನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ರೋಗ, ಕೀಟ ಬಾಧೆ ಗುರುತಿಸಿ ಮತ್ತು ಸಾವಯವ ಪರಿಹಾರಗಳನ್ನು ಪಡೆಯಿರಿ.'
    },
    badge: 'Crops & Foliage',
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

// Helper to scale & compress images client-side before sending to backend
function optimizeImage(dataUrl, maxDimension = 1280, quality = 0.85) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let width = img.width;
      let height = img.height;

      if (width > maxDimension || height > maxDimension) {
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
function createSampleImage(category) {
  const canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 450;
  const ctx = canvas.getContext('2d');

  if (category === 'plant') {
    // Leaf with spots
    const grad = ctx.createLinearGradient(0, 0, 600, 450);
    grad.addColorStop(0, '#2e7d32');
    grad.addColorStop(1, '#1b5e20');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 600, 450);

    ctx.beginPath();
    ctx.fillStyle = '#4caf50';
    ctx.moveTo(100, 225);
    ctx.bezierCurveTo(200, 50, 450, 80, 520, 225);
    ctx.bezierCurveTo(450, 370, 200, 400, 100, 225);
    ctx.fill();

    ctx.strokeStyle = '#81c784';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(100, 225);
    ctx.lineTo(520, 225);
    ctx.stroke();

    const spots = [[250, 180, 22], [320, 200, 28], [380, 160, 18], [290, 260, 25], [420, 240, 20]];
    spots.forEach(([x, y, r]) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = '#ffb300';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, r * 0.6, 0, Math.PI * 2);
      ctx.fillStyle = '#5d4037';
      ctx.fill();
    });

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('Sample Crop Leaf: Foliar Spotting & Chlorosis', 30, 420);

  } else if (category === 'soil') {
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

  } else if (category === 'fertilizer') {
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

// Generate sample non-agricultural image (e.g. car/clock) for negative validation testing
function createSampleNonAgriImage() {
  const canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 450;
  const ctx = canvas.getContext('2d');

  // Modern sedan car silhouette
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

  // Wheels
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

  // State
  const [selectedCategory, setSelectedCategory] = useState(categoryId || null);
  const [activeTab, setActiveTab] = useState('upload'); // 'upload' | 'camera' | 'sample'
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState(null);
  const [facingMode, setFacingMode] = useState('environment');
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

  // Sync category param
  useEffect(() => {
    if (categoryId && CATEGORIES.some((c) => c.id === categoryId)) {
      setSelectedCategory(categoryId);
    }
  }, [categoryId]);

  // Fetch backend API scanner status on mount
  useEffect(() => {
    fetch('/api/scanner/config')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.success) {
          setApiConfig(data);
        }
      })
      .catch((e) => console.log('Scanner config check:', e.message));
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

  // Start live camera
  const startCamera = async (mode = facingMode) => {
    setCameraError(null);
    stopCameraStream();
    try {
      const constraints = {
        video: {
          facingMode: mode,
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        }
      };
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsCameraActive(true);
    } catch (err) {
      console.warn('Primary camera error, attempting basic constraint:', err.message);
      try {
        const fallbackStream = await navigator.mediaDevices.getUserMedia({ video: true });
        streamRef.current = fallbackStream;
        if (videoRef.current) {
          videoRef.current.srcObject = fallbackStream;
        }
        setIsCameraActive(true);
      } catch (fallbackErr) {
        setCameraError(
          language === 'kn'
            ? 'ಕ್ಯಾಮೆರಾ ತೆರೆಯಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ. ದಯವಿಟ್ಟು ಅನುಮತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.'
            : 'Unable to access camera. Please check camera permissions or upload an image instead.'
        );
      }
    }
  };

  // Capture photo from live camera
  const capturePhoto = async () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const rawDataUrl = canvas.toDataURL('image/jpeg', 0.9);
    const optimized = await optimizeImage(rawDataUrl, 1280, 0.85);

    setImagePreview(optimized);
    setImageFile({ name: `camera_scan_${Date.now()}.jpg`, size: Math.round(optimized.length * 0.75) });
    stopCameraStream();
    setErrorMessage(null);
  };

  // Switch between front and back camera
  const switchCamera = () => {
    const nextMode = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(nextMode);
    startCamera(nextMode);
  };

  // Handle file upload
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp', 'image/jpg'].includes(file.type)) {
      setErrorMessage(
        language === 'kn'
          ? 'ಅಮಾನ್ಯ ಫೈಲ್ ಫಾರ್ಮ್ಯಾಟ್. ಕೇವಲ JPG, PNG, ಮತ್ತು WEBP ಬೆಂಬಲಿತವಾಗಿದೆ.'
          : 'Invalid file format. Only JPG, PNG, and WEBP images are supported.'
      );
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setErrorMessage(
        language === 'kn'
          ? 'ಚಿತ್ರದ ಗಾತ್ರವು 10MB ಗಿಂತ ಹೆಚ್ಚಿದೆ. ದಯವಿಟ್ಟು ಚಿಕ್ಕ ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.'
          : 'Image size exceeds 10MB limit. Please upload a smaller image.'
      );
      return;
    }

    setErrorMessage(null);
    setAnalysisResult(null);

    const reader = new FileReader();
    reader.onload = async (event) => {
      const rawDataUrl = event.target.result;
      const optimized = await optimizeImage(rawDataUrl, 1280, 0.85);
      setImagePreview(optimized);
      setImageFile({
        name: file.name,
        size: Math.round(optimized.length * 0.75)
      });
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
  const handleSelectSample = (catId) => {
    const dataUrl = createSampleImage(catId || selectedCategory || 'plant');
    setImagePreview(dataUrl);
    setImageFile({ name: `${catId || selectedCategory}_sample_image.jpg`, size: Math.round(dataUrl.length * 0.75) });
    setErrorMessage(null);
    setAnalysisResult(null);
  };

  const handleSelectNonAgriSample = () => {
    const dataUrl = createSampleNonAgriImage();
    setImagePreview(dataUrl);
    setImageFile({ name: 'negative_test_car.jpg', size: Math.round(dataUrl.length * 0.75) });
    setErrorMessage(null);
    setAnalysisResult(null);
  };

  // Execute AI Analysis
  const handleAnalyze = async () => {
    if (!imagePreview) return;

    setIsAnalyzing(true);
    setAnalysisStepIndex(0);
    setErrorMessage(null);
    setAnalysisResult(null);

    const stepTimer = setInterval(() => {
      setAnalysisStepIndex((prev) => (prev < 3 ? prev + 1 : prev));
    }, 850);

    try {
      const response = await fetch('/api/scanner/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: selectedCategory || 'plant',
          image: imagePreview,
          mimeType: 'image/jpeg',
          language: language
        })
      });

      clearInterval(stepTimer);

      if (!response.ok) {
        const errJson = await response.json().catch(() => null);
        throw new Error(errJson?.message || 'Server returned an error');
      }

      const json = await response.json();
      setAnalysisResult(json);

      // If category mismatch detected, sync UI
      if (json.category && ['PLANT', 'SOIL', 'FERTILIZER_PRODUCT', 'SEED'].includes(json.category)) {
        const mappedId = json.category === 'FERTILIZER_PRODUCT' ? 'fertilizer' : json.category.toLowerCase();
        setSelectedCategory(mappedId);
      }
    } catch (err) {
      console.error('Scan error:', err);
      setErrorMessage(
        language === 'kn'
          ? `ವಿಶ್ಲೇಷಣೆ ವಿಫಲವಾಗಿದೆ: ${err.message}. ದಯವಿಟ್ಟು ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ.`
          : `Analysis failed: ${err.message}. Please try again.`
      );
    } finally {
      clearInterval(stepTimer);
      setIsAnalyzing(false);
    }
  };

  // Reset
  const handleResetImage = () => {
    setImagePreview(null);
    setImageFile(null);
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
      ? analysisResult.identifiedName?.kn || 'ಕೃಷಿ ವಿಶ್ಲೇಷಣೆ'
      : analysisResult.identifiedName?.en || 'Agricultural Analysis';

    let summaryText = `${name}. `;
    if (analysisResult.analysis?.purpose) {
      summaryText += `${language === 'kn' ? analysisResult.analysis.purpose.kn : analysisResult.analysis.purpose.en}. `;
    }
    if (analysisResult.usage?.dosage) {
      summaryText += `Dosage: ${analysisResult.usage.dosage}. `;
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
    const name = language === 'kn' ? analysisResult.identifiedName?.kn : analysisResult.identifiedName?.en;
    const summary = `AgroGuide 2.0 Report: ${name}\nCategory: ${analysisResult.category}\nConfidence: ${Math.round((analysisResult.confidence || 0.9) * 100)}%\nProvider: ${analysisResult.provider}`;
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Ask question in AI Farmer Assistant
  const handleAskInAssistant = (questionText) => {
    const q = questionText || (language === 'kn' ? `${analysisResult.identifiedName?.kn} ಬಗ್ಗೆ ಹೆಚ್ಚಿನ ವಿವರ ನೀಡಿ` : `Give me more details about ${analysisResult.identifiedName?.en}`);
    sessionStorage.setItem('agroguide_assistant_prefill', q);
    navigate('/assistant');
  };

  const handlePrint = () => {
    window.print();
  };

  const currentCategoryData = CATEGORIES.find((c) => c.id === selectedCategory);

  const analysisSteps = [
    language === 'kn' ? 'ಚಿತ್ರವನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ ಮತ್ತು ಕೃಷಿ ವರ್ಗೀಕರಣ...' : 'Validating image & classifying agricultural category...',
    language === 'kn' ? 'AI ಕಂಪ್ಯೂಟರ್ ದೃಷ್ಟಿ ವಿಶ್ಲೇಷಣೆಯನ್ನು ಚಾಲನೆ ಮಾಡಲಾಗುತ್ತಿದೆ...' : 'Running specialized AI computer vision models...',
    language === 'kn' ? 'ಅಧಿಕೃತ ಕೃಷಿ ದತ್ತಸಂಚಯ ಮತ್ತು ಲೇಬಲ್ ತಾಳೆ ನೋಡಲಾಗುತ್ತಿದೆ...' : 'Cross-referencing verified agricultural guidelines & OCR...',
    language === 'kn' ? 'ರೈತ ಸ್ನೇಹಿ ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ವರದಿ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...' : 'Formulating farmer advisory in English & Kannada...'
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {/* Header Banner */}
      <section className="bg-gradient-to-r from-green-800 via-green-700 to-emerald-600 text-white shadow-md print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-400/20 text-lime-200 text-xs font-semibold mb-2 border border-lime-400/30">
                <SparklesIcon className="w-4 h-4 text-lime-300" />
                <span>AgroGuide Smart Scanner 2.0</span>
                <span className="bg-emerald-400 text-emerald-950 font-bold px-1.5 py-0.2 rounded text-[10px]">
                  4 Categories Verified
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                {t('scanner.title')}
              </h1>
              <p className="mt-1 text-green-100 text-sm sm:text-base max-w-2xl">
                {t('scanner.subtitle')}
              </p>
            </div>

            {selectedCategory && (
              <button
                onClick={() => {
                  setSelectedCategory(null);
                  handleResetImage();
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-all"
              >
                <ArrowLeftIcon className="w-4 h-4" />
                {t('scanner.allCategories')}
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* Category Selector Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 flex items-center gap-2">
              <span>🌾</span>
              <span>{language === 'kn' ? 'ಸ್ಕ್ಯಾನಿಂಗ್ ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ:' : 'Select Scanning Category:'}</span>
            </h2>
            {selectedCategory && (
              <span className="text-xs text-gray-500">
                {language === 'kn' ? 'ವರ್ಗವನ್ನು ಬದಲಾಯಿಸಲು ಬೇರೆ ಕಾರ್ಡ್ ಕ್ಲಿಕ್ ಮಾಡಿ' : 'Click another card to switch category'}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const text = language === 'kn' ? cat.kn : cat.en;
              return (
                <div
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setAnalysisResult(null);
                    setErrorMessage(null);
                  }}
                  className={`group cursor-pointer rounded-2xl border-2 p-5 shadow-sm transition-all duration-300 flex flex-col justify-between ${
                    isSelected
                      ? 'border-green-600 bg-green-50/70 ring-2 ring-green-500/30 shadow-md scale-[1.02]'
                      : 'border-gray-200 bg-white hover:border-green-300 hover:shadow-md'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-3xl p-2 rounded-xl bg-gray-50 group-hover:scale-110 transition-transform">
                        {cat.icon}
                      </span>
                      <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${cat.accentBg} ${cat.textColor}`}>
                        {cat.badge}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-gray-900 group-hover:text-green-700 transition-colors">
                      {text.name}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                      {text.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-green-700">
                    <span>{isSelected ? (language === 'kn' ? 'ಆಯ್ಕೆಯಾಗಿದೆ ✓' : 'Selected ✓') : (language === 'kn' ? 'ಆಯ್ಕೆಮಾಡಿ →' : 'Select →')}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* WORKSPACE: TABS, CAPTURE, PREVIEW, PROGRESS */}
        <section className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8 space-y-6">
          {/* TAB NAVIGATION */}
          <div className="flex flex-wrap items-center justify-between border-b border-gray-200 pb-4 gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setActiveTab('upload');
                  stopCameraStream();
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === 'upload'
                    ? 'bg-green-700 text-white shadow-sm'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <PhotoIcon className="w-4 h-4" />
                <span>{t('scanner.uploadTab')}</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('camera');
                  startCamera();
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === 'camera'
                    ? 'bg-green-700 text-white shadow-sm'
                    : 'text-gray-600 hover:bg-gray-100'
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
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === 'sample'
                    ? 'bg-green-700 text-white shadow-sm'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <SparklesIcon className="w-4 h-4" />
                <span>{t('scanner.sampleTab')}</span>
              </button>
            </div>

            {selectedCategory && (
              <div className="text-xs text-gray-500 font-medium flex items-center gap-1.5">
                <span>{language === 'kn' ? 'ವರ್ಗ:' : 'Target:'}</span>
                <span className="font-bold text-gray-800">
                  {language === 'kn' ? currentCategoryData?.kn.name : currentCategoryData?.en.name}
                </span>
              </div>
            )}
          </div>

          {/* TAB 1: UPLOAD */}
          {activeTab === 'upload' && !imagePreview && (
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-green-300 hover:border-green-500 rounded-3xl p-8 sm:p-12 text-center bg-green-50/30 hover:bg-green-50/60 cursor-pointer transition-all duration-300 group"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handleFileUpload}
              />
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white shadow-md flex items-center justify-center text-green-700 group-hover:scale-110 transition-transform">
                <PhotoIcon className="w-8 h-8" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-1">
                {t('scanner.dragDropText')}
              </h3>
              <p className="text-xs sm:text-sm text-gray-500">
                {t('scanner.formatsAllowed')}
              </p>
              <p className="text-[11px] text-green-700 font-semibold mt-3">
                {t('scanner.acceptedCategoriesHint')}
              </p>
            </div>
          )}

          {/* TAB 2: LIVE CAMERA */}
          {activeTab === 'camera' && !imagePreview && (
            <div className="relative rounded-3xl overflow-hidden bg-black aspect-video sm:aspect-[4/3] max-w-2xl mx-auto flex items-center justify-center border-4 border-gray-900 shadow-xl">
              {cameraError ? (
                <div className="p-6 text-center text-white space-y-3">
                  <ExclamationTriangleIcon className="w-10 h-10 text-amber-400 mx-auto" />
                  <p className="text-sm font-semibold">{cameraError}</p>
                  <button
                    onClick={() => startCamera()}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-xl text-xs font-bold text-white transition-colors"
                  >
                    {language === 'kn' ? 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ' : 'Try Again'}
                  </button>
                </div>
              ) : (
                <div className="relative w-full h-full flex items-center justify-center">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />

                  {/* Target Crosshair */}
                  <div className="absolute inset-8 sm:inset-14 border-2 border-dashed border-lime-400/70 rounded-2xl pointer-events-none flex items-center justify-center">
                    <span className="text-[11px] bg-black/60 text-lime-300 px-3 py-1 rounded-full backdrop-blur-sm">
                      {language === 'kn' ? 'ವಿಷಯವನ್ನು ಇಲ್ಲಿ ಕೇಂದ್ರೀಕರಿಸಿ' : 'Center Subject In Frame'}
                    </span>
                  </div>

                  {/* Controls */}
                  <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-4 z-20">
                    <button
                      onClick={switchCamera}
                      className="p-3 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white transition-all"
                      title={t('scanner.switchCamera')}
                    >
                      <ArrowPathIcon className="w-5 h-5" />
                    </button>
                    <button
                      onClick={capturePhoto}
                      className="w-16 h-16 rounded-full bg-white hover:bg-lime-300 text-green-900 shadow-xl border-4 border-green-600 flex items-center justify-center transition-transform hover:scale-105"
                      title={t('scanner.takePhoto')}
                    >
                      <CameraIcon className="w-8 h-8" />
                    </button>
                    <button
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

          {/* TAB 3: SAMPLE IMAGES (FOR TESTING & DEMO) */}
          {activeTab === 'sample' && !imagePreview && (
            <div className="space-y-4">
              <p className="text-xs sm:text-sm text-gray-600">
                {t('scanner.sampleImagesNote')}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {CATEGORIES.map((cat) => (
                  <div
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      handleSelectSample(cat.id);
                    }}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      cat.id === selectedCategory
                        ? 'border-green-600 bg-green-50 shadow-md'
                        : 'border-gray-200 hover:border-green-300 bg-gray-50'
                    }`}
                  >
                    <div className="text-3xl mb-2">{cat.icon}</div>
                    <div className="font-bold text-sm text-gray-800">
                      {language === 'kn' ? cat.kn.name : cat.en.name}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {cat.badge} Sample
                    </div>
                  </div>
                ))}
              </div>

              {/* Negative Test Option (Car/Vehicle) to demonstrate rejection */}
              <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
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

          {/* IMAGE PREVIEW & ACTION */}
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
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-1">
                    <div className="text-xs font-semibold text-gray-500 uppercase">
                      {language === 'kn' ? 'ಆಯ್ಕೆಮಾಡಿದ ವರ್ಗ' : 'Selected Target Category'}
                    </div>
                    <div className="text-base font-bold text-gray-800 flex items-center gap-2">
                      <span>{currentCategoryData?.icon}</span>
                      <span>{language === 'kn' ? currentCategoryData?.kn.name : currentCategoryData?.en.name}</span>
                    </div>
                    {imageFile && (
                      <div className="text-xs text-gray-500 mt-2">
                        {imageFile.name} {imageFile.size ? `(${(imageFile.size / 1024).toFixed(0)} KB)` : ''}
                      </div>
                    )}
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={handleAnalyze}
                      disabled={isAnalyzing}
                      className="flex-1 min-w-[200px] flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all disabled:opacity-50"
                    >
                      <SparklesIcon className="w-5 h-5 text-lime-200 animate-spin-slow" />
                      <span>{t('scanner.confirmImage')}</span>
                    </button>

                    <button
                      onClick={handleResetImage}
                      disabled={isAnalyzing}
                      className="px-4 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-colors disabled:opacity-50"
                    >
                      {t('scanner.retakeImage')}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PROGRESS INDICATOR */}
          {isAnalyzing && (
            <div className="p-6 rounded-2xl bg-green-50 border border-green-200 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-green-600 border-t-transparent rounded-full animate-spin" />
                <span className="font-bold text-sm text-green-900">
                  {analysisSteps[analysisStepIndex]}
                </span>
              </div>
              <div className="w-full bg-green-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-green-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${((analysisStepIndex + 1) / 4) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* ERROR ALERT */}
          {errorMessage && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-700 flex items-center gap-2">
              <InformationCircleIcon className="w-5 h-5 flex-shrink-0 text-red-500" />
              <span>{errorMessage}</span>
            </div>
          )}
        </section>

        {/* ========================================================================= */}
        {/* REJECTION CARD: NON-AGRICULTURAL OR UNCERTAIN IMAGE DETECTED */}
        {/* ========================================================================= */}
        {analysisResult && analysisResult.validation?.status === 'NON_AGRICULTURAL' && (
          <section className="bg-amber-50/90 border-2 border-amber-300 rounded-3xl p-6 sm:p-8 shadow-lg space-y-5 animate-fade-in">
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
                  {t('scanner.nonAgriculturalTitle')}
                </h2>
                <p className="text-sm text-amber-900 leading-relaxed font-medium">
                  {language === 'kn'
                    ? analysisResult.validation.rejectionReason?.kn || t('scanner.acceptedCategoriesHint')
                    : analysisResult.validation.rejectionReason?.en || t('scanner.acceptedCategoriesHint')}
                </p>
              </div>
            </div>

            <div className="p-4 bg-white/80 rounded-2xl border border-amber-200 space-y-2">
              <div className="text-xs font-bold text-gray-700">
                {language === 'kn' ? 'ಅಗ್ರೋಗೈಡ್ ಸ್ಮಾರ್ಟ್ ಸ್ಕ್ಯಾನರ್ ಈ ಕೆಳಗಿನ 4 ವರ್ಗಗಳನ್ನು ಮಾತ್ರ ಸ್ವೀಕರಿಸುತ್ತದೆ:' : 'AgroGuide Smart Scanner accepts ONLY these 4 agricultural subjects:'}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-semibold text-gray-800">
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2">
                  <span>🌱</span>
                  <span>{language === 'kn' ? 'ಸಸ್ಯ / ಬೆಳೆ' : 'Plants & Crops'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center gap-2">
                  <span>🟤</span>
                  <span>{language === 'kn' ? 'ಮಣ್ಣು' : 'Farmland Soil'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 flex items-center gap-2">
                  <span>🧪</span>
                  <span>{language === 'kn' ? 'ರಸಗೊಬ್ಬರ / ಔಷಧ' : 'Fertilizers'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-purple-50 border border-purple-200 flex items-center gap-2">
                  <span>🌾</span>
                  <span>{language === 'kn' ? 'ಕೃಷಿ ಬೀಜಗಳು' : 'Seeds & Packets'}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                onClick={handleResetImage}
                className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow transition-colors flex items-center gap-2"
              >
                <ArrowPathIcon className="w-4 h-4" />
                <span>{t('scanner.tryAgriculturalImage')}</span>
              </button>
            </div>
          </section>
        )}

        {/* UNCERTAIN IMAGE REJECTION CARD */}
        {analysisResult && analysisResult.validation?.status === 'UNCERTAIN' && (
          <section className="bg-gray-50 border-2 border-gray-300 rounded-3xl p-6 sm:p-8 shadow-lg space-y-5 animate-fade-in">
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
                  {t('scanner.uncertainTitle')}
                </h2>
                <p className="text-sm text-gray-700 leading-relaxed font-medium">
                  {language === 'kn'
                    ? analysisResult.validation.rejectionReason?.kn || t('scanner.takeClearerPhoto')
                    : analysisResult.validation.rejectionReason?.en || t('scanner.takeClearerPhoto')}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                onClick={handleResetImage}
                className="px-6 py-3 rounded-xl bg-gray-800 hover:bg-gray-900 text-white font-bold text-sm shadow transition-colors flex items-center gap-2"
              >
                <CameraIcon className="w-4 h-4" />
                <span>{t('scanner.takeClearerPhoto')}</span>
              </button>
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* FULL 6-SECTION ANALYSIS REPORT (FOR VALID AGRICULTURAL DETECTIONS) */}
        {/* ========================================================================= */}
        {analysisResult && analysisResult.success && analysisResult.validation?.status === 'VALID_AGRICULTURAL' && (
          <div ref={printableAreaRef} className="space-y-6 animate-fade-in">
            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-gray-200 shadow-sm print:hidden">
              <div className="flex items-center gap-2">
                <CheckCircleIcon className="w-6 h-6 text-green-600" />
                <span className="font-bold text-gray-800">
                  {t('scanner.resultsTitle')}
                </span>
                <span className="text-xs bg-green-100 text-green-800 px-2.5 py-0.5 rounded-full font-semibold">
                  {analysisResult.provider}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={toggleSpeech}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    isSpeaking
                      ? 'bg-green-600 text-white border-green-600 animate-pulse'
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
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-green-700 hover:bg-green-800 text-white font-semibold rounded-xl text-xs shadow transition-colors"
                >
                  <ArrowPathIcon className="w-4 h-4" />
                  <span>{t('scanner.scanAgain')}</span>
                </button>
              </div>
            </div>

            {/* Main Report Container */}
            <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden print:shadow-none print:border-none">
              {/* REPORT HEADER */}
              <div className="bg-gradient-to-r from-green-800 via-green-700 to-emerald-600 text-white p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-lime-200 text-xs font-bold uppercase tracking-wider mb-1">
                      <span>{currentCategoryData?.icon}</span>
                      <span>{analysisResult.category}</span>
                      <span>•</span>
                      <span>{new Date(analysisResult.timestamp || Date.now()).toLocaleDateString()}</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold">
                      {language === 'kn'
                        ? analysisResult.identifiedName?.kn || 'ಕೃಷಿ ತಪಾಸಣಾ ವರದಿ'
                        : analysisResult.identifiedName?.en || 'Agricultural Diagnostic Report'}
                    </h2>
                  </div>

                  {/* Confidence Badge */}
                  <div className="flex flex-col sm:items-end">
                    <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 text-center">
                      <div className="text-[10px] text-green-100 uppercase font-semibold">
                        {t('scanner.confidence')}
                      </div>
                      <div className="text-lg font-black text-lime-300">
                        {Math.round((analysisResult.confidence || 0.9) * 100)}%
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* REPORT BODY */}
              <div className="p-6 sm:p-8 space-y-8">
                {/* SECTION 1: IDENTIFICATION */}
                <section className="space-y-3 pb-6 border-b border-gray-200">
                  <h3 className="text-sm font-extrabold text-green-900 uppercase tracking-wider flex items-center gap-2">
                    <CheckBadgeIcon className="w-5 h-5 text-green-600" />
                    <span>{t('scanner.section1Title')}</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                      <span className="text-[11px] font-semibold text-gray-500 uppercase">
                        {language === 'kn' ? 'ಸಾಮಾನ್ಯ ಹೆಸರು' : 'Common Name'}
                      </span>
                      <p className="text-sm font-bold text-gray-900 mt-1">
                        {language === 'kn' ? analysisResult.identification?.commonName?.kn : analysisResult.identification?.commonName?.en || 'N/A'}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                      <span className="text-[11px] font-semibold text-gray-500 uppercase">
                        {language === 'kn' ? 'ವೈಜ್ಞಾನಿಕ / ಬ್ರಾಂಡ್ ಹೆಸರು' : 'Scientific / Brand Name'}
                      </span>
                      <p className="text-sm font-bold text-gray-900 mt-1 italic">
                        {analysisResult.identification?.scientificName || analysisResult.identification?.brandName || 'N/A'}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                      <span className="text-[11px] font-semibold text-gray-500 uppercase">
                        {language === 'kn' ? 'ಉತ್ಪನ್ನ / ಬೆಳೆ ವರ್ಗ' : 'Product / Crop Type'}
                      </span>
                      <p className="text-sm font-bold text-gray-900 mt-1">
                        {language === 'kn' ? analysisResult.identification?.productType?.kn : analysisResult.identification?.productType?.en || analysisResult.category}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                      <span className="text-[11px] font-semibold text-gray-500 uppercase">
                        {language === 'kn' ? 'ಸಂಯೋಜನೆ / ತಳಿ' : 'Active Composition / Variety'}
                      </span>
                      <p className="text-sm font-bold text-gray-900 mt-1">
                        {analysisResult.identification?.composition || 'Standard Agricultural Grade'}
                      </p>
                    </div>
                  </div>
                </section>

                {/* SECTION 2: DETAILED ANALYSIS */}
                <section className="space-y-4 pb-6 border-b border-gray-200">
                  <h3 className="text-sm font-extrabold text-green-900 uppercase tracking-wider flex items-center gap-2">
                    <ViewfinderCircleIcon className="w-5 h-5 text-green-600" />
                    <span>{t('scanner.section2Title')}</span>
                  </h3>

                  {/* Observations */}
                  {analysisResult.analysis?.observations && analysisResult.analysis.observations.length > 0 && (
                    <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-2">
                      <span className="text-xs font-bold text-emerald-950 uppercase">
                        {language === 'kn' ? 'ಕಂಡುಬಂದ ದೃಶ್ಯ ಅಂಶಗಳು' : 'Visible Observations & Features'}
                      </span>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-900">
                        {analysisResult.analysis.observations.map((obs, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-emerald-600 font-bold">•</span>
                            <span>{language === 'kn' ? obs.kn || obs.en : obs.en || obs.kn}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Plant Specific Details */}
                  {analysisResult.category === 'PLANT' && analysisResult.analysis?.plantHealth && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                        <span className="text-xs font-semibold text-amber-900 uppercase">
                          {language === 'kn' ? 'ಆರೋಗ್ಯ ಸ್ಥಿತಿ & ತೀವ್ರತೆ' : 'Health Status & Severity'}
                        </span>
                        <p className="text-sm font-bold text-amber-950 mt-1">
                          {analysisResult.analysis.plantHealth.healthStatus} ({analysisResult.analysis.plantHealth.severity})
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-green-50 border border-green-200">
                        <span className="text-xs font-semibold text-green-900 uppercase">
                          {language === 'kn' ? 'ಬೆಳವಣಿಗೆ ಹಂತ' : 'Growth Stage'}
                        </span>
                        <p className="text-sm font-bold text-green-950 mt-1">
                          {language === 'kn' ? analysisResult.analysis.plantHealth.growthStage?.kn : analysisResult.analysis.plantHealth.growthStage?.en || 'Vegetative Stage'}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Soil Specific Details */}
                  {analysisResult.category === 'SOIL' && analysisResult.analysis?.soilCharacteristics && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                        <span className="text-xs font-semibold text-amber-900 uppercase">
                          {language === 'kn' ? 'ಮಣ್ಣಿನ ಪ್ರಕಾರ' : 'Soil Type'}
                        </span>
                        <p className="text-sm font-bold text-amber-950 mt-1">
                          {language === 'kn' ? analysisResult.analysis.soilCharacteristics.soilType?.kn : analysisResult.analysis.soilCharacteristics.soilType?.en}
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                        <span className="text-xs font-semibold text-amber-900 uppercase">
                          {language === 'kn' ? 'ರಚನೆ ಮತ್ತು ಬಣ್ಣ' : 'Texture & Color'}
                        </span>
                        <p className="text-sm font-bold text-amber-950 mt-1">
                          {language === 'kn' ? analysisResult.analysis.soilCharacteristics.visibleTexture?.kn : analysisResult.analysis.soilCharacteristics.visibleTexture?.en}
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
                        <span className="text-xs font-semibold text-blue-900 uppercase">
                          {language === 'kn' ? 'ತೇವಾಂಶ ಮತ್ತು ಬಸಿದುಹೋಗುವಿಕೆ' : 'Moisture & Drainage'}
                        </span>
                        <p className="text-sm font-bold text-blue-950 mt-1">
                          {language === 'kn' ? analysisResult.analysis.soilCharacteristics.apparentMoisture?.kn : analysisResult.analysis.soilCharacteristics.apparentMoisture?.en}
                        </p>
                      </div>
                    </div>
                  )}
                </section>

                {/* SECTION 3: HOW TO USE & APPLICATION */}
                <section className="space-y-4 pb-6 border-b border-gray-200">
                  <h3 className="text-sm font-extrabold text-green-900 uppercase tracking-wider flex items-center gap-2">
                    <SunIcon className="w-5 h-5 text-green-600" />
                    <span>{t('scanner.section3Title')}</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                      <span className="text-[11px] font-semibold text-gray-500 uppercase">
                        {language === 'kn' ? 'ಬಳಕೆಯ ಉದ್ದೇಶ' : 'Purpose'}
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-gray-800 mt-1">
                        {language === 'kn' ? analysisResult.analysis?.purpose?.kn : analysisResult.analysis?.purpose?.en || 'Crop nutrition & protection'}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                      <span className="text-[11px] font-semibold text-gray-500 uppercase">
                        {language === 'kn' ? 'ಸಿಂಪಡಣೆ / ಬಳಕೆ ವಿಧಾನ' : 'Application Method'}
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-gray-800 mt-1">
                        {language === 'kn' ? analysisResult.usage?.applicationMethod?.kn : analysisResult.usage?.applicationMethod?.en || 'Foliar Spray / Basal Application'}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                      <span className="text-[11px] font-semibold text-gray-500 uppercase">
                        {language === 'kn' ? 'ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣ' : 'Verified Dosage'}
                      </span>
                      <p className="text-xs sm:text-sm font-bold text-green-800 mt-1">
                        {analysisResult.usage?.dosage || (language === 'kn' ? 'ಲೇಬಲ್ ಪರಿಶೀಲಿಸಿ' : 'Follow Label')}
                      </p>
                      {analysisResult.usage?.dosageSource && (
                        <span className="text-[10px] text-gray-400 block mt-0.5">
                          Source: {analysisResult.usage.dosageSource}
                        </span>
                      )}
                    </div>

                    <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                      <span className="text-[11px] font-semibold text-gray-500 uppercase">
                        {language === 'kn' ? 'ಸಮಯ ಮತ್ತು ಆವರ್ತನ' : 'Timing & Frequency'}
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-gray-800 mt-1">
                        {language === 'kn' ? analysisResult.usage?.timing?.kn : analysisResult.usage?.timing?.en || 'Early morning or late afternoon'}
                      </p>
                    </div>
                  </div>
                </section>

                {/* SECTION 4: RECOMMENDATIONS & ORGANIC ALTERNATIVES */}
                <section className="space-y-4 pb-6 border-b border-gray-200">
                  <h3 className="text-sm font-extrabold text-green-900 uppercase tracking-wider flex items-center gap-2">
                    <SparklesIcon className="w-5 h-5 text-green-600" />
                    <span>{t('scanner.section4Title')}</span>
                  </h3>
                  {analysisResult.recommendations && analysisResult.recommendations.length > 0 && (
                    <div className="p-4 rounded-2xl bg-green-50/70 border border-green-200 space-y-2">
                      <ul className="space-y-2 text-xs sm:text-sm text-green-950">
                        {analysisResult.recommendations.map((rec, rIdx) => (
                          <li key={rIdx} className="flex items-start gap-2">
                            <span className="text-green-600 font-bold">✓</span>
                            <span>{language === 'kn' ? rec.kn || rec.en : rec.en || rec.kn}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>

                {/* SECTION 5: SAFETY, PRECAUTIONS & SCIENTIFIC LIMITATIONS */}
                <section className="space-y-4 pb-6 border-b border-gray-200">
                  <h3 className="text-sm font-extrabold text-amber-900 uppercase tracking-wider flex items-center gap-2">
                    <ShieldExclamationIcon className="w-5 h-5 text-amber-600" />
                    <span>{t('scanner.section5Title')}</span>
                  </h3>

                  {/* Mandatory Soil Scientific Limitation Box */}
                  {analysisResult.category === 'SOIL' && (
                    <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                        <ExclamationTriangleIcon className="w-4 h-4 text-amber-600 flex-shrink-0" />
                        <span>{language === 'kn' ? 'ವೈಜ್ಞಾನಿಕ ಮಿತಿ (Scientific Limitation):' : 'Mandatory Scientific Limitation:'}</span>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed">
                        {t('scanner.soilLimitationBanner')}
                      </p>
                    </div>
                  )}

                  {/* Seed Certification Disclaimer */}
                  {analysisResult.category === 'SEED' && (
                    <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 text-purple-950 space-y-1">
                      <p className="text-xs sm:text-sm leading-relaxed">
                        {t('scanner.seedLimitationBanner')}
                      </p>
                    </div>
                  )}

                  {/* General Precautions */}
                  {analysisResult.precautions && analysisResult.precautions.length > 0 && (
                    <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-2">
                      <span className="text-xs font-bold text-gray-700 uppercase">
                        {language === 'kn' ? 'ಸುರಕ್ಷತಾ ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು & PPE' : 'Protective Measures & Precautions'}
                      </span>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-gray-800">
                        {analysisResult.precautions.map((prec, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2">
                            <span className="text-amber-500 font-bold">⚠️</span>
                            <span>{language === 'kn' ? prec.kn || prec.en : prec.en || prec.kn}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>

                {/* SECTION 6: FOLLOW-UP QUESTIONS (Direct Bridge to AI Assistant) */}
                <section className="space-y-3 pt-2">
                  <h3 className="text-sm font-extrabold text-green-900 uppercase tracking-wider flex items-center gap-2">
                    <ChatBubbleLeftRightIcon className="w-5 h-5 text-green-600" />
                    <span>{t('scanner.section6Title')}</span>
                  </h3>
                  <p className="text-xs text-gray-500">
                    {language === 'kn'
                      ? 'ಈ ಫಲಿತಾಂಶದ ಬಗ್ಗೆ AI ಕೃಷಿ ಮಿತ್ರನಿಗೆ ನೇರವಾಗಿ ಪ್ರಶ್ನೆ ಕೇಳಲು ಕೆಳಗಿನ ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ:'
                      : 'Click any suggested inquiry below to ask the AI Farmer Assistant with this scan context:'}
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
                </section>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
