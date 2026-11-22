import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import VoiceButton from '../components/VoiceButton';
import {
  ArrowLeftIcon,
  ShieldExclamationIcon,
  SparklesIcon,
  BugAntIcon,
  BeakerIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ChatBubbleLeftRightIcon,
  InformationCircleIcon,
  ClockIcon,
  SunIcon,
  CalendarDaysIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

export default function CropDetail() {
  const { cropId } = useParams();
  const navigate = useNavigate();
  const { t, language } = useLanguage();

  const [crop, setCrop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  // Fetch crop detail from backend API
  useEffect(() => {
    let isMounted = true;
    async function fetchCropDetail() {
      try {
        setLoading(true);
        setError(null);
        let res;
        try {
          res = await fetch(`/api/crops/${cropId}`);
        } catch (proxyErr) {
          console.warn('Proxy fetch failed, trying direct http://127.0.0.1:5000/api/crops/' + cropId);
          res = await fetch(`http://127.0.0.1:5000/api/crops/${cropId}`);
        }
        if (!res.ok) {
          if (res.status === 404) {
            throw new Error(language === 'kn' ? 'ಬೆಳೆ ಕಂಡುಬಂದಿಲ್ಲ (404)' : 'Crop not found (404)');
          }
          throw new Error('Failed to fetch crop detail');
        }
        const json = await res.json();
        if (isMounted) {
          if (json.success && json.data) {
            setCrop(json.data);
          } else {
            throw new Error(json.message || 'Crop data unavailable');
          }
        }
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    if (cropId) {
      fetchCropDetail();
    }
    return () => { isMounted = false; };
  }, [cropId, language]);

  // Helper to extract localized string
  const val = (obj, fallback = '') => {
    if (!obj) return fallback;
    if (typeof obj === 'string') return obj;
    if (typeof obj === 'object') {
      return obj[language] || obj.en || fallback;
    }
    return fallback;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <ArrowPathIcon className="w-10 h-10 text-green-600 animate-spin mb-3" />
        <p className="text-gray-600 font-medium">
          {language === 'kn' ? 'ಬೆಳೆಯ ಸಮಗ್ರ ಕೃಷಿ ಮಾಹಿತಿ ಪಡೆಯಲಾಗುತ್ತಿದೆ...' : 'Loading comprehensive crop agronomy...'}
        </p>
      </div>
    );
  }

  if (error || !crop) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl border border-gray-200 p-8 sm:p-12 text-center max-w-md shadow-sm">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">
            🌾
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            {language === 'kn' ? 'ಬೆಳೆ ಕಂಡುಬಂದಿಲ್ಲ' : 'Crop Not Found'}
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            {error || (language === 'kn' ? 'ನೀವು ವೀಕ್ಷಿಸಲು ಪ್ರಯತ್ನಿಸಿದ ಬೆಳೆಯ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ.' : 'The requested crop could not be found in our database.')}
          </p>
          <Link
            to="/crops"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-700 hover:bg-green-800 text-white font-semibold text-sm transition"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            <span>{language === 'kn' ? 'ಎಲ್ಲಾ ಬೆಳೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ' : 'Back to Crops'}</span>
          </Link>
        </div>
      </div>
    );
  }

  // Prepared localized fields
  const primaryName = val(crop.name);
  const secondaryName = crop.name?.[language === 'kn' ? 'en' : 'kn'] || '';
  const categoryName = val(crop.categoryName) || crop.category;
  const season = val(crop.season);
  const duration = val(crop.duration);
  const soil = val(crop.soil);
  const climate = val(crop.climate);
  const temp = val(crop.temp);
  const water = val(crop.water);
  const overview = val(crop.overview) || val(crop.desc);
  const seedRate = val(crop.seedRate);
  const seedTreatment = val(crop.seedTreatment);
  const landPrep = val(crop.landPreparation);
  const sowingMethod = val(crop.sowingMethod);
  const irrigation = val(crop.irrigation);
  const ipm = val(crop.preventionAndManagement);
  const harvestTime = val(crop.harvestingTime);
  const harvestIndicators = val(crop.harvestingIndicators);
  const harvestMethod = val(crop.harvestingMethod);
  const storage = val(crop.storageAndPostHarvest);
  const disclaimer = val(crop.disclaimer);

  // Fertilizer
  const fertilizerBasal = val(crop.fertilizer?.[language]?.basal || crop.fertilizer?.basal || crop.fertilizer?.en?.basal);
  const fertilizerVeg = val(crop.fertilizer?.[language]?.vegetative || crop.fertilizer?.vegetative || crop.fertilizer?.en?.vegetative);
  const fertilizerFlower = val(crop.fertilizer?.[language]?.flowering || crop.fertilizer?.flowering || crop.fertilizer?.en?.flowering);

  // Arrays
  const organicTips = crop.organicManure?.[language] || crop.organicManure?.en || (Array.isArray(crop.organicManure) ? crop.organicManure : []);
  const growthStages = crop.growthStages?.[language] || crop.growthStages?.en || (Array.isArray(crop.growthStages) ? crop.growthStages : []);
  const pests = Array.isArray(crop.pests) ? crop.pests : [];
  const diseases = Array.isArray(crop.diseases) ? crop.diseases : [];

  // Audio voice narration summary
  const voiceSummary = `${primaryName}. ${overview}. ${language === 'kn' ? 'ಅನುಕೂಲಕರ ಋತು:' : 'Sowing Season:'} ${season}. ${language === 'kn' ? 'ಅವಧಿ:' : 'Duration:'} ${duration}. ${language === 'kn' ? 'ಮಣ್ಣು:' : 'Soil:'} ${soil}.`;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Navigation & Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <Link
            to="/crops"
            className="inline-flex items-center gap-2 text-green-700 hover:text-green-800 font-semibold text-sm bg-white px-3.5 py-2 rounded-xl border border-gray-200 shadow-sm transition hover:shadow"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            <span>{language === 'kn' ? 'ಎಲ್ಲಾ ಬೆಳೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ' : 'Back to Crops'}</span>
          </Link>

          <div className="flex items-center gap-2">
            {/* Ask AI Assistant Button */}
            <button
              onClick={() => navigate('/assistant', { state: { initialPrompt: language === 'kn' ? `${primaryName} ಬೆಳೆಯ ಕೃಷಿ ಪದ್ಧತಿ ಮತ್ತು ರೋಗ ನಿರ್ವಹಣೆಯ ಬಗ್ಗೆ ಸಂಪೂರ್ಣ ಮಾಹಿತಿ ನೀಡಿ.` : `Provide complete cultivation and pest management guidelines for ${primaryName}.` } })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white font-semibold text-xs shadow-sm transition"
            >
              <SparklesIcon className="w-4 h-4 text-yellow-300" />
              <span>{language === 'kn' ? 'AI ಕೃಷಿ ಸಹಾಯಕರನ್ನು ಕೇಳಿ' : 'Ask AI Assistant'}</span>
            </button>

            {/* Voice Read Aloud Button */}
            <div className="bg-white px-2 py-1 rounded-xl border border-gray-200 shadow-sm flex items-center gap-1.5">
              <span className="text-xs text-gray-500 hidden sm:inline">
                {language === 'kn' ? 'ಆಲಿಸಿ' : 'Listen'}
              </span>
              <VoiceButton text={voiceSummary} lang={language === 'kn' ? 'kn-IN' : 'en-IN'} />
            </div>
          </div>
        </div>

        {/* Hero Card */}
        <div className="bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl mb-8 relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-12 -translate-y-8 opacity-10 text-9xl pointer-events-none select-none">
            {crop.emoji || '🌾'}
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 relative z-10">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center text-5xl sm:text-6xl shadow-inner flex-shrink-0">
              {crop.emoji || '🌾'}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-lime-400 text-green-950 uppercase tracking-wide">
                  {categoryName}
                </span>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/20 text-white backdrop-blur">
                  🌤️ {season}
                </span>
                {duration && (
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/20 text-white backdrop-blur">
                    ⏱️ {duration}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {primaryName}
              </h1>

              <div className="flex flex-wrap items-center gap-2 mt-1 text-green-100 text-sm">
                {secondaryName && <span className="font-medium">{secondaryName}</span>}
                {crop.scientificName && (
                  <span className="italic text-green-200">
                    • {crop.scientificName}
                  </span>
                )}
              </div>

              <p className="text-green-100 text-xs sm:text-sm mt-3 max-w-3xl leading-relaxed">
                {overview}
              </p>
            </div>
          </div>

          {/* Quick Specs Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/10 relative z-10">
            <div className="bg-white/5 p-3 rounded-xl border border-white/10">
              <span className="text-[11px] text-green-200 block font-medium">🌱 {language === 'kn' ? 'ಮಣ್ಣು' : 'Suitable Soil'}</span>
              <span className="text-xs sm:text-sm font-semibold text-white truncate block mt-0.5">{soil || '—'}</span>
            </div>
            <div className="bg-white/5 p-3 rounded-xl border border-white/10">
              <span className="text-[11px] text-green-200 block font-medium">💧 {language === 'kn' ? 'ನೀರು' : 'Water Needs'}</span>
              <span className="text-xs sm:text-sm font-semibold text-white truncate block mt-0.5">{water || '—'}</span>
            </div>
            <div className="bg-white/5 p-3 rounded-xl border border-white/10">
              <span className="text-[11px] text-green-200 block font-medium">🌡️ {language === 'kn' ? 'ತಾಪಮಾನ' : 'Optimal Temp'}</span>
              <span className="text-xs sm:text-sm font-semibold text-white truncate block mt-0.5">{temp || '—'}</span>
            </div>
            <div className="bg-white/5 p-3 rounded-xl border border-white/10">
              <span className="text-[11px] text-green-200 block font-medium">⏱️ {language === 'kn' ? 'ಅವಧಿ' : 'Duration'}</span>
              <span className="text-xs sm:text-sm font-semibold text-white truncate block mt-0.5">{duration || '—'}</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center gap-2 mb-6 border-b border-gray-200 pb-3">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'overview'
                ? 'bg-green-700 text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            📋 {language === 'kn' ? 'ಅವಲೋಕನ ಮತ್ತು ಬಿತ್ತನೆ' : 'Overview & Agronomy'}
          </button>
          <button
            onClick={() => setActiveTab('soilClimate')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'soilClimate'
                ? 'bg-green-700 text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            🌍 {language === 'kn' ? 'ಮಣ್ಣು, ಹವಾಮಾನ ಮತ್ತು ನೀರು' : 'Soil, Climate & Water'}
          </button>
          <button
            onClick={() => setActiveTab('nutrients')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'nutrients'
                ? 'bg-green-700 text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            🧪 {language === 'kn' ? 'ಗೊಬ್ಬರ ಮತ್ತು ಪೋಷಕಾಂಶ' : 'Nutrients & Fertilizers'}
          </button>
          <button
            onClick={() => setActiveTab('pests')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'pests'
                ? 'bg-green-700 text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            🛡️ {language === 'kn' ? 'ಕೀಟ ಮತ್ತು ರೋಗ ನಿರ್ವಹಣೆ (IPM)' : 'Pests & Diseases (IPM)'}
          </button>
          <button
            onClick={() => setActiveTab('harvest')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'harvest'
                ? 'bg-green-700 text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            🌾 {language === 'kn' ? 'ಕೊಯ್ಲು ಮತ್ತು ಶೇಖರಣೆ' : 'Harvesting & Storage'}
          </button>
        </div>

        {/* TAB 1: OVERVIEW & AGRONOMY */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Overview Card */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                <span>📖</span>
                <span>{language === 'kn' ? 'ಬೆಳೆಯ ಪರಿಚಯ ಮತ್ತು ಮಹತ್ವ' : 'Crop Overview & Importance'}</span>
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                {overview}
              </p>
            </div>

            {/* Sowing & Seed Specifications */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Seed Rate & Sowing Season */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                  <span className="text-2xl">🌱</span>
                  <h4 className="font-bold text-gray-900 text-base">
                    {language === 'kn' ? 'ಬೀಜದ ಪ್ರಮಾಣ ಮತ್ತು ಬಿತ್ತನೆ ಋತು' : 'Seed Rate & Sowing Season'}
                  </h4>
                </div>
                <div className="space-y-4 text-sm">
                  <div>
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wide block">
                      {language === 'kn' ? 'ಬೀಜದ ಪ್ರಮಾಣ' : 'Recommended Seed Rate'}
                    </span>
                    <p className="font-semibold text-gray-900 mt-0.5">{seedRate || '—'}</p>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wide block">
                      {language === 'kn' ? 'ಬಿತ್ತನೆ ಋತು' : 'Sowing Season'}
                    </span>
                    <p className="font-semibold text-gray-900 mt-0.5">{season || '—'}</p>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wide block">
                      {language === 'kn' ? 'ಬೆಳೆಯ ಅವಧಿ' : 'Total Duration to Maturity'}
                    </span>
                    <p className="font-semibold text-gray-900 mt-0.5">{duration || '—'}</p>
                  </div>
                </div>
              </div>

              {/* Seed Treatment */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                  <span className="text-2xl">🧪</span>
                  <h4 className="font-bold text-gray-900 text-base">
                    {language === 'kn' ? 'ಬೀಜೋಪಚಾರ ವಿಧಾನಗಳು' : 'Seed Treatment Methods'}
                  </h4>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {seedTreatment || (language === 'kn' ? 'ಬಿತ್ತನೆಗೆ ಮುನ್ನ ಬೀಜಜನ್ಯ ಶಿಲೀಂಧ್ರ ತಡೆಗಟ್ಟಲು ಶಿಲೀಂಧ್ರನಾಶಕ ಅಥವಾ ಜೈವಿಕ ಜೀವಾಣುಗಳಿಂದ ಉಪಚರಿಸಿ.' : 'Treat seeds with recommended bio-inoculants or fungicides prior to sowing to prevent seed-borne infections.')}
                </p>
                <div className="mt-4 p-3 bg-green-50 rounded-xl border border-green-200 text-xs text-green-900">
                  💡 {language === 'kn' ? 'ಜೈವಿಕ ಬೀಜೋಪಚಾರ: ಪ್ರತಿ ಕೆ.ಜಿ ಬೀಜಕ್ಕೆ 10 ಗ್ರಾಂ ಟ್ರೈಕೋಡರ್ಮ ಅಥವಾ ಸ್ಯೂಡೋಮೊನಾಸ್ ಬೆರೆಸಿ.' : 'Bio-treatment: Mix 10g Trichoderma or Pseudomonas per kg seed for disease resistance.'}
                </div>
              </div>

              {/* Land Preparation */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                  <span className="text-2xl">🚜</span>
                  <h4 className="font-bold text-gray-900 text-base">
                    {language === 'kn' ? 'ಭೂಮಿ ಸಿದ್ಧತೆ' : 'Land Preparation'}
                  </h4>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {landPrep || (language === 'kn' ? 'ಆಳವಾದ ಉಳುಮೆ ಮಾಡಿ ಹೆಂಟೆ ಒಡೆದು ಹದಗೊಳಿಸಿ.' : 'Deep summer ploughing followed by harrowing to achieve fine tilth.')}
                </p>
              </div>

              {/* Sowing / Planting Method & Spacing */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                  <span className="text-2xl">📏</span>
                  <h4 className="font-bold text-gray-900 text-base">
                    {language === 'kn' ? 'ಬಿತ್ತನೆ ವಿಧಾನ ಮತ್ತು ಸಾಲಿನ ಅಂತರ' : 'Sowing Method & Spacing'}
                  </h4>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {sowingMethod || (language === 'kn' ? 'ಶಿಫಾರಸು ಮಾಡಿದ ಸಾಲಿನ ಅಂತರದಲ್ಲಿ ಬೀಜ ಊರಿ.' : 'Follow recommended line sowing or transplanting with appropriate row-to-row spacing.')}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SOIL, CLIMATE & WATER */}
        {activeTab === 'soilClimate' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Soil Requirements */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">🌱</span>
                  <h4 className="font-bold text-gray-900 text-base">
                    {language === 'kn' ? 'ಸೂಕ್ತ ಮಣ್ಣಿನ ಪ್ರಕಾರ' : 'Suitable Soil Types'}
                  </h4>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{soil || '—'}</p>
                <div className="mt-4 p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900">
                  ⚠️ {language === 'kn' ? 'ಮಣ್ಣಿನ pH 6.0 – 7.5 ಇರುವುದು ಉತ್ತಮ. ರಸಗೊಬ್ಬರ ಹಾಕುವ ಮುನ್ನ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮಾಡಿಸಿ.' : 'Optimal soil pH is 6.0 – 7.5. Always get your soil tested before fertilizer application.'}
                </div>
              </div>

              {/* Climate & Temperature */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">🌤️</span>
                  <h4 className="font-bold text-gray-900 text-base">
                    {language === 'kn' ? 'ಹವಾಮಾನ ಮತ್ತು ತಾಪಮಾನ' : 'Climate & Temperature Range'}
                  </h4>
                </div>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-xs text-gray-500 font-bold block">{language === 'kn' ? 'ಹವಾಮಾನ' : 'Climate'}</span>
                    <p className="text-gray-800 font-medium">{climate || '—'}</p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 font-bold block">{language === 'kn' ? 'ಅನುಕೂಲಕರ ತಾಪಮಾನ' : 'Optimal Temperature'}</span>
                    <p className="text-gray-800 font-medium">{temp || '—'}</p>
                  </div>
                </div>
              </div>

              {/* Water & Irrigation */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm md:col-span-2">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">💧</span>
                  <h4 className="font-bold text-gray-900 text-base">
                    {language === 'kn' ? 'ನೀರು ಮತ್ತು ನೀರಾವರಿ ನಿರ್ವಹಣೆ' : 'Water & Irrigation Management'}
                  </h4>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">{irrigation || water || '—'}</p>
                <div className="p-3.5 bg-blue-50 rounded-xl border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
                  <InformationCircleIcon className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>
                    {language === 'kn'
                      ? 'ಹನಿ ನೀರಾವರಿ ಅಥವಾ ತುಂತುರು ನೀರಾವರಿ ಪದ್ಧತಿಯು ನೀರಿನ ಬಳಕೆಯನ್ನು ಶೇ. 40-50 ರಷ್ಟು ಉಳಿತಾಯ ಮಾಡುತ್ತದೆ ಮತ್ತು ರೋಗದ ಪ್ರಮಾಣವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.'
                      : 'Drip or sprinkler irrigation saves 40–50% water while maintaining optimal root-zone moisture and reducing fungal leaf wetness.'}
                  </span>
                </div>
              </div>
            </div>

            {/* Growth Stages Timeline */}
            {growthStages.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h4 className="font-bold text-gray-900 text-base mb-4 flex items-center gap-2">
                  <span>📅</span>
                  <span>{language === 'kn' ? 'ಬೆಳೆಯ ಪ್ರಮುಖ ಬೆಳವಣಿಗೆಯ ಹಂತಗಳು' : 'Key Crop Growth Stages'}</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {growthStages.map((stage, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex flex-col justify-between">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-6 h-6 rounded-full bg-green-700 text-white text-xs font-bold flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <span className="font-bold text-gray-900 text-xs">
                          {language === 'kn' ? `ಹಂತ ${idx + 1}` : `Stage ${idx + 1}`}
                        </span>
                      </div>
                      <p className="text-gray-700 text-xs leading-relaxed font-medium">
                        {stage}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: NUTRIENTS & FERTILIZERS */}
        {activeTab === 'nutrients' && (
          <div className="space-y-6">
            {/* Soil Testing Disclaimer Banner */}
            <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-2xl">
              <div className="flex items-start gap-3">
                <ExclamationTriangleIcon className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-sm font-bold text-amber-900">
                    {language === 'kn' ? 'ಮಣ್ಣು ಪರೀಕ್ಷೆ ಆಧಾರಿತ ಪೋಷಕಾಂಶ ನಿರ್ವಹಣೆ' : 'Soil-Test Based Nutrient Recommendation'}
                  </h5>
                  <p className="text-xs text-amber-800 mt-1 leading-relaxed">
                    {language === 'kn'
                      ? 'ರಸಗೊಬ್ಬರ ಹಾಕುವ ಮೊದಲು ಕಡ್ಡಾಯವಾಗಿ ಮಣ್ಣು ಪರೀಕ್ಷೆ ನಡೆಸಿ. ಮಣ್ಣು ಪರೀಕ್ಷಾ ವರದಿಯ ಆಧಾರದ ಮೇಲೆ ಮತ್ತು ಸ್ಥಳೀಯ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರ (RSK) ಅಧಿಕಾರಿಗಳ ಸಲಹೆಯಂತೆ ಗೊಬ್ಬರ ನೀಡಿ.'
                      : 'Always conduct a soil test before applying fertilizers. Adjust chemical fertilizer dosages based on actual soil nutrient reserves and consult local KVK/RSK officers.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Fertilizer Stages Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Basal Application */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-100">
                  <span className="text-2xl">🌱</span>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">
                      {language === 'kn' ? 'ಬುಡ ಗೊಬ್ಬರ (ಬಿತ್ತನೆ ಸಮಯ)' : 'Basal Dose (At Sowing)'}
                    </h4>
                    <span className="text-[11px] text-green-700 font-semibold">{language === 'kn' ? 'ಬಿತ್ತನೆ ಹಂತ' : 'Planting Stage'}</span>
                  </div>
                </div>
                <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
                  {fertilizerBasal || (language === 'kn' ? 'ಶಿಫಾರಸು ಮಾಡಿದ ಪೂರ್ಣ ರಂಜಕ ಮತ್ತು ಅರ್ಧ ಸಾರಜನಕವನ್ನು ಬಿತ್ತನೆ ಸಾಲಿನಲ್ಲಿ ಹಾಕಿ.' : 'Apply 50% nitrogen, 100% phosphorus, and 50% potash as basal dose.')}
                </p>
              </div>

              {/* Vegetative Stage */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-100">
                  <span className="text-2xl">🌿</span>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">
                      {language === 'kn' ? 'ಬೆಳವಣಿಗೆ ಹಂತ (ಮೇಲುಗೊಬ್ಬರ)' : 'Vegetative Top-Dressing'}
                    </h4>
                    <span className="text-[11px] text-green-700 font-semibold">{language === 'kn' ? '30-45 ದಿನಗಳು' : '30–45 Days'}</span>
                  </div>
                </div>
                <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
                  {fertilizerVeg || (language === 'kn' ? 'ಉಳಿದ ಸಾರಜನಕವನ್ನು ಕಳೆ ತೆಗೆದ ನಂತರ ಮೇಲುಗೊಬ್ಬರವಾಗಿ ನೀಡಿ.' : 'Top-dress remaining nitrogen after weeding with sufficient soil moisture.')}
                </p>
              </div>

              {/* Flowering / Fruiting Stage */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-100">
                  <span className="text-2xl">🌸</span>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">
                      {language === 'kn' ? 'ಹೂವಾಡುವ / ಕಾಯಿ ಹಂತ' : 'Flowering & Fruiting'}
                    </h4>
                    <span className="text-[11px] text-green-700 font-semibold">{language === 'kn' ? 'ತೆನೆ/ಕಾಯಿ ಕಟ್ಟುವ ಸಮಯ' : 'Pod/Earhead Stage'}</span>
                  </div>
                </div>
                <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
                  {fertilizerFlower || (language === 'kn' ? 'ಪೊಟ್ಯಾಷ್ ಮತ್ತು ಸೂಕ್ಷ್ಮಾಣು ಪೋಷಕಾಂಶಗಳ ಸಿಂಪಡಣೆ ಮಾಡಿ.' : 'Foliar spray of water-soluble micronutrients and potassium for grain filling.')}
                </p>
              </div>
            </div>

            {/* Organic Manures & Biofertilizers */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <SparklesIcon className="w-6 h-6 text-green-600" />
                <h4 className="font-bold text-gray-900 text-base">
                  {language === 'kn' ? 'ಸಾವಯವ ಗೊಬ್ಬರ ಮತ್ತು ಜೈವಿಕ ಗೊಬ್ಬರಗಳು' : 'Organic Manure & Biofertilizers'}
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {organicTips.map((tip, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-green-50/70 border border-green-100 flex items-start gap-2.5">
                    <CheckCircleIcon className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-gray-800 font-medium leading-relaxed">{tip}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-gray-500">
                  {language === 'kn' ? 'ಜೀವಾಮೃತ, ಪಂಚಗವ್ಯ ಮತ್ತು ಎರೆಹುಳು ಗೊಬ್ಬರ ತಂತ್ರಜ್ಞಾನ' : 'Learn more about Jeevamrutha and vermicomposting'}
                </span>
                <Link
                  to="/organic-farming"
                  className="text-xs font-bold text-green-700 hover:text-green-800 underline"
                >
                  {language === 'kn' ? 'ಸಾವಯವ ಕೇಂದ್ರ ನೋಡಿ →' : 'Organic Farming Hub →'}
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PESTS & DISEASES (IPM) */}
        {activeTab === 'pests' && (
          <div className="space-y-6">
            {/* Golden Rule of IPM Banner */}
            <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-r-2xl">
              <div className="flex items-start gap-3">
                <BugAntIcon className="w-5 h-5 text-emerald-700 flex-shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-sm font-bold text-emerald-950">
                    {language === 'kn' ? 'ಸಮಗ್ರ ಕೀಟ ನಿರ್ವಹಣೆ (IPM) ನಿಯಮಾವಳಿ' : 'Integrated Pest Management (IPM) Principle'}
                  </h5>
                  <p className="text-xs text-emerald-900 mt-1 leading-relaxed">
                    {ipm || (language === 'kn'
                      ? 'ಮೊದಲು ಸಾಂಸ್ಕೃತಿಕ ಮತ್ತು ಜೈವಿಕ ವಿಧಾನಗಳನ್ನು ಅನುಸರಿಸಿ (ಉದಾ: ಬೇವಿನ ಕಷಾಯ, ಫೆರಮೋನ್ ಬಲೆ). ಕೀಟಗಳ ಬಾಧೆ ಆರ್ಥಿಕ ನಷ್ಟದ ಮಟ್ಟ (ETL) ಮೀರಿದಾಗ ಮಾತ್ರ ಅನುಮೋದಿತ ಕೀಟನಾಶಕವನ್ನು ಲೇಬಲ್ ಸೂಚನೆಯಂತೆ ಬಳಸಿ.'
                      : 'Always adopt cultural, physical, and biological methods first (e.g. pheromone traps, neem extract). Use chemical pesticides strictly as a last resort when pest population exceeds Economic Threshold Level (ETL).')}
                  </p>
                </div>
              </div>
            </div>

            {/* Pests List */}
            {pests.length > 0 && (
              <div>
                <h4 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span>🐛</span>
                  <span>{language === 'kn' ? 'ಪ್ರಮುಖ ಕೀಟಗಳು ಮತ್ತು ನಿಯಂತ್ರಣ' : 'Major Pests & Control Measures'}</span>
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  {pests.map((pest, idx) => {
                    const pName = val(pest.name);
                    const pSym = val(pest.symptoms);
                    const pCult = val(pest.cultural);
                    const pBio = val(pest.biological);
                    const pChem = val(pest.chemicalThreshold);

                    return (
                      <div key={idx} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition">
                        <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-100">
                          <h5 className="font-bold text-gray-900 text-sm sm:text-base flex items-center gap-2">
                            <span className="w-6 h-6 rounded-lg bg-green-50 text-green-700 text-xs font-bold flex items-center justify-center">
                              {idx + 1}
                            </span>
                            <span>{pName}</span>
                          </h5>
                          <VoiceButton text={`${pName}. ${pSym}. ${pCult}`} lang={language === 'kn' ? 'kn-IN' : 'en-IN'} />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                          <div className="p-3 bg-gray-50 rounded-xl">
                            <span className="font-bold text-gray-800 block mb-1">🔍 {language === 'kn' ? 'ಲಕ್ಷಣಗಳು' : 'Symptoms'}</span>
                            <p className="text-gray-600 leading-relaxed">{pSym}</p>
                          </div>
                          <div className="p-3 bg-emerald-50/60 rounded-xl">
                            <span className="font-bold text-emerald-800 block mb-1">🌱 {language === 'kn' ? 'ಸಾಂಸ್ಕೃತಿಕ ನಿಯಂತ್ರಣ' : 'Cultural Control'}</span>
                            <p className="text-emerald-900 leading-relaxed">{pCult}</p>
                          </div>
                          <div className="p-3 bg-blue-50/60 rounded-xl">
                            <span className="font-bold text-blue-800 block mb-1">🐞 {language === 'kn' ? 'ಜೈವಿಕ ನಿಯಂತ್ರಣ' : 'Biological Control'}</span>
                            <p className="text-blue-900 leading-relaxed">{pBio}</p>
                          </div>
                          <div className="p-3 bg-amber-50/60 rounded-xl">
                            <span className="font-bold text-amber-800 block mb-1">🧪 {language === 'kn' ? 'ರಾಸಾಯನಿಕ ಮಿತಿ (ETL)' : 'Chemical Threshold (ETL)'}</span>
                            <p className="text-amber-900 leading-relaxed">{pChem}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Diseases List */}
            {diseases.length > 0 && (
              <div>
                <h4 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span>🍂</span>
                  <span>{language === 'kn' ? 'ಪ್ರಮುಖ ರೋಗಗಳು ಮತ್ತು ನಿರ್ವಹಣೆ' : 'Major Diseases & Prevention'}</span>
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  {diseases.map((dis, idx) => {
                    const dName = val(dis.name);
                    const dSym = val(dis.symptoms);
                    const dPrev = val(dis.prevention);
                    const dOrg = val(dis.organicTreatment);

                    return (
                      <div key={idx} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
                        <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-100">
                          <h5 className="font-bold text-gray-900 text-sm sm:text-base flex items-center gap-2">
                            <span className="w-6 h-6 rounded-lg bg-amber-50 text-amber-700 text-xs font-bold flex items-center justify-center">
                              {idx + 1}
                            </span>
                            <span>{dName}</span>
                          </h5>
                          <VoiceButton text={`${dName}. ${dSym}. ${dPrev}`} lang={language === 'kn' ? 'kn-IN' : 'en-IN'} />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                          <div className="p-3 bg-gray-50 rounded-xl">
                            <span className="font-bold text-gray-800 block mb-1">🔍 {language === 'kn' ? 'ರೋಗ ಲಕ್ಷಣಗಳು' : 'Symptoms'}</span>
                            <p className="text-gray-600 leading-relaxed">{dSym}</p>
                          </div>
                          <div className="p-3 bg-green-50/60 rounded-xl">
                            <span className="font-bold text-green-800 block mb-1">🛡️ {language === 'kn' ? 'ಮುಂಜಾಗ್ರತಾ ಕ್ರಮ' : 'Prevention'}</span>
                            <p className="text-green-900 leading-relaxed">{dPrev}</p>
                          </div>
                          <div className="p-3 bg-teal-50/60 rounded-xl">
                            <span className="font-bold text-teal-800 block mb-1">🌿 {language === 'kn' ? 'ಸಾವಯವ ಪರಿಹಾರ' : 'Organic Treatment'}</span>
                            <p className="text-teal-900 leading-relaxed">{dOrg}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Link to Pesticide Advisory */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 border border-green-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h5 className="font-bold text-green-950 text-sm">
                  {language === 'kn' ? 'ಕೀಟನಾಶಕ ಪ್ರಮಾಣ ಮತ್ತು ಸುರಕ್ಷತಾ ಸಲಹಾ ಪರಿಕರ' : 'Interactive Pesticide Advisory Tool'}
                </h5>
                <p className="text-xs text-green-800 mt-0.5">
                  {language === 'kn' ? 'ನಿಖರವಾದ ಡೋಸೇಜ್, ರಕ್ಷಣಾ ಸಾಧನಗಳು ಮತ್ತು ಕಾಯುವ ಅವಧಿ (PHI) ವಿವರಗಳು' : 'Check authorized dosage, waiting periods (PHI), and safety precautions'}
                </p>
              </div>
              <Link
                to="/pesticide-advisory"
                className="px-4 py-2 bg-green-700 hover:bg-green-800 text-white rounded-xl text-xs font-bold whitespace-nowrap shadow-sm transition"
              >
                {language === 'kn' ? 'ಸಲಹಾ ಪರಿಕರ ತೆರೆಯಿರಿ →' : 'Open Advisory Tool →'}
              </Link>
            </div>
          </div>
        )}

        {/* TAB 5: HARVESTING & STORAGE */}
        {activeTab === 'harvest' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Harvesting Time & Indicators */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-100">
                  <span className="text-2xl">⏳</span>
                  <h4 className="font-bold text-gray-900 text-base">
                    {language === 'kn' ? 'ಕೊಯ್ಲಿನ ಸಮಯ ಮತ್ತು ಲಕ್ಷಣಗಳು' : 'Harvesting Time & Indicators'}
                  </h4>
                </div>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-xs font-bold text-gray-500 uppercase">{language === 'kn' ? 'ಕೊಯ್ಲಿನ ಸಮಯ' : 'Harvesting Time'}</span>
                    <p className="text-gray-900 font-semibold mt-0.5">{harvestTime || duration || '—'}</p>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-500 uppercase">{language === 'kn' ? 'ಪಕ್ವತೆಯ ಲಕ್ಷಣಗಳು' : 'Maturity Indicators'}</span>
                    <p className="text-gray-700 mt-0.5 leading-relaxed">{harvestIndicators || '—'}</p>
                  </div>
                </div>
              </div>

              {/* Harvesting Method */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-100">
                  <span className="text-2xl">🚜</span>
                  <h4 className="font-bold text-gray-900 text-base">
                    {language === 'kn' ? 'ಕೊಯ್ಲು ಮಾಡುವ ವಿಧಾನ' : 'Harvesting Method'}
                  </h4>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {harvestMethod || (language === 'kn' ? 'ಸರಿಯಾದ ಹದದಲ್ಲಿ ಕೈಯಿಂದ ಕೊಯ್ಲು ಮಾಡಿ ಅಥವಾ ಕಂಬೈನ್ ಹಾರ್ವೆಸ್ಟರ್ ಬಳಸಿ.' : 'Harvest in dry weather conditions using manual cutting or mechanical harvesters.')}
                </p>
              </div>

              {/* Storage & Post-Harvest */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm md:col-span-2">
                <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-100">
                  <span className="text-2xl">📦</span>
                  <h4 className="font-bold text-gray-900 text-base">
                    {language === 'kn' ? 'ದಾಸ್ತಾನು ಮತ್ತು ಸುಗ್ಗಿಯ ನಂತರದ ನಿರ್ವಹಣೆ' : 'Post-Harvest Handling & Safe Storage'}
                  </h4>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  {storage || (language === 'kn' ? 'ದಾಸ್ತಾನು ಮಾಡುವ ಮುನ್ನ ಧಾನ್ಯವನ್ನು ಶೇ. 10-12 ತೇವಾಂಶಕ್ಕೆ ಚೆನ್ನಾಗಿ ಒಣಗಿಸಿ.' : 'Dry grain thoroughly to 10–12% moisture content before bagging and storing in cool, rodent-proof bins.')}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 bg-amber-50 rounded-xl text-xs text-amber-900">
                    <span className="font-bold block mb-0.5">☀️ {language === 'kn' ? 'ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗಿಸಿ' : 'Sun Drying'}</span>
                    <span>{language === 'kn' ? 'ತೇವಾಂಶ 10% ಕ್ಕಿಂತ ಕಡಿಮೆ ಇರುವಂತೆ ಖಚಿತಪಡಿಸಿ.' : 'Ensures moisture is below threshold to prevent mold.'}</span>
                  </div>
                  <div className="p-3 bg-green-50 rounded-xl text-xs text-green-900">
                    <span className="font-bold block mb-0.5">🌿 {language === 'kn' ? 'ಒಣ ಬೇವಿನ ಸೊಪ್ಪು' : 'Dry Neem Leaves'}</span>
                    <span>{language === 'kn' ? 'ದಾಸ್ತಾನು ಕೀಟಗಳನ್ನು ನೈಸರ್ಗಿಕವಾಗಿ ತಡೆಯುತ್ತದೆ.' : 'Natural repellent against grain weevils and moths.'}</span>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-xl text-xs text-blue-900">
                    <span className="font-bold block mb-0.5">🐭 {language === 'kn' ? 'ಇಲಿ ಮುಕ್ತ ಕೊಠಡಿ' : 'Rodent Proofing'}</span>
                    <span>{language === 'kn' ? 'ಗೋಣಿಯನ್ನು ಮರದ ಹಲಗೆಯ ಮೇಲೆ ಜೋಡಿಸಿ.' : 'Stack gunny bags on wooden dunnage off the ground.'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mandatory Official Agricultural & Soil Testing Notice Banner */}
        <div className="mt-8 bg-gray-900 text-white rounded-3xl p-6 sm:p-7 shadow-lg relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldExclamationIcon className="w-7 h-7 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-white text-sm sm:text-base">
                  {language === 'kn' ? 'ಅಧಿಕೃತ ಕೃಷಿ ಇಲಾಖೆ ಹಾಗೂ ಮಣ್ಣು ಪರೀಕ್ಷಾ ಮುನ್ನೆಚ್ಚರಿಕೆ' : 'Official Agricultural Extension & Soil Advisory'}
                </h4>
                <p className="text-gray-300 text-xs mt-1 leading-relaxed max-w-3xl">
                  {disclaimer || (language === 'kn'
                    ? 'ಗೊಬ್ಬರದ ಪ್ರಮಾಣ, ಕೀಟನಾಶಕ ಮಿತಿ ಮತ್ತು ಬೀಜದ ಪ್ರಮಾಣವು ಸ್ಥಳೀಯ ಮಣ್ಣು ಮತ್ತು ಹವಾಮಾನಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಬದಲಾಗಬಹುದು. ರಸಗೊಬ್ಬರ ಹಾಕುವ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮಾಡಿಸಿ. ನಿಮ್ಮ ಸ್ಥಳೀಯ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರ (RSK) ಅಥವಾ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರ (KVK) ಅಧಿಕಾರಿಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ.'
                    : 'Agronomic recommendations, dosages, and pest thresholds depend on micro-climate and regional soil conditions. Always test soil prior to fertilizer application and verify chemical guidelines with your nearest Raitha Samparka Kendra (RSK) or KVK extension officers.')}
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate('/assistant', { state: { initialPrompt: language === 'kn' ? `${primaryName} ಬೆಳೆಗೆ ಸಂಬಂಧಿಸಿದಂತೆ ಹತ್ತಿರದ KVK ಅಥವಾ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರದ ಮಾರ್ಗದರ್ಶಿಗಳನ್ನು ತಿಳಿಸಿ.` : `What are the regional KVK recommendations for ${primaryName} in Karnataka?` } })}
              className="px-4 py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-gray-950 font-bold text-xs whitespace-nowrap transition shadow-md flex items-center gap-1.5 self-start sm:self-center"
            >
              <ChatBubbleLeftRightIcon className="w-4 h-4" />
              <span>{language === 'kn' ? 'ಸಹಾಯಕರೊಂದಿಗೆ ಚರ್ಚಿಸಿ' : 'Discuss with AI'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
