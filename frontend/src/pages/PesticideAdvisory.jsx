import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import VoiceButton from '../components/VoiceButton';
import LoadingSpinner from '../components/LoadingSpinner';
import { apiFetch } from '../config/api';
import {
  ChevronRightIcon,
  ArrowLeftIcon,
  ArrowPathIcon,
  MagnifyingGlassIcon,
  PhotoIcon,
  CameraIcon,
  DocumentTextIcon,
  BugAntIcon,
  SparklesIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ShieldExclamationIcon,
  PrinterIcon,
  ChatBubbleLeftRightIcon,
  XMarkIcon,
  BeakerIcon,
  InformationCircleIcon,
  CalendarIcon,
  WrenchScrewdriverIcon
} from '@heroicons/react/24/outline';

const CROP_CATEGORIES = [
  { id: 'all', en: 'All Crops (75+)', kn: 'ಎಲ್ಲಾ ಬೆಳೆಗಳು (75+)', icon: '🌾' },
  { id: 'cereals', en: 'Cereals & Millets', kn: 'ಧಾನ್ಯ & ಸಿರಿಧಾನ್ಯ', icon: '🌾' },
  { id: 'pulses', en: 'Pulses', kn: 'ದ್ವಿದಳ ಧಾನ್ಯಗಳು', icon: '🫘' },
  { id: 'commercial', en: 'Commercial Crops', kn: 'ವಾಣಿಜ್ಯ ಬೆಳೆಗಳು', icon: '💰' },
  { id: 'vegetables', en: 'Vegetables', kn: 'ತರಕಾರಿಗಳು', icon: '🍅' },
  { id: 'fruits', en: 'Fruits', kn: 'ಹಣ್ಣುಗಳು', icon: '🥭' },
  { id: 'oilseeds', en: 'Oilseeds', kn: 'ಎಣ್ಣೆಕಾಳುಗಳು', icon: '🌻' },
  { id: 'spices', en: 'Spices', kn: 'ಸಾಂಬಾರ ಬೆಳೆಗಳು', icon: '🌶️' },
  { id: 'plantation', en: 'Plantation Crops', kn: 'ತೋಟಗಾರಿಕೆ ಬೆಳೆಗಳು', icon: '🌴' }
];

const GROWTH_STAGES = [
  { id: 'seedling', en: 'Seedling / Nursery', kn: 'ಸಸಿ / ನರ್ಸರಿ ಹಂತ', icon: '🌱', desc: { en: 'Germination to early seedling establishment', kn: 'ಮೊಳಕೆ ಮತ್ತು ಆರಂಭಿಕ ಸಸಿ ಬೆಳವಣಿಗೆ' } },
  { id: 'vegetative', en: 'Vegetative Growth / Tillering', kn: 'ಸಸ್ಯ ಬೆಳವಣಿಗೆ / ಕವಲೊಡೆಯುವಿಕೆ', icon: '🌿', desc: { en: 'Active leaf canopy and shoot development', kn: 'ಕವಲೊಡೆಯುವ ಮತ್ತು ಎಲೆಗಳ ಬೆಳವಣಿಗೆ' } },
  { id: 'flowering', en: 'Flowering / Bloom', kn: 'ಹೂ ಬಿಡುವ ಹಂತ', icon: '🌸', desc: { en: 'Bud formation and flower bloom', kn: 'ಹೂ ಮತ್ತು ಪರಾಗಸ್ಪರ್ಶ ಹಂತ' } },
  { id: 'fruiting', en: 'Fruiting / Pod Formation', kn: 'ಕಾಯಿ / ಕಾಳು ಕಟ್ಟುವ ಹಂತ', icon: '🍈', desc: { en: 'Fruit set, boll or pod expansion', kn: 'ಕಾಯಿ ಮತ್ತು ಕಾಳು ತುಂಬುವ ಹಂತ' } },
  { id: 'maturity', en: 'Maturity / Ripening', kn: 'ಬಲಿಯುವ / ಪಕ್ವತೆಯ ಹಂತ', icon: '🌾', desc: { en: 'Crop ripening and grain hardening', kn: 'ಕಾಳು ಗಟ್ಟಿಯಾಗುವ ಮತ್ತು ಪಕ್ವ ಹಂತ' } },
  { id: 'harvest', en: 'Harvest / Post-Harvest', kn: 'ಕೊಯ್ಲು ಹಂತ', icon: '🧺', desc: { en: 'Harvest time and post-harvest storage', kn: 'ಕೊಯ್ಲು ಮತ್ತು ಸಂರಕ್ಷಣೆ' } }
];

const PROBLEM_CATEGORIES = [
  { id: 'all', en: 'All Problems', kn: 'ಎಲ್ಲಾ ಸಮಸ್ಯೆಗಳು', icon: '🔍' },
  { id: 'pest', en: 'Insect Pests', kn: 'ಕೀಟ ಬಾಧೆ', icon: '🐛' },
  { id: 'mite', en: 'Mites & Nematodes', kn: 'ನುಸಿ ಮತ್ತು ನೆಮಟೋಡ್', icon: '🕷️' },
  { id: 'disease', en: 'Plant Diseases (Fungal/Bacterial/Viral)', kn: 'ಸಸ್ಯ ರೋಗಗಳು', icon: '🍂' },
  { id: 'nutrient', en: 'Nutrient Deficiencies', kn: 'ಪೋಷಕಾಂಶ ಕೊರತೆ', icon: '🧪' },
  { id: 'weed', en: 'Weed Infestations', kn: 'ಕಳೆ ಸಮಸ್ಯೆ', icon: '🌿' },
  { id: 'environmental', en: 'Environmental & Water Stress', kn: 'ಪರಿಸರ / ನೀರಿನ ಒತ್ತಡ', icon: '☀️' },
  { id: 'other', en: 'Other / Not Sure', kn: 'ಇತರೆ / ಅಪರಿಚಿತ', icon: '❓' }
];

const KARNATAKA_DISTRICTS = [
  'Bagalkote', 'Ballari', 'Belagavi', 'Bengaluru Rural', 'Bengaluru Urban',
  'Bidar', 'Chamarajanagara', 'Chikkaballapura', 'Chikkamagaluru', 'Chitradurga',
  'Dakshina Kannada', 'Davanagere', 'Dharwad', 'Gadag', 'Hassan',
  'Haveri', 'Kalaburagi', 'Kodagu', 'Kolar', 'Koppal',
  'Mandya', 'Mysuru', 'Raichur', 'Ramanagara', 'Shivamogga',
  'Tumakuru', 'Udupi', 'Uttara Kannada', 'Vijayanagara', 'Vijayapura', 'Yadgir'
];

const QUICK_SYMPTOMS = [
  { en: 'Yellow spots with brown concentric rings on leaves', kn: 'ಎಲೆಗಳ ಮೇಲೆ ಕಂದು ವೃತ್ತಾಕಾರದ ಹಳದಿ ಚುಕ್ಕೆಗಳು' },
  { en: 'Leaves curling upwards and stunted growth', kn: 'ಎಲೆಗಳು ಮೇಲ್ಮುಖವಾಗಿ ಮುದುರಿಕೊಳ್ಳುವುದು ಮತ್ತು ಬೆಳವಣಿಗೆ ಕುಂಠಿತ' },
  { en: 'Circular holes in fruits with caterpillar frass', kn: 'ಕಾಯಿಗಳಲ್ಲಿ ದುಂಡಗಿನ ರಂಧ್ರಗಳು ಮತ್ತು ಹುಳುವಿನ ಹಿಕ್ಕೆ' },
  { en: 'Drying central shoot (dead heart) in tillers', kn: 'ಸಸ್ಯದ ಸುಳಿ ಒಣಗಿ ಸಾಯುವುದು (ಡೆಡ್ ಹಾರ್ಟ್)' },
  { en: 'Tiny white or green sucking insects under leaf surface', kn: 'ಎಲೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ಸಣ್ಣ ಬಿಳಿ ಅಥವಾ ಹಸಿರು ಕೀಟಗಳು' },
  { en: 'Ash-colored spindle-shaped lesions on leaves', kn: 'ಎಲೆಗಳ ಮೇಲೆ ಬೂದಿ ಬಣ್ಣದ ಕಣ್ಣಿನಾಕಾರದ ಮಚ್ಚೆಗಳು' }
];

export default function PesticideAdvisory() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  // 7-Step Workflow State (1 to 7)
  const [step, setStep] = useState(1);

  // Crop Catalog State
  const [crops, setCrops] = useState([]);
  const [cropsLoading, setCropsLoading] = useState(true);
  const [cropSearch, setCropSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedCrop, setSelectedCrop] = useState(null);

  // Growth Stage State (Step 3)
  const [cropStage, setCropStage] = useState('vegetative');

  // Problem Category State (Step 4)
  const [problemCategory, setProblemCategory] = useState('all');

  // Filtered Problems State (Step 5)
  const [cropProblems, setCropProblems] = useState([]);
  const [problemsLoading, setProblemsLoading] = useState(false);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [problemStageMode, setProblemStageMode] = useState('current'); // 'current' | 'all'
  const [problemSearch, setProblemSearch] = useState('');
  const [otherStageProblems, setOtherStageProblems] = useState([]);
  const [totalCropProblemsCount, setTotalCropProblemsCount] = useState(0);

  // Diagnosis Method & Inputs (Step 6)
  const [diagnosisMethod, setDiagnosisMethod] = useState('picked_problem'); // 'picked_problem' | 'photo' | 'symptoms' | 'camera'
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [symptomsText, setSymptomsText] = useState('');
  const [severity, setSeverity] = useState('moderate');
  const [duration, setDuration] = useState('1-2 weeks');
  const [farmingPreference, setFarmingPreference] = useState('ipm_preferred');
  const [district, setDistrict] = useState('Mandya');

  // Analysis Result State (Step 7)
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [analysisError, setAnalysisError] = useState(null);
  const [activeResultTab, setActiveResultTab] = useState('organic'); // 'organic' | 'chemical' | 'ipm' | 'safety'

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const reportRef = useRef(null);

  // Helper for localized strings
  const val = (obj, fallback = '') => {
    if (!obj) return fallback;
    if (typeof obj === 'string') return obj;
    if (typeof obj === 'object') {
      return obj[language] || obj.en || fallback;
    }
    return fallback;
  };

  // Load all crops from API on mount
  useEffect(() => {
    let isMounted = true;
    async function loadCrops() {
      try {
        setCropsLoading(true);
        const res = await apiFetch('/api/pesticides/crops');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (isMounted && json.data && Array.isArray(json.data)) {
          setCrops(json.data);
        }
      } catch (err) {
        console.warn('Failed to fetch /api/pesticides/crops, will fallback to /api/crops:', err);
        try {
          const fallbackRes = await fetch('/api/crops');
          const fallbackJson = await fallbackRes.json();
          if (isMounted && fallbackJson.data) {
            setCrops(fallbackJson.data);
          }
        } catch (e2) {
          console.error('All crop fetches failed:', e2);
        }
      } finally {
        if (isMounted) setCropsLoading(false);
      }
    }
    loadCrops();
    return () => { isMounted = false; };
  }, []);

  // Fetch crop problems whenever selectedCrop, cropStage, problemCategory, problemStageMode, or problemSearch changes
  useEffect(() => {
    if (!selectedCrop) return;
    let isMounted = true;

    async function loadCropProblems() {
      try {
        setProblemsLoading(true);
        const queryParams = new URLSearchParams();
        if (problemStageMode === 'all') {
          queryParams.set('stageMode', 'all');
        } else if (cropStage) {
          queryParams.set('stage', cropStage);
        }
        if (problemCategory && problemCategory !== 'all') queryParams.set('type', problemCategory);
        if (problemSearch.trim()) queryParams.set('q', problemSearch.trim());

        const res = await apiFetch(`/api/pesticides/crops/${selectedCrop.id}/problems?${queryParams.toString()}`);

        if (res.ok) {
          const json = await res.json();
          if (isMounted) {
            setCropProblems(json.problems || []);
            setOtherStageProblems(json.otherStageProblems || []);
            setTotalCropProblemsCount(json.totalCropProblems || json.count || (json.problems ? json.problems.length : 0));
          }
        }
      } catch (err) {
        console.warn('Failed to fetch crop problems:', err);
      } finally {
        if (isMounted) setProblemsLoading(false);
      }
    }

    loadCropProblems();
    return () => { isMounted = false; };
  }, [selectedCrop, cropStage, problemCategory, problemStageMode, problemSearch]);

  // Filter crops for selector grid
  const filteredCrops = useMemo(() => {
    const q = cropSearch.trim().toLowerCase();
    return crops.filter(c => {
      // Category filter
      if (activeCategory !== 'all') {
        const cat = (c.category || '').toLowerCase();
        if (activeCategory === 'cereals' && cat !== 'cereals' && cat !== 'millets') return false;
        if (activeCategory === 'spices' && cat !== 'spices') return false;
        if (activeCategory === 'plantation' && cat !== 'plantation' && !['coconut', 'arecanut', 'coffee', 'tea', 'rubber'].includes(c.id)) return false;
        if (activeCategory !== 'cereals' && activeCategory !== 'spices' && activeCategory !== 'plantation' && cat !== activeCategory) return false;
      }
      // Search term
      if (q) {
        const enName = (c.name?.en || c.en || '').toLowerCase();
        const knName = (c.name?.kn || c.kn || '').toLowerCase();
        const sciName = (c.scientificName || '').toLowerCase();
        return enName.includes(q) || knName.includes(q) || sciName.includes(q) || c.id.includes(q);
      }
      return true;
    });
  }, [crops, cropSearch, activeCategory]);

  // Handle Image File selection
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert(language === 'kn' ? 'ಚಿತ್ರದ ಗಾತ್ರವು 10MB ಗಿಂತ ಕಡಿಮೆಯಿರಬೇಕು.' : 'Image size must be less than 10MB.');
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  // Execute Analysis / Generate Advisory Report
  const handleGenerateReport = async (overrideProblem = null) => {
    if (!selectedCrop) return;
    setAnalyzing(true);
    setAnalysisError(null);

    const activeProb = overrideProblem || selectedProblem;

    // If custom image or symptoms are present, use /analyze
    const hasCustomInput = (diagnosisMethod === 'photo' || diagnosisMethod === 'camera') && imagePreview;
    const hasCustomSymptoms = (diagnosisMethod === 'symptoms') && symptomsText.trim();

    try {
      let res;
      if (hasCustomInput || hasCustomSymptoms) {
        const payload = {
          cropId: selectedCrop.id,
          image: imagePreview || null,
          symptoms: symptomsText || null,
          pestName: activeProb ? val(activeProb.name) : null,
          cropStage,
          severity,
          duration,
          farmingPreference,
          district,
          language
        };

        res = await apiFetch('/api/pesticides/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        // Direct structured advisory report
        const payload = {
          cropId: selectedCrop.id,
          problemId: activeProb ? activeProb.id : null,
          growthStage: cropStage,
          severity,
          farmingPreference,
          district,
          language
        };

        res = await apiFetch('/api/pesticides/advisory', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      const json = await res.json();
      if (!res.ok || json.success === false) {
        throw new Error(json.message || 'Pest diagnostic analysis could not be completed.');
      }

      setAnalysisResult(json);
      setStep(7);
      setActiveResultTab('organic');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('Analysis execution failed:', err);
      setAnalysisError(err.message || 'Failed to analyze pest. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  // Quick select problem and immediately generate report
  const handleQuickAdvisory = (problem) => {
    setSelectedProblem(problem);
    handleGenerateReport(problem);
  };

  // Voice narration text
  const voiceSummary = analysisResult
    ? `${val(selectedCrop?.name)}. ${val(analysisResult.pestIdentification?.name)}. ${val(analysisResult.bestRecommendation?.verdict)}. ${val(analysisResult.bestRecommendation?.reasoning)}`
    : '';

  // Stepper labels
  const stepsList = [
    { num: 1, label: t('pesticide.step1Title') || (language === 'kn' ? '೧. ವರ್ಗ' : '1. Category') },
    { num: 2, label: t('pesticide.step2Title') || (language === 'kn' ? '೨. ಬೆಳೆ' : '2. Crop') },
    { num: 3, label: t('pesticide.step3Title') || (language === 'kn' ? '೩. ಹಂತ' : '3. Stage') },
    { num: 4, label: t('pesticide.step4Title') || (language === 'kn' ? '೪. ಸಮಸ್ಯೆ ವಿಧ' : '4. Type') },
    { num: 5, label: t('pesticide.step5Title') || (language === 'kn' ? '೫. ಸಮಸ್ಯೆಗಳು' : '5. Problems') },
    { num: 6, label: t('pesticide.step6Title') || (language === 'kn' ? '೬. ರೋಗ ಪತ್ತೆ' : '6. Diagnosis') },
    { num: 7, label: t('pesticide.step7Title') || (language === 'kn' ? '೭. ವರದಿ' : '7. Report') },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-slate-50 to-green-50/20 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-3 tracking-wide">
            <span>🛡️</span>
            <span>{language === 'kn' ? 'ಸಮಗ್ರ ಸಸ್ಯ ಸಂರಕ್ಷಣೆ ಮತ್ತು ಕೀಟ ನಿರ್ವಹಣೆ' : 'Integrated Plant Protection & Pest Management'}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
            <span>CIBRC & ICAR Certified</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            🧪 {t('pesticide.title') || (language === 'kn' ? 'AI ಕೀಟನಾಶಕ ಸಲಹೆ ಮತ್ತು ಕೀಟ ವಿಶ್ಲೇಷಣೆ ವ್ಯವಸ್ಥೆ' : 'AI Pesticide Advisory & Pest Analysis System')}
          </h1>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto text-xs sm:text-sm leading-relaxed">
            {t('pesticide.subtitle') || (language === 'kn'
              ? 'ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ಕೀಟ ಪತ್ತೆ, ಪ್ರಥಮ ಆದ್ಯತೆಯ ಸಾವಯವ ಪರಿಹಾರಗಳು ಮತ್ತು ಸುರಕ್ಷಿತ ಕೀಟನಾಶಕ ನಿರ್ವಹಣೆ'
              : 'Intelligent pest identification, organic-first treatments, and safe chemical management')}
          </p>
        </div>

        {/* 7-Step Wizard Stepper */}
        <div className="bg-white rounded-2xl p-3 sm:p-4 border border-gray-100 shadow-sm mb-6 overflow-x-auto scrollbar-thin">
          <div className="flex items-center justify-between min-w-[620px] gap-1 sm:gap-2">
            {stepsList.map((st, idx) => {
              const isCurrent = step === st.num;
              const isCompleted = step > st.num;
              const canClick = isCompleted || (st.num <= 5 && selectedCrop);

              return (
                <React.Fragment key={st.num}>
                  <button
                    type="button"
                    disabled={!canClick && !isCurrent}
                    onClick={() => { if (canClick) setStep(st.num); }}
                    className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                      isCurrent
                        ? 'bg-green-700 text-white shadow-sm scale-105'
                        : isCompleted
                        ? 'bg-green-50 text-green-800 hover:bg-green-100 cursor-pointer'
                        : 'bg-gray-50 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-black ${
                      isCurrent ? 'bg-white text-green-800' : isCompleted ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {isCompleted ? '✓' : st.num}
                    </span>
                    <span className="whitespace-nowrap">{st.label}</span>
                  </button>
                  {idx < stepsList.length - 1 && (
                    <div className={`h-0.5 flex-1 min-w-[12px] rounded ${step > idx + 1 ? 'bg-green-600' : 'bg-gray-200'}`} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Selected Context Breadcrumb Bar (When crop is selected) */}
        {selectedCrop && step > 2 && (
          <div className="bg-emerald-900 text-white rounded-2xl p-4 shadow-sm mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-3xl p-1.5 bg-white/10 rounded-xl">{selectedCrop.emoji || '🌾'}</span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-lime-300">{val(selectedCrop.name)}</span>
                  <span className="text-[11px] text-emerald-200 italic">({selectedCrop.scientificName})</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 mt-0.5 text-[11px] text-green-100">
                  <span className="bg-white/15 px-2 py-0.5 rounded-md">
                    🌱 {GROWTH_STAGES.find(s => s.id === cropStage)?.[language === 'kn' ? 'kn' : 'en'] || cropStage}
                  </span>
                  {selectedProblem && (
                    <span className="bg-lime-400/20 text-lime-200 px-2 py-0.5 rounded-md font-semibold">
                      🐛 {val(selectedProblem.name)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold backdrop-blur transition flex items-center gap-1"
              >
                <ArrowLeftIcon className="w-3.5 h-3.5" />
                <span>{language === 'kn' ? 'ಬೆಳೆ ಬದಲಾಯಿಸಿ' : 'Change Crop'}</span>
              </button>
            </div>
          </div>
        )}

        {/* ========================================================
            STEP 1: SELECT CROP CATEGORY
           ======================================================== */}
        {step === 1 && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">
            <div className="text-center sm:text-left">
              <span className="text-xs font-black uppercase tracking-wider text-green-700 bg-green-50 px-3 py-1 rounded-full">
                {language === 'kn' ? 'ಹಂತ ೧ / ೭' : 'Step 1 of 7'}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 mt-2">
                {language === 'kn' ? 'ಬೆಳೆ ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ' : 'Select Crop Category'}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {language === 'kn'
                  ? 'ನಿಮ್ಮ ಜಮೀನಿನ ಬೆಳೆ ಯಾವ ವರ್ಗಕ್ಕೆ ಸೇರಿದೆ ಎಂಬುದನ್ನು ಆಯ್ಕೆಮಾಡಿ (75+ ಬೆಳೆಗಳು ಲಭ್ಯ)'
                  : 'Choose the agricultural category of your crop (75+ crops available)'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {CROP_CATEGORIES.map((cat) => {
                const count = cat.id === 'all'
                  ? crops.length
                  : crops.filter(c => {
                      const cCat = (c.category || '').toLowerCase();
                      if (cat.id === 'cereals') return cCat === 'cereals' || cCat === 'millets';
                      if (cat.id === 'spices') return cCat === 'spices';
                      if (cat.id === 'plantation') return cCat === 'plantation' || ['coconut', 'arecanut', 'coffee', 'tea', 'rubber'].includes(c.id);
                      return cCat === cat.id;
                    }).length;

                return (
                  <div
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setStep(2);
                    }}
                    className="p-5 rounded-2xl border border-gray-100 bg-white hover:border-green-500 hover:bg-green-50/30 hover:shadow-md cursor-pointer transition group flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="text-3xl p-2.5 rounded-2xl bg-gray-50 group-hover:bg-green-100 group-hover:scale-110 transition">
                        {cat.icon}
                      </span>
                      <div>
                        <h3 className="font-bold text-sm sm:text-base text-gray-900 group-hover:text-green-800">
                          {language === 'kn' ? cat.kn : cat.en}
                        </h3>
                        <span className="text-xs text-gray-400 font-medium">
                          {count > 0 ? `${count} ${language === 'kn' ? 'ಬೆಳೆಗಳು' : 'Crops'}` : (language === 'kn' ? 'ಬೆಳೆಗಳು' : 'Crops')}
                        </span>
                      </div>
                    </div>
                    <ChevronRightIcon className="w-5 h-5 text-gray-300 group-hover:text-green-600 group-hover:translate-x-1 transition" />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================================
            STEP 2: SELECT CROP
           ======================================================== */}
        {step === 2 && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-green-700 bg-green-50 px-3 py-1 rounded-full">
                  {language === 'kn' ? 'ಹಂತ ೨ / ೭' : 'Step 2 of 7'}
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-gray-900 mt-2">
                  {t('pesticide.selectCropTitle') || (language === 'kn' ? 'ನಿಮ್ಮ ಬೆಳೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ' : 'Select Your Crop')}
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  {language === 'kn' ? '75+ ಕೃಷಿ ಬೆಳೆಗಳಿಂದ ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಹುಡುಕಿ' : 'Choose from 75+ Indian crops or search by name'}
                </p>
              </div>

              {/* Crop Search Bar */}
              <div className="relative w-full sm:w-80">
                <MagnifyingGlassIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={cropSearch}
                  onChange={(e) => setCropSearch(e.target.value)}
                  placeholder={t('pesticide.searchCropPlaceholder') || (language === 'kn' ? 'ಬೆಳೆ ಹುಡುಕಿ (ಉದಾ: ಭತ್ತ, ಟೊಮೇಟೊ)...' : 'Search any crop (e.g. Rice, Tomato)...')}
                  className="w-full pl-9 pr-8 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-gray-50/60 focus:bg-white focus:ring-2 focus:ring-green-500 focus:outline-none transition"
                />
                {cropSearch && (
                  <button onClick={() => setCropSearch('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    <XMarkIcon className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Horizontal Pills */}
            <div className="overflow-x-auto pb-2 scrollbar-thin">
              <div className="flex items-center gap-2 min-w-max">
                {CROP_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                        isActive
                          ? 'bg-green-700 text-white shadow-sm'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      }`}
                    >
                      <span>{cat.icon}</span>
                      <span>{language === 'kn' ? cat.kn : cat.en}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Crops Grid */}
            {cropsLoading ? (
              <div className="py-16 text-center">
                <LoadingSpinner />
                <p className="text-xs text-gray-500 mt-2">{language === 'kn' ? 'ಬೆಳೆಗಳ ಪಟ್ಟಿ ಲೋಡ್ ಆಗುತ್ತಿದೆ...' : 'Loading crops catalog...'}</p>
              </div>
            ) : filteredCrops.length === 0 ? (
              <div className="py-12 text-center text-gray-500">
                <span className="text-4xl block mb-2">🔍</span>
                <p className="font-semibold text-sm">{language === 'kn' ? 'ಯಾವುದೇ ಬೆಳೆ ಕಂಡುಬಂದಿಲ್ಲ' : 'No crops found matching search'}</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 max-h-[520px] overflow-y-auto pr-1">
                {filteredCrops.map((crop) => {
                  const cropName = val(crop.name);
                  const isSelected = selectedCrop?.id === crop.id;

                  return (
                    <div
                      key={crop.id}
                      onClick={() => {
                        setSelectedCrop(crop);
                        setSelectedProblem(null);
                        setCropStage('vegetative');
                        setProblemCategory('all');
                        setStep(3);
                      }}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition-all duration-200 flex flex-col items-center text-center group hover:shadow-md hover:-translate-y-0.5 ${
                        isSelected
                          ? 'border-green-600 bg-green-50/80 ring-2 ring-green-500'
                          : 'border-gray-100 bg-white hover:border-green-300 hover:bg-green-50/30'
                      }`}
                    >
                      <span className="text-3xl mb-2 group-hover:scale-110 transition-transform">{crop.emoji || '🌱'}</span>
                      <h4 className="font-bold text-xs sm:text-sm text-gray-900 group-hover:text-green-800 line-clamp-1">
                        {cropName}
                      </h4>
                      {crop.scientificName && (
                        <span className="text-[10px] text-gray-400 italic line-clamp-1 mt-0.5">
                          {crop.scientificName}
                        </span>
                      )}
                      <div className="mt-2 flex items-center gap-1 text-[10px] text-emerald-800 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">
                        <span>🐛</span>
                        <span>{crop.problemsCount || crop.commonPests?.length || 4} {language === 'kn' ? 'ಸಮಸ್ಯೆಗಳು' : 'Issues'}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ========================================================
            STEP 3: SELECT CROP GROWTH STAGE
           ======================================================== */}
        {step === 3 && selectedCrop && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-green-700 bg-green-50 px-3 py-1 rounded-full">
                {language === 'kn' ? 'ಹಂತ ೩ / ೭' : 'Step 3 of 7'}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 mt-2">
                {language === 'kn' ? 'ಬೆಳೆಯ ಪ್ರಸ್ತುತ ಬೆಳವಣಿಗೆ ಹಂತವನ್ನು ಆಯ್ಕೆಮಾಡಿ' : 'Select Crop Growth Stage'}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {language === 'kn'
                  ? `${val(selectedCrop.name)} ಬೆಳೆಯು ಪ್ರಸ್ತುತ ಯಾವ ಹಂತದಲ್ಲಿದೆ? ಕೀಟಗಳು ಹಂತಕ್ಕೆ ತಕ್ಕಂತೆ ಭಿನ್ನವಾಗಿರುತ್ತವೆ.`
                  : `What growth stage is your ${val(selectedCrop.name)} currently in? Susceptibility varies by stage.`}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {GROWTH_STAGES.map((stg) => {
                const isSelected = cropStage === stg.id;
                return (
                  <div
                    key={stg.id}
                    onClick={() => {
                      setCropStage(stg.id);
                      setStep(4);
                    }}
                    className={`p-5 rounded-2xl border cursor-pointer transition-all duration-200 flex flex-col justify-between group hover:shadow-md ${
                      isSelected
                        ? 'border-green-600 bg-green-50/80 ring-2 ring-green-500'
                        : 'border-gray-200 bg-white hover:border-green-400 hover:bg-green-50/20'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-3xl p-2 rounded-xl bg-gray-50 group-hover:bg-green-100 transition">
                        {stg.icon}
                      </span>
                      <div>
                        <h3 className="font-bold text-sm sm:text-base text-gray-900 group-hover:text-green-800">
                          {language === 'kn' ? stg.kn : stg.en}
                        </h3>
                        <span className="text-[11px] text-gray-500 block">
                          {val(stg.desc)}
                        </span>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-green-700">
                      <span>{isSelected ? '✓ ' + (language === 'kn' ? 'ಆಯ್ಕೆಯಾಗಿದೆ' : 'Selected') : (language === 'kn' ? 'ಆಯ್ಕೆ ಮಾಡಿ' : 'Select Stage')}</span>
                      <ChevronRightIcon className="w-4 h-4 text-green-600 group-hover:translate-x-1 transition" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================================
            STEP 4: SELECT PROBLEM CATEGORY
           ======================================================== */}
        {step === 4 && selectedCrop && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-green-700 bg-green-50 px-3 py-1 rounded-full">
                {language === 'kn' ? 'ಹಂತ ೪ / ೭' : 'Step 4 of 7'}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 mt-2">
                {language === 'kn' ? 'ಸಮಸ್ಯೆಯ ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ' : 'Select Problem Category'}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {language === 'kn'
                  ? 'ಬೆಳೆಯಲ್ಲಿ ಕಂಡುಬರುವ ಸಮಸ್ಯೆಯ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ (ಕೀಟ, ರೋಗ, ಪೋಷಕಾಂಶ ಕೊರತೆ, ಇತ್ಯಾದಿ):'
                  : 'Filter by problem type (Insect pest, plant disease, nutrient deficiency, etc.):'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
              {PROBLEM_CATEGORIES.map((prob) => {
                const isSelected = problemCategory === prob.id;
                return (
                  <div
                    key={prob.id}
                    onClick={() => {
                      setProblemCategory(prob.id);
                      setStep(5);
                    }}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 flex items-center justify-between group hover:shadow-md ${
                      isSelected
                        ? 'border-green-600 bg-green-50/80 ring-2 ring-green-500'
                        : 'border-gray-200 bg-white hover:border-green-400 hover:bg-green-50/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl p-2 rounded-xl bg-gray-50 group-hover:bg-green-100 transition">
                        {prob.icon}
                      </span>
                      <div>
                        <h4 className="font-bold text-xs sm:text-sm text-gray-900 group-hover:text-green-800">
                          {language === 'kn' ? prob.kn : prob.en}
                        </h4>
                      </div>
                    </div>
                    <ChevronRightIcon className="w-4 h-4 text-gray-300 group-hover:text-green-600 group-hover:translate-x-1 transition" />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================================
            STEP 5: FILTERED CROP PROBLEMS LIST
           ======================================================== */}
        {step === 5 && selectedCrop && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-green-700 bg-green-50 px-3 py-1 rounded-full">
                  {language === 'kn' ? 'ಹಂತ ೫ / ೭' : 'Step 5 of 7'}
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-gray-900 mt-2">
                  {language === 'kn' ? `${val(selectedCrop.name)} - ಬೆಳೆಯ ಕೀಟ & ರೋಗಗಳ ಪಟ್ಟಿ` : `Identified Problems for ${val(selectedCrop.name)}`}
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  {problemStageMode === 'current'
                    ? (language === 'kn'
                        ? `ಪ್ರಸ್ತುತ ಹಂತ (${cropStage})ಕ್ಕೆ ಸೀಮಿತವಾದ ಅಧಿಕೃತ ಕೀಟ & ರೋಗಗಳು (${cropProblems.length})`
                        : `Showing verified problems susceptible at ${cropStage} stage (${cropProblems.length})`)
                    : (language === 'kn'
                        ? `ಈ ಬೆಳೆಯ ಎಲ್ಲಾ ಹಂತಗಳ ಒಟ್ಟು ಕೀಟ & ರೋಗಗಳು (${cropProblems.length})`
                        : `Showing all known problems across all growth stages (${cropProblems.length})`)}
                </p>
              </div>

              {/* Action to proceed with photo / camera instead */}
              <button
                type="button"
                onClick={() => {
                  setDiagnosisMethod('photo');
                  setStep(6);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-xs font-bold transition flex items-center gap-2 border border-emerald-200"
              >
                <CameraIcon className="w-4 h-4" />
                <span>{language === 'kn' ? 'ಫೋಟೋ ತೆಗೆದು AI ಪತ್ತೆ ಮಾಡಿ' : 'Upload Photo / Camera'}</span>
              </button>
            </div>

            {/* Filter & Search Toolbar */}
            <div className="bg-gray-50/80 p-4 rounded-2xl border border-gray-100 space-y-3">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {/* Search Box */}
                <div className="relative flex-1">
                  <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={problemSearch}
                    onChange={(e) => setProblemSearch(e.target.value)}
                    placeholder={language === 'kn' ? "ಕೀಟ / ರೋಗದ ಹೆಸರು, ಲಕ್ಷಣ ಹುಡುಕಿ..." : "Search problems by name, symptoms or scientific name..."}
                    className="w-full pl-10 pr-9 py-2 rounded-xl bg-white border border-gray-200 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 shadow-sm"
                  />
                  {problemSearch && (
                    <button
                      type="button"
                      onClick={() => setProblemSearch('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <XMarkIcon className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Stage Mode Toggle Buttons */}
                <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
                  <button
                    type="button"
                    onClick={() => setProblemStageMode('current')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                      problemStageMode === 'current'
                        ? 'bg-green-700 text-white shadow-sm'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <span>🎯</span>
                    <span>{language === 'kn' ? `ಪ್ರಸ್ತುತ ಹಂತ (${cropStage})` : `Current Stage (${cropStage})`}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setProblemStageMode('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                      problemStageMode === 'all'
                        ? 'bg-green-700 text-white shadow-sm'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <span>🔄</span>
                    <span>{language === 'kn' ? `ಎಲ್ಲಾ ಹಂತಗಳು (${totalCropProblemsCount})` : `All Stages (${totalCropProblemsCount})`}</span>
                  </button>
                </div>
              </div>

              {/* Problem Category Filter Chips */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {[
                  { id: 'all', en: 'All Problems', kn: 'ಎಲ್ಲಾ ಸಮಸ್ಯೆಗಳು' },
                  { id: 'pest', en: 'Insect Pests', kn: 'ಕೀಟ ಬಾಧೆಗಳು' },
                  { id: 'disease', en: 'Plant Diseases', kn: 'ಸಸ್ಯ ರೋಗಗಳು' },
                  { id: 'nutrient', en: 'Nutrient / Abiotic', kn: 'ಪೋಷಕಾಂಶ / ಒತ್ತಡ' }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setProblemCategory(cat.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                      problemCategory === cat.id
                        ? 'bg-emerald-900 text-white'
                        : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    {val(cat)}
                  </button>
                ))}
              </div>
            </div>

            {/* Problems List or Intelligent Empty State */}
            {problemsLoading ? (
              <div className="py-16 text-center">
                <LoadingSpinner />
                <p className="text-xs text-gray-500 mt-2">{language === 'kn' ? 'ಸಮಸ್ಯೆಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...' : 'Loading verified problem catalog...'}</p>
              </div>
            ) : cropProblems.length === 0 ? (
              <div className="p-8 rounded-2xl bg-amber-50/60 border border-amber-200 text-center space-y-4">
                <div className="w-12 h-12 mx-auto rounded-full bg-amber-100 flex items-center justify-center text-2xl">
                  🛡️
                </div>
                <div className="max-w-md mx-auto">
                  <h3 className="text-base font-black text-gray-900">
                    {language === 'kn'
                      ? `${val(selectedCrop.name)} ಬೆಳೆಗೆ "${cropStage}" ಹಂತದಲ್ಲಿ ಯಾವುದೇ ಕೀಟಗಳು ದಾಖಲಾಗಿಲ್ಲ`
                      : `No specific pests recorded for ${val(selectedCrop.name)} at ${cropStage} stage`}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    {language === 'kn'
                      ? `ಸಾಮಾನ್ಯ ಕೃಷಿ ವಾತಾವರಣದಲ್ಲಿ ${val(selectedCrop.name)} ಬೆಳೆಯು "${cropStage}" ಹಂತದಲ್ಲಿ ಕೀಟಬಾಧೆಗೆ ಅಷ್ಟಾಗಿ ಒಳಗಾಗುವುದಿಲ್ಲ. ಆದರೆ ಇತರ ಹಂತಗಳಲ್ಲಿ ಬಾಧಿಸುವ ಕೀಟಗಳನ್ನು ಕೆಳಗೆ ವೀಕ್ಷಿಸಬಹುದು.`
                      : `Under normal field conditions, ${val(selectedCrop.name)} rarely encounters severe insect damage during the ${cropStage} stage. However, other growth stages have known pests.`}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setProblemStageMode('all');
                      setProblemCategory('all');
                      setProblemSearch('');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-green-700 hover:bg-green-800 text-white text-xs font-bold shadow-sm transition flex items-center gap-2"
                  >
                    <span>🔄</span>
                    <span>{language === 'kn' ? `ಈ ಬೆಳೆಯ ಎಲ್ಲಾ ಸಮಸ್ಯೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ (${totalCropProblemsCount || otherStageProblems.length})` : `View All Known Pests for ${val(selectedCrop.name)} (${totalCropProblemsCount || otherStageProblems.length})`}</span>
                  </button>
                </div>

                {/* Other Stage Problems Preview */}
                {otherStageProblems.length > 0 && (
                  <div className="pt-6 border-t border-amber-200/60 text-left">
                    <span className="text-xs font-bold text-gray-700 block mb-3">
                      {language === 'kn'
                        ? `ಇತರ ಹಂತಗಳಲ್ಲಿ ಬಾಧಿಸಬಹುದಾದ ಕೀಟಗಳು & ರೋಗಗಳು (${otherStageProblems.length}):`
                        : `Pests known to occur at other growth stages (${otherStageProblems.length}):`}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {otherStageProblems.slice(0, 4).map((p) => (
                        <div
                          key={p.id}
                          onClick={() => {
                            setSelectedProblem(p);
                            setDiagnosisMethod('picked_problem');
                            setStep(6);
                          }}
                          className="p-3 bg-white rounded-xl border border-amber-200 hover:border-green-500 cursor-pointer transition shadow-xs"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-gray-900">{val(p.name)}</span>
                            <span className="text-[10px] text-emerald-800 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                              {p.type}
                            </span>
                          </div>
                          {p.scientificName && <span className="text-[11px] text-gray-500 italic block">{p.scientificName}</span>}
                          <div className="flex flex-wrap gap-1 mt-2">
                            {(p.growthStages || []).map((st) => (
                              <span key={st} className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">
                                {st}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
                {cropProblems.map((prob) => {
                  const isSelected = selectedProblem?.id === prob.id;

                  return (
                    <div
                      key={prob.id}
                      className={`p-5 rounded-2xl border transition-all ${
                        isSelected
                          ? 'border-green-600 bg-green-50/70 ring-2 ring-green-500'
                          : 'border-gray-200 bg-white hover:border-green-300 hover:bg-green-50/20'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
                              {prob.type === 'disease' ? '🍂 Disease' : (prob.type === 'nutrient' ? '🧪 Nutrient' : (prob.type === 'mite' ? '🕷️ Mite' : '🐛 Insect Pest'))}
                            </span>
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                              prob.severity === 'severe' || prob.severity === 'high' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                            }`}>
                              {prob.severity || 'Medium'} Severity
                            </span>
                          </div>
                          <h3 className="text-base sm:text-lg font-black text-gray-900">
                            {val(prob.name)}
                          </h3>
                          {prob.scientificName && (
                            <span className="text-xs text-gray-500 italic block">{prob.scientificName}</span>
                          )}

                          {/* Susceptible Growth Stages Chips */}
                          {Array.isArray(prob.growthStages) && prob.growthStages.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5 mt-2">
                              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                                {language === 'kn' ? 'ಬಾಧಿಸುವ ಹಂತಗಳು:' : 'Susceptible Stages:'}
                              </span>
                              {prob.growthStages.map((st) => {
                                const isCurrentStage = st.toLowerCase() === (cropStage || '').toLowerCase();
                                return (
                                  <span
                                    key={st}
                                    className={`text-[10px] font-bold px-2 py-0.5 rounded-md transition ${
                                      isCurrentStage
                                        ? 'bg-green-600 text-white shadow-xs ring-1 ring-green-700 flex items-center gap-1'
                                        : 'bg-gray-100 text-gray-600'
                                    }`}
                                  >
                                    {isCurrentStage && <span>✓</span>}
                                    <span>{st}</span>
                                  </span>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        {/* Quick action buttons */}
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedProblem(prob);
                              setDiagnosisMethod('picked_problem');
                              setStep(6);
                            }}
                            className="flex-1 sm:flex-none px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold transition"
                          >
                            {language === 'kn' ? 'ಲಕ್ಷಣ & ವಿವರ ಸೇರಿಸಿ' : 'Add Field Info'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickAdvisory(prob)}
                            className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-green-700 hover:bg-green-800 text-white text-xs font-bold shadow-sm transition flex items-center justify-center gap-1.5"
                          >
                            <SparklesIcon className="w-4 h-4" />
                            <span>{language === 'kn' ? 'ತ್ವರಿತ ಸಲಹೆ ವರದಿ' : 'Generate Advisory'}</span>
                          </button>
                        </div>
                      </div>

                      {/* Symptoms & Damage description */}
                      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        <div className="p-3 bg-amber-50/60 rounded-xl border border-amber-200/50">
                          <span className="font-bold text-amber-900 block mb-1">🔍 {language === 'kn' ? 'ರೋಗಲಕ್ಷಣಗಳು:' : 'Visible Symptoms:'}</span>
                          <p className="text-amber-950 leading-relaxed">{val(prob.symptoms)}</p>
                        </div>
                        {prob.immediateAction && (
                          <div className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-200/50">
                            <span className="font-bold text-emerald-950 block mb-1">⚡ {language === 'kn' ? 'ತಕ್ಷಣದ ಕ್ರಮ:' : 'Immediate Action:'}</span>
                            <p className="text-emerald-950 leading-relaxed">{val(prob.immediateAction)}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Hint banner if filtered to current stage and more problems exist */}
                {problemStageMode === 'current' && otherStageProblems.length > 0 && (
                  <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200 text-center flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-600">
                    <span>
                      {language === 'kn'
                        ? `ಈ ಬೆಳೆಗೆ ಇತರ ಹಂತಗಳಲ್ಲಿ ಇನ್ನೂ ${otherStageProblems.length} ಕೀಟ/ರೋಗಗಳು ದಾಖಲಾಗಿವೆ.`
                        : `Showing pests for ${cropStage}. ${otherStageProblems.length} other problems occur at different stages.`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setProblemStageMode('all')}
                      className="px-3 py-1 rounded-lg bg-green-100 text-green-900 font-bold hover:bg-green-200 transition"
                    >
                      {language === 'kn' ? 'ಎಲ್ಲಾ ಹಂತಗಳ ಸಮಸ್ಯೆಗಳನ್ನು ತೋರಿಸಿ' : 'Show All Growth Stages'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ========================================================
            STEP 6: DIAGNOSIS METHOD & FIELD DETAILS
           ======================================================== */}
        {step === 6 && selectedCrop && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-green-700 bg-green-50 px-3 py-1 rounded-full">
                  {language === 'kn' ? 'ಹಂತ ೬ / ೭' : 'Step 6 of 7'}
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-gray-900 mt-2">
                  {t('pesticide.diagnosisMethod') || (language === 'kn' ? 'ರೋಗ ಪತ್ತೆ ವಿಧಾನ ಮತ್ತು ಜಮೀನಿನ ವಿವರಗಳು' : 'Problem Diagnosis & Field Information')}
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  {language === 'kn'
                    ? 'ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, ಕ್ಯಾಮೆರಾದಿಂದ ತೆಗೆಯಿರಿ ಅಥವಾ ರೋಗಲಕ್ಷಣಗಳನ್ನು ವಿವರಿಸಿ'
                    : 'Choose how you want to diagnose the problem, or confirm the selected pest profile'}
                </p>
              </div>

              {/* Diagnosis Method Switcher */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 bg-gray-100 rounded-2xl">
                <button
                  type="button"
                  onClick={() => setDiagnosisMethod('picked_problem')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    diagnosisMethod === 'picked_problem'
                      ? 'bg-white text-green-800 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <BugAntIcon className="w-4 h-4 text-emerald-600" />
                  <span>{language === 'kn' ? 'ಆಯ್ಕೆಯಾದ ಸಮಸ್ಯೆ' : 'Selected Problem'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDiagnosisMethod('photo')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    diagnosisMethod === 'photo'
                      ? 'bg-white text-green-800 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <PhotoIcon className="w-4 h-4 text-green-600" />
                  <span>{t('pesticide.methodPhoto') || (language === 'kn' ? 'ಫೋಟೋ ಅಪ್‌ಲೋಡ್' : 'Upload Photo')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDiagnosisMethod('camera')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    diagnosisMethod === 'camera'
                      ? 'bg-white text-green-800 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <CameraIcon className="w-4 h-4 text-blue-600" />
                  <span>{language === 'kn' ? 'ಕ್ಯಾಮೆರಾ' : 'Camera'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDiagnosisMethod('symptoms')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    diagnosisMethod === 'symptoms'
                      ? 'bg-white text-green-800 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <DocumentTextIcon className="w-4 h-4 text-amber-600" />
                  <span>{t('pesticide.methodSymptoms') || (language === 'kn' ? 'ರೋಗಲಕ್ಷಣ ವಿವರಣೆ' : 'Symptoms Text')}</span>
                </button>
              </div>

              {/* METHOD: SELECTED PROBLEM */}
              {diagnosisMethod === 'picked_problem' && (
                <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl p-2 bg-white rounded-xl shadow-xs">🐛</span>
                    <div>
                      <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wide">
                        {language === 'kn' ? 'ಖಚಿತಪಡಿಸಿದ ಸಮಸ್ಯೆ' : 'Selected Problem'}
                      </span>
                      <h4 className="font-extrabold text-gray-900 text-sm sm:text-base">
                        {selectedProblem ? val(selectedProblem.name) : (language === 'kn' ? 'ಯಾವುದೇ ಸಮಸ್ಯೆ ಆಯ್ಕೆಯಾಗಿಲ್ಲ' : 'No specific problem selected')}
                      </h4>
                      {selectedProblem?.scientificName && (
                        <span className="text-xs text-gray-500 italic block">{selectedProblem.scientificName}</span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(5)}
                    className="text-xs text-emerald-800 hover:underline font-bold"
                  >
                    {language === 'kn' ? 'ಬದಲಾಯಿಸಿ' : 'Change'}
                  </button>
                </div>
              )}

              {/* METHOD: PHOTO UPLOAD OR CAMERA */}
              {(diagnosisMethod === 'photo' || diagnosisMethod === 'camera') && (
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-green-200 hover:border-green-400 bg-green-50/30 rounded-2xl p-6 text-center transition">
                    {imagePreview ? (
                      <div className="flex flex-col items-center">
                        <div className="relative mb-3">
                          <img
                            src={imagePreview}
                            alt="Crop preview"
                            className="w-48 h-48 object-cover rounded-2xl shadow-md border border-green-200"
                          />
                          <button
                            type="button"
                            onClick={removeImage}
                            className="absolute -top-2 -right-2 p-1.5 bg-red-600 text-white rounded-full shadow-md hover:bg-red-700 transition"
                          >
                            <XMarkIcon className="w-4 h-4" />
                          </button>
                        </div>
                        <span className="text-xs text-gray-600 font-semibold">{imageFile?.name || 'Captured Photo'}</span>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="w-14 h-14 mx-auto rounded-2xl bg-green-100 flex items-center justify-center text-green-700">
                          {diagnosisMethod === 'camera' ? <CameraIcon className="w-7 h-7" /> : <PhotoIcon className="w-7 h-7" />}
                        </div>
                        <div>
                          <p className="text-xs sm:text-sm font-bold text-gray-800">
                            {diagnosisMethod === 'camera'
                              ? (language === 'kn' ? 'ಕ್ಯಾಮೆರಾದಿಂದ ಫೋಟೋ ತೆಗೆಯಿರಿ' : 'Capture photo with mobile camera')
                              : (t('pesticide.dragOrClick') || (language === 'kn' ? 'ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ' : 'Click to upload affected leaf photo'))}
                          </p>
                          <p className="text-[11px] text-gray-400 mt-0.5">
                            {t('pesticide.photoUploadSubtitle') || (language === 'kn' ? 'ಸ್ಪಷ್ಟವಾದ ಕ್ಲೋಸ್-ಅಪ್ ಫೋಟೋ ಒದಗಿಸಿ' : 'PNG, JPG, WebP up to 10MB')}
                          </p>
                        </div>
                        <div className="flex justify-center gap-3 pt-2">
                          {diagnosisMethod === 'camera' ? (
                            <button
                              type="button"
                              onClick={() => cameraInputRef.current?.click()}
                              className="px-4 py-2 rounded-xl bg-green-700 hover:bg-green-800 text-white text-xs font-bold shadow-sm transition flex items-center gap-2"
                            >
                              <CameraIcon className="w-4 h-4" />
                              <span>{t('pesticide.takeWithCamera') || (language === 'kn' ? 'ಕ್ಯಾಮೆರಾ ತೆರೆಯಿರಿ' : 'Open Camera')}</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="px-4 py-2 rounded-xl bg-green-700 hover:bg-green-800 text-white text-xs font-bold shadow-sm transition flex items-center gap-2"
                            >
                              <PhotoIcon className="w-4 h-4" />
                              <span>{language === 'kn' ? 'ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ' : 'Browse Files'}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                    <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                    <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" onChange={handleImageChange} className="hidden" />
                  </div>
                </div>
              )}

              {/* METHOD: SYMPTOMS TEXT */}
              {diagnosisMethod === 'symptoms' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-gray-800">
                      {t('pesticide.symptomsTitle') || (language === 'kn' ? 'ಬೆಳೆಯಲ್ಲಿ ಕಂಡುಬರುವ ಲಕ್ಷಣಗಳನ್ನು ಬರೆಯಿರಿ:' : 'Describe What You Observe on the Crop:')}
                    </label>
                    <VoiceButton onTranscript={(text) => setSymptomsText(prev => prev ? `${prev} ${text}` : text)} />
                  </div>

                  <textarea
                    rows={4}
                    value={symptomsText}
                    onChange={(e) => setSymptomsText(e.target.value)}
                    placeholder={t('pesticide.symptomsPlaceholder') || (language === 'kn'
                      ? 'ಕೀಟದ ನೋಟ, ಎಲೆಯ ಬಣ್ಣ ಬದಲಾವಣೆ, ಎಲೆ ಅಥವಾ ಕಾಯಿಯಲ್ಲಿ ರಂಧ್ರಗಳು, ಒಣಗುವಿಕೆ ಮುಂತಾದ ಲಕ್ಷಣಗಳನ್ನು ಬರೆಯಿರಿ...'
                      : 'Describe the pest appearance, leaf color changes, holes in leaves or fruit, drying pattern, etc...')}
                    className="w-full p-3.5 rounded-2xl border border-gray-200 text-xs sm:text-sm bg-gray-50/60 focus:bg-white focus:ring-2 focus:ring-green-500 focus:outline-none transition leading-relaxed"
                  />

                  {/* Quick Symptoms Chips */}
                  <div>
                    <span className="text-[11px] font-semibold text-gray-500 block mb-1.5">
                      {t('pesticide.quickSymptomsPrompt') || (language === 'kn' ? 'ತ್ವರಿತ ಲಕ್ಷಣ ಸಲಹೆಗಳು:' : 'Quick symptom suggestions:')}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {QUICK_SYMPTOMS.map((qs, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSymptomsText(language === 'kn' ? qs.kn : qs.en)}
                          className="px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-green-100 text-gray-700 hover:text-green-800 text-[11px] font-medium transition"
                        >
                          + {language === 'kn' ? qs.kn : qs.en}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* FIELD DETAILS GRID (Severity, Duration, Farming Preference, District) */}
              <div className="pt-4 border-t border-gray-100">
                <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <WrenchScrewdriverIcon className="w-4 h-4 text-green-700" />
                  <span>{t('pesticide.fieldInfoTitle') || (language === 'kn' ? 'ಜಮೀನಿನ ವಿವರಗಳು (ನಿಖರ ಸಲಹೆಗೆ ಸಹಕಾರಿ)' : 'Field Conditions & Preferences')}</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                  {/* Severity */}
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      {t('pesticide.severity') || (language === 'kn' ? 'ಬಾಧೆಯ ತೀವ್ರತೆ' : 'Infestation Severity')}
                    </label>
                    <select
                      value={severity}
                      onChange={(e) => setSeverity(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-500 font-medium"
                    >
                      <option value="mild">{t('pesticide.severityMild') || 'Low / Early'}</option>
                      <option value="moderate">{t('pesticide.severityModerate') || 'Medium / Moderate'}</option>
                      <option value="severe">{t('pesticide.severitySevere') || 'High / Severe'}</option>
                    </select>
                  </div>

                  {/* Duration */}
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      {t('pesticide.duration') || (language === 'kn' ? 'ಬಾಧೆಯ ಅವಧಿ' : 'Attack Duration')}
                    </label>
                    <select
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-500 font-medium"
                    >
                      <option value="< 3 days">{t('pesticide.durationFewDays') || 'Recent (< 3 Days)'}</option>
                      <option value="1-2 weeks">{t('pesticide.durationOneTwoWeeks') || '1 to 2 Weeks'}</option>
                      <option value="> 2 weeks">{t('pesticide.durationLong') || 'More than 2 Weeks'}</option>
                    </select>
                  </div>

                  {/* Farming Preference */}
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      {t('pesticide.farmingPreference') || (language === 'kn' ? 'ಕೃಷಿ ಪದ್ಧತಿ ಆದ್ಯತೆ' : 'Farming Preference')}
                    </label>
                    <select
                      value={farmingPreference}
                      onChange={(e) => setFarmingPreference(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-500 font-medium"
                    >
                      <option value="organic_first">{language === 'kn' ? 'ಸಾವಯವ ಪ್ರಥಮ (ರಾಸಾಯನಿಕ ಮುಕ್ತ)' : 'Strictly Organic (No Chemicals)'}</option>
                      <option value="ipm_preferred">{language === 'kn' ? 'ಸಮಗ್ರ ನಿರ್ವಹಣೆ (IPM)' : 'IPM (Organic First)'}</option>
                      <option value="conventional">{language === 'kn' ? 'ಸಾಂಪ್ರದಾಯಿಕ ಕೃಷಿ' : 'Conventional'}</option>
                    </select>
                  </div>

                  {/* Karnataka District */}
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">
                      {t('pesticide.district') || (language === 'kn' ? 'ಜಿಲ್ಲೆ' : 'Karnataka District')}
                    </label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-500 font-medium"
                    >
                      {KARNATAKA_DISTRICTS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Error Display */}
              {analysisError && (
                <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-2 text-xs text-red-800">
                  <ExclamationTriangleIcon className="w-5 h-5 text-red-600 flex-shrink-0" />
                  <span>{analysisError}</span>
                </div>
              )}

              {/* Bottom Generate Report Button */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setStep(5)}
                  className="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition flex items-center gap-1.5"
                >
                  <ArrowLeftIcon className="w-4 h-4" />
                  <span>{language === 'kn' ? 'ಹಿಂದಿನ ಹಂತ' : 'Back'}</span>
                </button>

                <button
                  type="button"
                  disabled={analyzing}
                  onClick={() => handleGenerateReport()}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-green-700 to-emerald-800 hover:from-green-800 hover:to-emerald-900 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-green-700/20 transition flex items-center gap-2"
                >
                  {analyzing ? (
                    <>
                      <ArrowPathIcon className="w-4 h-4 animate-spin" />
                      <span>{language === 'kn' ? 'ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...' : 'Generating Advisory...'}</span>
                    </>
                  ) : (
                    <>
                      <SparklesIcon className="w-4 h-4 text-lime-300" />
                      <span>{t('pesticide.analyzeButton') || (language === 'kn' ? 'ಸಮಗ್ರ ಬೆಳೆ ಸಂರಕ್ಷಣಾ ವರದಿ ಪಡೆಯಿರಿ' : 'Generate Crop Protection Report')}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            STEP 7: COMPREHENSIVE 22-ATTRIBUTE ADVISORY REPORT
           ======================================================== */}
        {step === 7 && analysisResult && (
          <div ref={reportRef} className="space-y-6">

            {/* Diagnostic Profile Header */}
            <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-7 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <span className="text-4xl p-2.5 bg-green-50 rounded-2xl border border-green-100">
                    {analysisResult.crop?.emoji || selectedCrop?.emoji || '🌱'}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-green-700 uppercase tracking-wide">
                        {val(analysisResult.crop?.name) || val(selectedCrop?.name)}
                      </span>
                      {analysisResult.isLiveAI ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 flex items-center gap-1">
                          <SparklesIcon className="w-3 h-3 text-emerald-600" />
                          <span>Gemini Vision AI</span>
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 flex items-center gap-1">
                          <span>✓ CIBRC & ICAR Certified</span>
                        </span>
                      )}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black text-gray-900 mt-0.5">
                      {val(analysisResult.pestIdentification?.name)}
                    </h2>
                    {analysisResult.pestIdentification?.scientificName && (
                      <span className="text-xs text-gray-500 italic block">
                        {analysisResult.pestIdentification.scientificName}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900 capitalize">
                    {val(analysisResult.pestIdentification?.severityLevel)} Severity
                  </span>
                  {analysisResult.pestIdentification?.confidence && (
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-100 text-blue-900">
                      {Math.round(analysisResult.pestIdentification.confidence * 100)}% Match
                    </span>
                  )}
                  {voiceSummary && <VoiceButton text={voiceSummary} />}
                </div>
              </div>

              {/* Observed Symptoms & Etiology Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/60">
                  <span className="font-bold text-amber-900 flex items-center gap-1.5 mb-1">
                    🔍 {t('pesticide.symptomsObserved') || (language === 'kn' ? 'ಕಂಡುಬಂದ ರೋಗಲಕ್ಷಣಗಳು:' : 'Symptoms Observed:')}
                  </span>
                  <p className="text-amber-950 leading-relaxed">
                    {val(analysisResult.pestIdentification?.symptomsObserved)}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200/60">
                  <span className="font-bold text-blue-900 flex items-center gap-1.5 mb-1">
                    🧬 {t('pesticide.causes') || (language === 'kn' ? 'ಕಾರಣ ಮತ್ತು ಮೂಲ:' : 'Causes & Etiology:')}
                  </span>
                  <p className="text-blue-950 leading-relaxed">
                    {val(analysisResult.pestIdentification?.causes)}
                  </p>
                </div>
              </div>

              {/* Damage Characteristics & Immediate Action */}
              {(analysisResult.pestIdentification?.damageCharacteristics || analysisResult.pestIdentification?.immediateAction) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm pt-2">
                  {analysisResult.pestIdentification?.damageCharacteristics && (
                    <div className="p-3.5 rounded-xl bg-purple-50/60 border border-purple-200/60">
                      <span className="font-bold text-purple-900 block mb-1">⚠️ {language === 'kn' ? 'ಹಾನಿಯ ಸ್ವರೂಪ:' : 'Damage Potential:'}</span>
                      <p className="text-purple-950 leading-relaxed">{val(analysisResult.pestIdentification.damageCharacteristics)}</p>
                    </div>
                  )}
                  {analysisResult.pestIdentification?.immediateAction && (
                    <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200/60">
                      <span className="font-bold text-emerald-900 block mb-1">⚡ {language === 'kn' ? 'ತಕ್ಷಣದ ತುರ್ತು ಕ್ರಮ:' : 'Immediate First-Aid:'}</span>
                      <p className="text-emerald-950 leading-relaxed">{val(analysisResult.pestIdentification.immediateAction)}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* ⭐ BEST RECOMMENDED STRATEGY CARD */}
            {analysisResult.bestRecommendation && (
              <div className="bg-gradient-to-br from-green-900 via-emerald-900 to-teal-950 text-white rounded-3xl p-6 sm:p-7 shadow-lg relative overflow-hidden">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-2xl flex-shrink-0">
                    ⭐
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-lime-400 text-green-950">
                        {analysisResult.bestRecommendation.badge || 'RECOMMENDED STRATEGY'}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-extrabold text-lime-300">
                      {val(analysisResult.bestRecommendation.verdict)}
                    </h3>

                    <p className="text-xs sm:text-sm text-green-100 leading-relaxed">
                      {val(analysisResult.bestRecommendation.reasoning)}
                    </p>

                    {Array.isArray(analysisResult.bestRecommendation.actionSteps) && (
                      <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {analysisResult.bestRecommendation.actionSteps.map((stepItem, idx) => (
                          <div key={idx} className="p-3 bg-white/10 rounded-xl text-xs font-semibold text-white flex items-start gap-2">
                            <CheckCircleIcon className="w-4 h-4 text-lime-300 flex-shrink-0 mt-0.5" />
                            <span>{val(stepItem)}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* 4 SEGMENTED SOLUTION TABS */}
            <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-2">
              <button
                type="button"
                onClick={() => setActiveResultTab('organic')}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition ${
                  activeResultTab === 'organic'
                    ? 'bg-green-700 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {t('pesticide.organicTab') || (language === 'kn' ? '🌿 ಸಾವಯವ ಪರಿಹಾರಗಳು (ಪ್ರಥಮ ಆದ್ಯತೆ)' : '🌿 Organic & Biocontrol')}
              </button>

              <button
                type="button"
                onClick={() => setActiveResultTab('chemical')}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition ${
                  activeResultTab === 'chemical'
                    ? 'bg-green-700 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {t('pesticide.chemicalTab') || (language === 'kn' ? '🧪 ರಾಸಾಯನಿಕ ಕೀಟನಾಶಕಗಳು' : '🧪 Chemical Pesticides')}
              </button>

              <button
                type="button"
                onClick={() => setActiveResultTab('ipm')}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition ${
                  activeResultTab === 'ipm'
                    ? 'bg-green-700 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {t('pesticide.ipmTab') || (language === 'kn' ? '🛡️ ಸಮಗ್ರ ನಿರ್ವಹಣೆ (IPM)' : '🛡️ IPM & Prevention')}
              </button>

              <button
                type="button"
                onClick={() => setActiveResultTab('safety')}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition ${
                  activeResultTab === 'safety'
                    ? 'bg-green-700 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {t('pesticide.safetyTab') || (language === 'kn' ? '🧤 ಸುರಕ್ಷತೆ & PPE' : '🧤 Safety & Storage')}
              </button>
            </div>

            {/* TAB 1: ORGANIC SOLUTIONS (PRIORITY #1) */}
            {activeResultTab === 'organic' && (
              <div className="space-y-4">
                <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-2.5 text-xs text-emerald-900 font-semibold">
                  <CheckCircleIcon className="w-5 h-5 text-emerald-700 flex-shrink-0" />
                  <span>
                    {t('pesticide.organicPriorityNotice') || (language === 'kn'
                      ? 'ಪ್ರಥಮ ಆದ್ಯತೆ: ಮಿತ್ರ ಕೀಟಗಳು ಮತ್ತು ಮಣ್ಣಿನ ಫಲವತ್ತತೆ ರಕ್ಷಿಸಲು ರಾಸಾಯನಿಕ ಬಳಸುವ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಬೇವಿನ ಕಷಾಯ ಮತ್ತು ಜೈವಿಕ ಕೀಟನಾಶಕಗಳನ್ನು ಬಳಸಿ.'
                      : 'Priority #1: Always apply organic botanicals and biopesticides before synthetic chemicals to protect natural predators and soil health.')}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {analysisResult.organicSolutions?.map((sol, idx) => (
                    <div key={idx} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs space-y-3">
                      <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                        <h4 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                          <span className="w-6 h-6 rounded-lg bg-green-50 text-green-700 text-xs font-bold flex items-center justify-center">
                            {idx + 1}
                          </span>
                          <span>{val(sol.title)}</span>
                        </h4>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-green-100 text-green-800">
                          {sol.type}
                        </span>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div>
                          <span className="font-bold text-gray-600 block">{language === 'kn' ? 'ವಿಧಾನ & ತಯಾರಿಕೆ:' : 'Preparation Method:'}</span>
                          <p className="text-gray-800 mt-0.5">{val(sol.recipe)}</p>
                        </div>
                        {sol.timing && (
                          <div>
                            <span className="font-bold text-gray-600 block">{language === 'kn' ? 'ಬಳಕೆಯ ಸಮಯ:' : 'Timing:'}</span>
                            <p className="text-emerald-800 font-semibold mt-0.5">{val(sol.timing)}</p>
                          </div>
                        )}
                        {sol.advantages && (
                          <div className="p-2.5 rounded-xl bg-green-50/60 text-green-950 font-medium">
                            🌱 {val(sol.advantages)}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: CHEMICAL PESTICIDES */}
            {activeResultTab === 'chemical' && (
              <div className="space-y-4">
                <div className="p-3.5 bg-amber-50 border border-amber-300 rounded-2xl flex items-center gap-2.5 text-xs text-amber-900 font-semibold">
                  <ExclamationTriangleIcon className="w-5 h-5 text-amber-700 flex-shrink-0" />
                  <span>
                    {t('pesticide.chemicalWarningNotice') || (language === 'kn'
                      ? 'CIBRC ಸುರಕ್ಷತಾ ನಿಯಮ: ಕೀಟ ಬಾಧೆಯು ಆರ್ಥಿಕ ನಷ್ಟದ ಮಿತಿಯನ್ನು (ETL) ಮೀರಿದಾಗ ಮಾತ್ರ ರಾಸಾಯನಿಕ ಕೀಟನಾಶಕ ಬಳಸಿ. ಲೇಬಲ್ ಪ್ರಮಾಣ ಮೀರಬಾರದು.'
                      : 'CIBRC Safety Mandate: Apply chemical pesticides ONLY when pest damage exceeds the Economic Threshold Level (ETL). Never exceed label dosages.')}
                  </span>
                </div>

                {/* If unverified or empty, display required mandatory disclaimer */}
                {(!analysisResult.chemicalSolutions || analysisResult.chemicalSolutions.length === 0) ? (
                  <div className="p-6 bg-red-50 border-2 border-red-300 rounded-2xl text-center space-y-2">
                    <ShieldExclamationIcon className="w-8 h-8 text-red-600 mx-auto" />
                    <h4 className="font-bold text-red-900 text-sm sm:text-base">
                      {language === 'kn' ? 'ಅಧಿಕೃತ ಕೀಟನಾಶಕ ಶಿಫಾರಸು ಪರಿಶೀಲಿಸಲಾಗಿಲ್ಲ' : 'Official Pesticide Recommendation Notice'}
                    </h4>
                    <p className="text-xs sm:text-sm text-red-800 max-w-xl mx-auto font-medium">
                      {language === 'kn'
                        ? 'ಅಧಿಕೃತ ಕೀಟನಾಶಕ ಶಿಫಾರಸನ್ನು ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ಥಳೀಯ ಕೃಷಿ ಇಲಾಖೆ ಅಥವಾ ಅರ್ಹ ಕೃಷಿ ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.'
                        : 'Official pesticide recommendation could not be verified. Please consult the local agriculture department or a qualified agricultural expert.'}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {analysisResult.chemicalSolutions.map((chem, idx) => (
                      <div key={idx} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs space-y-3">
                        <div className="pb-2 border-b border-gray-100 flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                              {t('pesticide.activeIngredient') || 'Active Ingredient'}
                            </span>
                            <h4 className="font-black text-gray-900 text-sm sm:text-base text-blue-900">
                              {chem.activeIngredient}
                            </h4>
                            {chem.exampleBrands && (
                              <span className="text-xs text-gray-500">
                                {language === 'kn' ? 'ಉದಾಹರಣೆ ಬ್ರ್ಯಾಂಡ್‌ಗಳು:' : 'Brands:'} {Array.isArray(chem.exampleBrands) ? chem.exampleBrands.join(', ') : chem.exampleBrands}
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 whitespace-nowrap">
                            {chem.toxicity || 'Approved'}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="p-2.5 bg-gray-50 rounded-xl">
                            <span className="text-gray-500 block">{t('pesticide.dosagePerLitre') || 'Per Litre:'}</span>
                            <span className="font-bold text-gray-900">{chem.dosagePerLitre}</span>
                          </div>
                          <div className="p-2.5 bg-gray-50 rounded-xl">
                            <span className="text-gray-500 block">{t('pesticide.dosagePerAcre') || 'Per Acre:'}</span>
                            <span className="font-bold text-gray-900">{chem.dosagePerAcre}</span>
                          </div>
                          <div className="p-2.5 bg-amber-50 rounded-xl">
                            <span className="text-amber-800 block">{t('pesticide.phi') || 'PHI Waiting:'}</span>
                            <span className="font-bold text-amber-950">{chem.phi}</span>
                          </div>
                          <div className="p-2.5 bg-teal-50 rounded-xl">
                            <span className="text-teal-800 block">{t('pesticide.rei') || 'REI Interval:'}</span>
                            <span className="font-bold text-teal-950">{chem.rei}</span>
                          </div>
                        </div>

                        {chem.applicationMethod && (
                          <div className="text-xs text-gray-600">
                            <span className="font-semibold text-gray-800">{language === 'kn' ? 'ಸಿಂಪಡಣೆ ವಿಧಾನ:' : 'Application Method:'}</span> {chem.applicationMethod}
                          </div>
                        )}

                        {chem.cautions && (
                          <div className="p-2.5 bg-red-50/70 border border-red-200 rounded-xl text-xs text-red-900">
                            ⚠️ {val(chem.cautions)}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: INTEGRATED PEST MANAGEMENT (IPM) */}
            {activeResultTab === 'ipm' && analysisResult.ipmStrategy && (
              <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-7 shadow-xs space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <span>🛡️</span>
                    <span>{t('pesticide.ipmTab') || (language === 'kn' ? 'ಸಮಗ್ರ ಕೀಟ ನಿರ್ವಹಣೆ (IPM)' : 'Integrated Pest Management')}</span>
                  </h3>
                  <p className="text-xs text-gray-500">
                    {language === 'kn' ? 'ಪರಿಸರ ಸ್ನೇಹಿ ಕೃಷಿಗೆ ಸಾಂಸ್ಕೃತಿಕ, ಯಾಂತ್ರಿಕ ಮತ್ತು ಜೈವಿಕ ನಿಯಂತ್ರಣ ವಿಧಾನಗಳು' : 'Ecologically sustainable cultural, mechanical and biological defenses'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/70">
                    <span className="font-bold text-gray-900 block mb-1">🌱 {t('pesticide.ipmCultural') || 'Cultural Practices'}</span>
                    <p className="text-gray-700 leading-relaxed">{val(analysisResult.ipmStrategy.cultural)}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/70">
                    <span className="font-bold text-emerald-950 block mb-1">🐞 {t('pesticide.ipmBiological') || 'Biological Agents'}</span>
                    <p className="text-emerald-900 leading-relaxed">{val(analysisResult.ipmStrategy.biological)}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/70">
                    <span className="font-bold text-amber-950 block mb-1">🪤 {t('pesticide.ipmMechanical') || 'Traps & Mechanical'}</span>
                    <p className="text-amber-900 leading-relaxed">{val(analysisResult.ipmStrategy.mechanical)}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-red-50/60 border border-red-200/70">
                    <span className="font-bold text-red-950 block mb-1">⚖️ {t('pesticide.ipmThreshold') || 'Economic Threshold Level (ETL)'}</span>
                    <p className="text-red-900 leading-relaxed font-semibold">{val(analysisResult.ipmStrategy.chemicalThreshold)}</p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: SAFETY & PPE */}
            {activeResultTab === 'safety' && (
              <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-7 shadow-xs space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <span>🧤</span>
                    <span>{t('pesticide.safetyTab') || (language === 'kn' ? 'ರೈತರ ಸುರಕ್ಷತಾ ಮಾರ್ಗಸೂಚಿಗಳು' : 'Farmer Safety Guidelines')}</span>
                  </h3>
                  <p className="text-xs text-gray-500">
                    {language === 'kn' ? 'ಕೀಟನಾಶಕ ಬಳಸುವಾಗ ರಕ್ಷಣಾ ಕವಚಗಳು ಮತ್ತು ಕಡ್ಡಾಯ ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು' : 'Protective gear and precautions to avoid chemical poisoning'}
                  </p>
                </div>

                {/* PPE Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {analysisResult.safetyGuidelines?.ppe?.map((p, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 text-center flex flex-col items-center">
                      <span className="text-3xl mb-1">{p.emoji}</span>
                      <span className="text-xs font-bold text-gray-800">{val(p.item)}</span>
                    </div>
                  ))}
                </div>

                {/* Safety Rules */}
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-2 text-xs">
                  <span className="font-bold text-amber-900 block">⚠️ {t('pesticide.safeStorageRules') || 'Mandatory Safety Rules'}:</span>
                  <ul className="space-y-1.5 text-amber-950">
                    {(val(analysisResult.safetyGuidelines?.rules) || []).map((rule, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span>•</span>
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Official Disclaimer */}
                <div className="p-4 rounded-2xl bg-gray-900 text-white text-xs leading-relaxed">
                  {val(analysisResult.safetyGuidelines?.disclaimer)}
                </div>
              </div>
            )}

            {/* Bottom Action Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStep(5)}
                  className="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs sm:text-sm font-bold shadow-xs transition flex items-center gap-1.5"
                >
                  <ArrowLeftIcon className="w-4 h-4" />
                  <span>{language === 'kn' ? 'ಇನ್ನೊಂದು ಸಮಸ್ಯೆ' : 'Other Problems'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2.5 rounded-xl bg-white border border-gray-300 hover:border-gray-500 text-gray-800 text-xs sm:text-sm font-bold shadow-xs transition flex items-center gap-1.5"
                >
                  <PrinterIcon className="w-4 h-4" />
                  <span>{language === 'kn' ? 'ಮುದ್ರಿಸಿ' : 'Print Report'}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCrop(null);
                    setSelectedProblem(null);
                    setImageFile(null);
                    setImagePreview(null);
                    setSymptomsText('');
                    setAnalysisResult(null);
                    setStep(1);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-white border border-gray-300 hover:border-green-600 text-gray-800 text-xs sm:text-sm font-bold shadow-xs transition"
                >
                  🔄 {t('pesticide.analyzeAnother') || (language === 'kn' ? 'ಹೊಸ ಬೆಳೆ ಆರಂಭಿಸಿ' : 'New Crop Search')}
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/assistant', {
                    state: {
                      initialPrompt: language === 'kn'
                        ? `${val(selectedCrop?.name)} ಬೆಳೆಯಲ್ಲಿ ${val(analysisResult.pestIdentification?.name)} ಬಾಧೆಗೆ ಸಂಬಂಧಿಸಿದಂತೆ ಹೆಚ್ಚಿನ ಸಾವಯವ ಮತ್ತು ಸಮಗ್ರ ಕೀಟ ನಿಯಂತ್ರಣ ಸಲಹೆಗಳನ್ನು ನೀಡಿ.`
                        : `Give me detailed organic and integrated management advice for ${val(analysisResult.pestIdentification?.name)} in ${val(selectedCrop?.name)}.`
                    }
                  })}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white text-xs sm:text-sm font-bold shadow-md transition flex items-center gap-2"
                >
                  <ChatBubbleLeftRightIcon className="w-4 h-4" />
                  <span>{t('pesticide.discussAI') || (language === 'kn' ? 'AI ಕೃಷಿ ಸಹಾಯಕರೊಂದಿಗೆ ಚರ್ಚಿಸಿ' : 'Discuss with AI')}</span>
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
