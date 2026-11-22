import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  FunnelIcon,
  SparklesIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  InformationCircleIcon,
  ChevronDownIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

const CATEGORIES = [
  { id: 'all', en: 'All Crops', kn: 'ಎಲ್ಲಾ ಬೆಳೆಗಳು', icon: '🌾' },
  { id: 'cereals', en: 'Cereals', kn: 'ಧಾನ್ಯಗಳು', icon: '🌾' },
  { id: 'millets', en: 'Millets', kn: 'ಸಿರಿಧಾನ್ಯಗಳು', icon: '🌿' },
  { id: 'pulses', en: 'Pulses', kn: 'ದ್ವಿದಳ ಧಾನ್ಯಗಳು', icon: '🫘' },
  { id: 'oilseeds', en: 'Oilseeds', kn: 'ಎಣ್ಣೆಕಾಳುಗಳು', icon: '🌻' },
  { id: 'commercial', en: 'Commercial', kn: 'ವಾಣಿಜ್ಯ ಬೆಳೆಗಳು', icon: '💰' },
  { id: 'vegetables', en: 'Vegetables', kn: 'ತರಕಾರಿಗಳು', icon: '🥕' },
  { id: 'fruits', en: 'Fruits', kn: 'ಹಣ್ಣುಗಳು', icon: '🥭' },
  { id: 'spices', en: 'Spices', kn: 'ಸಾಂಬಾರ ಬೆಳೆಗಳು', icon: '🌶️' },
  { id: 'plantation', en: 'Plantation', kn: 'ತೋಟಗಾರಿಕಾ ಬೆಳೆಗಳು', icon: '🌴' },
];

const SEASONS = [
  { id: 'all', en: 'All Seasons', kn: 'ಎಲ್ಲಾ ಋತುಗಳು' },
  { id: 'kharif', en: 'Kharif (Monsoon)', kn: 'ಖಾರಿಫ್ (ಮುಂಗಾರು)' },
  { id: 'rabi', en: 'Rabi (Winter)', kn: 'ರಬಿ (ಹಿಂಗಾರು)' },
  { id: 'summer', en: 'Summer / Zaid', kn: 'ಬೇಸಿಗೆ (ಜೈದ್)' },
  { id: 'yearround', en: 'Year-round', kn: 'ವರ್ಷಪೂರ್ತಿ' },
  { id: 'perennial', en: 'Perennial', kn: 'ಬಹುವಾರ್ಷಿಕ' },
];

const SOIL_OPTIONS = [
  { id: 'all', en: 'Any Soil Type', kn: 'ಯಾವುದೇ ಮಣ್ಣು' },
  { id: 'red', en: 'Red Loam / Red Soil', kn: 'ಕೆಂಪು ಗೋಡು ಮಣ್ಣು' },
  { id: 'black', en: 'Black Soil (Regur)', kn: 'ಕಪ್ಪು ಹತ್ತಿ ಮಣ್ಣು' },
  { id: 'alluvial', en: 'Alluvial Soil', kn: 'ಮೆಕ್ಕಲು ಮಣ್ಣು' },
  { id: 'laterite', en: 'Laterite Soil', kn: 'ಲ್ಯಾಟರೈಟ್ / ಜಂಬಿಟ್ಟಿಗೆ ಮಣ್ಣು' },
  { id: 'sandy', en: 'Sandy Loam', kn: 'ಮರಳು ಮಿಶ್ರಿತ ಗೋಡು ಮಣ್ಣು' },
  { id: 'clayey', en: 'Clayey Soil', kn: 'ಜೇಡಿ ಮಣ್ಣು' }
];

const WATER_OPTIONS = [
  { id: 'all', en: 'Any Water Level', kn: 'ಯಾವುದೇ ನೀರಿನ ಪ್ರಮಾಣ' },
  { id: 'abundant', en: 'High / Flooded / Canal', kn: 'ಹೆಚ್ಚು / ಕಾಲುವೆ ನೀರಾವರಿ' },
  { id: 'moderate', en: 'Moderate (Borewell/Drip)', kn: 'ಮಧ್ಯಮ (ಬೋರ್‌ವೆಲ್/ಹನಿ ನೀರಾವರಿ)' },
  { id: 'rainfed', en: 'Low / Rainfed / Drought-prone', kn: 'ಕಡಿಮೆ / ಮಳೆಯಾಶ್ರಿತ / ಬರ ಪ್ರದೇಶ' }
];

const KARNATAKA_DISTRICTS = [
  'Bagalkote', 'Ballari', 'Belagavi', 'Bengaluru Rural', 'Bengaluru Urban',
  'Bidar', 'Chamarajanagara', 'Chikkaballapura', 'Chikkamagaluru', 'Chitradurga',
  'Dakshina Kannada', 'Davanagere', 'Dharwad', 'Gadag', 'Hassan',
  'Haveri', 'Kalaburagi', 'Kodagu', 'Kolar', 'Koppal',
  'Mandya', 'Mysuru', 'Raichur', 'Ramanagara', 'Shivamogga',
  'Tumakuru', 'Udupi', 'Uttara Kannada', 'Vijayanagara', 'Vijayapura', 'Yadgir'
];

export default function CropSelection() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  // State
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [seasonFilter, setSeasonFilter] = useState('all');
  const [pageSize, setPageSize] = useState(12);

  // Autocomplete suggestions
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchContainerRef = useRef(null);

  // Smart Discovery Modal
  const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);
  const [advisorForm, setAdvisorForm] = useState({
    soil: 'red',
    season: 'kharif',
    water: 'moderate',
    district: 'Mandya'
  });
  const [advisorLoading, setAdvisorLoading] = useState(false);
  const [advisorResults, setAdvisorResults] = useState(null);

  // Fetch crops on mount (with retry & direct backend fallback)
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isMounted = true;
    async function loadCrops() {
      try {
        setLoading(true);
        setError(null);
        let res;
        try {
          res = await fetch('/api/crops');
        } catch (proxyErr) {
          console.warn('/api/crops failed, attempting direct fetch to http://127.0.0.1:5000/api/crops');
          res = await fetch('http://127.0.0.1:5000/api/crops');
        }
        if (!res.ok) throw new Error(`Server returned HTTP ${res.status}`);
        const json = await res.json();
        if (isMounted) {
          const list = Array.isArray(json.data) ? json.data : (Array.isArray(json) ? json : null);
          if (list && list.length > 0) {
            setCrops(list);
            setError(null);
          } else if (list && list.length === 0) {
            setCrops([]);
            setError('EMPTY_DATABASE');
          } else {
            throw new Error('Invalid crop response format');
          }
        }
      } catch (err) {
        console.error('Failed to load crops:', err);
        if (isMounted) {
          setError(err.message || 'API_ERROR');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadCrops();
    return () => { isMounted = false; };
  }, [retryCount, language]);

  // Close suggestions on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Helpers to get localized fields
  const getName = (c, lang) => {
    if (!c) return '';
    if (typeof c.name === 'object') return c.name[lang] || c.name.en || '';
    if (c[lang]?.name) return c[lang].name;
    return c.name || '';
  };

  const getSubName = (c, lang) => {
    const primary = getName(c, lang);
    const secondary = getName(c, lang === 'kn' ? 'en' : 'kn');
    return secondary !== primary ? secondary : '';
  };

  const getCategoryName = (c, lang) => {
    if (typeof c.categoryName === 'object') return c.categoryName[lang] || c.categoryName.en || '';
    if (c[lang]?.category) return c[lang].category;
    const cat = CATEGORIES.find(item => item.id === c.category);
    return cat ? cat[lang] : c.category;
  };

  const getSeason = (c, lang) => {
    if (typeof c.season === 'object') return c.season[lang] || c.season.en || '';
    if (c[lang]?.season) return c[lang].season;
    return c.season || '';
  };

  const getSoil = (c, lang) => {
    if (typeof c.soil === 'object') return c.soil[lang] || c.soil.en || '';
    if (c[lang]?.soil) return c[lang].soil;
    return c.soil || '';
  };

  const getDuration = (c, lang) => {
    if (typeof c.duration === 'object') return c.duration[lang] || c.duration.en || '';
    if (c[lang]?.duration) return c[lang].duration;
    return c.duration || '';
  };

  const getDesc = (c, lang) => {
    if (typeof c.desc === 'object') return c.desc[lang] || c.desc.en || '';
    if (typeof c.overview === 'object') return c.overview[lang] || c.overview.en || '';
    if (c[lang]?.desc) return c[lang].desc;
    if (c[lang]?.overview) return c[lang].overview;
    return '';
  };

  // Instant Autocomplete generator
  useEffect(() => {
    const q = search.trim().toLowerCase();
    if (q.length < 1) {
      setSuggestions([]);
      return;
    }

    const matched = crops.filter(crop => {
      const enName = (crop.name?.en || crop.en?.name || '').toLowerCase();
      const knName = (crop.name?.kn || crop.kn?.name || '').toLowerCase();
      const sciName = (crop.scientificName || '').toLowerCase();
      const synEn = Array.isArray(crop.synonyms?.en) ? crop.synonyms.en.join(' ').toLowerCase() : '';
      const synKn = Array.isArray(crop.synonyms?.kn) ? crop.synonyms.kn.join(' ').toLowerCase() : '';
      const category = (crop.category || '').toLowerCase();
      return (
        enName.includes(q) ||
        knName.includes(q) ||
        sciName.includes(q) ||
        synEn.includes(q) ||
        synKn.includes(q) ||
        category.includes(q) ||
        crop.id.toLowerCase().includes(q)
      );
    }).slice(0, 6);

    setSuggestions(matched);
  }, [search, crops]);

  // Comprehensive Filter Logic
  const filteredCrops = useMemo(() => {
    const q = search.trim().toLowerCase();

    return crops.filter(crop => {
      // 1. Category Filter
      if (activeCategory !== 'all') {
        const cat = (crop.category || '').toLowerCase();
        if (activeCategory === 'plantation') {
          const isPlantation = cat === 'plantation' || (Array.isArray(crop.tags) && crop.tags.includes('plantation'));
          if (!isPlantation) return false;
        } else if (cat !== activeCategory) {
          return false;
        }
      }

      // 2. Season Filter
      if (seasonFilter !== 'all') {
        const seasonEn = (crop.season?.en || crop.en?.season || '').toLowerCase();
        const seasonKn = (crop.season?.kn || crop.kn?.season || '').toLowerCase();
        const fullSeason = `${seasonEn} ${seasonKn}`;

        if (seasonFilter === 'kharif' && !fullSeason.includes('kharif') && !fullSeason.includes('ಖಾರಿಫ್') && !fullSeason.includes('ಮುಂಗಾರು')) {
          return false;
        }
        if (seasonFilter === 'rabi' && !fullSeason.includes('rabi') && !fullSeason.includes('ರಬಿ') && !fullSeason.includes('ಹಿಂಗಾರು')) {
          return false;
        }
        if (seasonFilter === 'summer' && !fullSeason.includes('summer') && !fullSeason.includes('zaid') && !fullSeason.includes('ಬೇಸಿಗೆ') && !fullSeason.includes('ಜೈದ್')) {
          return false;
        }
        if (seasonFilter === 'yearround' && !fullSeason.includes('year-round') && !fullSeason.includes('ವರ್ಷಪೂರ್ತಿ')) {
          return false;
        }
        if (seasonFilter === 'perennial' && !fullSeason.includes('perennial') && !fullSeason.includes('ಬಹುವಾರ್ಷಿಕ')) {
          return false;
        }
      }

      // 3. Search Query
      if (q) {
        const qNorm = q.normalize('NFC');
        const enName = (crop.name?.en || crop.en?.name || '').toLowerCase();
        const knName = (crop.name?.kn || crop.kn?.name || '').normalize('NFC').toLowerCase();
        const sciName = (crop.scientificName || '').toLowerCase();
        const regional = (crop.regionalNames || '').toLowerCase();
        const synEn = Array.isArray(crop.synonyms?.en) ? crop.synonyms.en.join(' ').toLowerCase() : '';
        const synKn = Array.isArray(crop.synonyms?.kn) ? crop.synonyms.kn.join(' ').toLowerCase() : '';
        const synArr = Array.isArray(crop.synonyms) ? crop.synonyms.join(' ').toLowerCase() : '';
        const synonyms = `${synEn} ${synKn} ${synArr}`.normalize('NFC').toLowerCase();
        const cat = (crop.category || '').toLowerCase();
        const catEn = (crop.categoryName?.en || '').toLowerCase();
        const catKn = (crop.categoryName?.kn || '').normalize('NFC').toLowerCase();
        const descEn = (crop.overview?.en || crop.desc?.en || '').toLowerCase();
        const descKn = (crop.overview?.kn || crop.desc?.kn || '').normalize('NFC').toLowerCase();

        const match =
          enName.includes(q) ||
          knName.includes(qNorm) ||
          sciName.includes(q) ||
          regional.includes(q) ||
          synonyms.includes(qNorm) ||
          cat.includes(q) ||
          catEn.includes(q) ||
          catKn.includes(qNorm) ||
          descEn.includes(q) ||
          descKn.includes(qNorm) ||
          crop.id.toLowerCase().includes(q);

        if (!match) return false;
      }

      return true;
    });
  }, [crops, search, activeCategory, seasonFilter]);

  // Reset page size when filter changes
  useEffect(() => {
    setPageSize(12);
  }, [search, activeCategory, seasonFilter]);

  // Slice for pagination
  const displayedCrops = useMemo(() => {
    return filteredCrops.slice(0, pageSize);
  }, [filteredCrops, pageSize]);

  // Counts by category (calculated dynamically from actual loaded data)
  const categoryCounts = useMemo(() => {
    const counts = { all: crops.length };
    CATEGORIES.forEach(cat => {
      if (cat.id !== 'all') counts[cat.id] = 0;
    });
    crops.forEach(c => {
      const cat = (c.category || '').toLowerCase();
      if (counts[cat] !== undefined) {
        counts[cat] += 1;
      }
      if (Array.isArray(c.tags) && c.tags.map(t => t.toLowerCase()).includes('plantation')) {
        counts['plantation'] = (counts['plantation'] || 0) + 1;
      }
    });
    return counts;
  }, [crops]);

  // Handle Smart Discovery
  const handleRunAdvisor = async () => {
    try {
      setAdvisorLoading(true);
      const res = await fetch('/api/crops/discover', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(advisorForm)
      });
      const data = await res.json();
      if (data.success) {
        setAdvisorResults(data.data);
      }
    } catch (err) {
      console.error('Advisor request error:', err);
    } finally {
      setAdvisorLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-slate-50 to-green-50/20 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero Header */}
        <div className="text-center mb-8 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-100 text-green-800 text-xs font-semibold mb-3 tracking-wide">
            <span>🌾</span>
            <span>{language === 'kn' ? 'ಕರ್ನಾಟಕ ಕೃಷಿ ನಿರ್ದೇಶಿಕೆ' : 'Karnataka Agricultural Directory'}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span>
            <span>{crops.length || 75}+ {language === 'kn' ? 'ಬೆಳೆಗಳು' : 'Crops'}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            {t('crops.title') || (language === 'kn' ? 'ಬೆಳೆ ಆಯ್ಕೆ ಮತ್ತು ಅನ್ವೇಷಣೆ' : 'Crop Selection & Discovery')}
          </h1>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto text-sm sm:text-base">
            {t('crops.subtitle') || (language === 'kn'
              ? 'ಕರ್ನಾಟಕದ 75+ ಬೆಳೆಗಳ ಸಮಗ್ರ ಕೃಷಿ ಮಾಹಿತಿ ಮಾರ್ಗದರ್ಶಿ'
              : 'Comprehensive agricultural guide for 75+ Karnataka crops')}
          </p>

          {/* Smart AI Crop Advisor Button */}
          <div className="mt-4">
            <button
              onClick={() => setIsAdvisorOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <SparklesIcon className="w-4 h-4 text-yellow-300 animate-pulse" />
              <span>{t('crops.smartAdvisor') || (language === 'kn' ? 'ಸ್ಮಾರ್ಟ್ ಬೆಳೆ ಶಿಫಾರಸು (AI)' : 'Smart AI Crop Advisor')}</span>
            </button>
          </div>
        </div>

        {/* Search Bar + Controls */}
        <div className="max-w-3xl mx-auto mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Input with Autocomplete */}
            <div className="relative flex-1" ref={searchContainerRef}>
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  placeholder={t('crops.searchPlaceholder') || (language === 'kn' ? 'ಬೆಳೆ ಹುಡುಕಿ (ಉದಾ: ಭತ್ತ, Tomato, Groundnut, ಅಡಿಕೆ)...' : 'Search crops (e.g. Rice, ಭತ್ತ, Tomato, Groundnut, ಅಡಿಕೆ)...')}
                  className="w-full pl-11 pr-10 py-3 rounded-2xl border border-gray-200 bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 shadow-sm transition-all text-sm sm:text-base"
                />
                {search && (
                  <button
                    onClick={() => {
                      setSearch('');
                      setShowSuggestions(false);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition"
                    title={t('crops.clearSearch') || 'Clear'}
                  >
                    <XMarkIcon className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* Autocomplete Dropdown */}
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute z-30 left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden divide-y divide-gray-100">
                  <div className="px-3.5 py-2 bg-gray-50 text-xs font-semibold text-gray-500 flex items-center justify-between">
                    <span>{language === 'kn' ? 'ಸೂಚಿಸಲಾದ ಬೆಳೆಗಳು' : 'Suggested Crops'}</span>
                    <span className="text-[10px] text-gray-400">{suggestions.length} {language === 'kn' ? 'ಫಲಿತಾಂಶಗಳು' : 'matches'}</span>
                  </div>
                  {suggestions.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        setShowSuggestions(false);
                        navigate(`/crops/${item.id}`);
                      }}
                      className="px-4 py-3 hover:bg-green-50/80 cursor-pointer flex items-center justify-between transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{item.emoji || '🌱'}</span>
                        <div>
                          <div className="text-sm font-bold text-gray-800 group-hover:text-green-700">
                            {getName(item, language)}
                            <span className="text-xs font-normal text-gray-400 ml-2">
                              ({getSubName(item, language)})
                            </span>
                          </div>
                          <div className="text-xs text-gray-500 italic">
                            {item.scientificName} • <span className="capitalize text-green-600 font-medium">{getCategoryName(item, language)}</span>
                          </div>
                        </div>
                      </div>
                      <ArrowRightIcon className="w-4 h-4 text-gray-300 group-hover:text-green-600 group-hover:translate-x-1 transition-all" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Season Filter Dropdown */}
            <div className="relative sm:w-56">
              <FunnelIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              <select
                value={seasonFilter}
                onChange={(e) => setSeasonFilter(e.target.value)}
                className="w-full pl-10 pr-8 py-3 rounded-2xl border border-gray-200 bg-white text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 shadow-sm appearance-none cursor-pointer transition font-medium"
              >
                {SEASONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {language === 'kn' ? s.kn : s.en}
                  </option>
                ))}
              </select>
              <ChevronDownIcon className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Search Hint */}
          <div className="flex items-center justify-between mt-2.5 px-2 text-xs text-gray-500">
            <span className="truncate">
              💡 {t('crops.searchHint') || (language === 'kn' ? 'ಹುಡುಕಿ ನೋಡಿ: Rice, ಭತ್ತ, Tomato, ಟೊಮೇಟೊ, Groundnut, ಅಡಿಕೆ...' : 'Try: Rice, ಭತ್ತ, Tomato, ಟೊಮೇಟೊ, Groundnut, ಅಡಿಕೆ...')}
            </span>
            {(search || activeCategory !== 'all' || seasonFilter !== 'all') && (
              <button
                onClick={() => {
                  setSearch('');
                  setActiveCategory('all');
                  setSeasonFilter('all');
                }}
                className="text-green-700 hover:text-green-800 font-semibold underline ml-2 whitespace-nowrap"
              >
                {t('crops.clearFilters') || (language === 'kn' ? 'ಫಿಲ್ಟರ್ ಮರುಹೊಂದಿಸಿ' : 'Clear filters')}
              </button>
            )}
          </div>
        </div>

        {/* Category Pills (Horizontal Scrollable) */}
        <div className="mb-8 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-200">
          <div className="flex items-center gap-2 min-w-max px-1">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              const count = categoryCounts[cat.id] ?? (cat.id === 'all' ? crops.length : 0);

              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'bg-green-700 text-white shadow-md shadow-green-700/20 scale-[1.02]'
                      : 'bg-white text-gray-700 hover:bg-gray-100/80 border border-gray-200/80 shadow-sm'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{language === 'kn' ? cat.kn : cat.en}</span>
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                      isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Crop Results Header */}
        <div className="flex items-center justify-between mb-4 px-1 text-xs sm:text-sm text-gray-500">
          <div>
            {language === 'kn'
              ? `${filteredCrops.length} ಬೆಳೆಗಳು ಲಭ್ಯವಿದೆ`
              : `Found ${filteredCrops.length} crop${filteredCrops.length !== 1 ? 's' : ''}`}
            {activeCategory !== 'all' && (
              <span className="font-semibold text-green-700 ml-1">
                • {language === 'kn' ? CATEGORIES.find(c => c.id === activeCategory)?.kn : CATEGORIES.find(c => c.id === activeCategory)?.en}
              </span>
            )}
          </div>
          <div>
            {language === 'kn'
              ? `${filteredCrops.length} ರಲ್ಲಿ ${Math.min(displayedCrops.length, filteredCrops.length)} ತೋರಿಸಲಾಗಿದೆ`
              : `Showing ${Math.min(displayedCrops.length, filteredCrops.length)} of ${filteredCrops.length}`}
          </div>
        </div>

        {/* Loading Spinner */}
        {loading && crops.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <ArrowPathIcon className="w-10 h-10 text-green-600 animate-spin mb-3" />
            <p className="text-gray-600 font-medium">
              {language === 'kn' ? 'ಬೆಳೆಗಳ ಮಾಹಿತಿ ಲೋಡ್ ಆಗುತ್ತಿದೆ...' : 'Loading crops catalog...'}
            </p>
          </div>
        )}

        {/* Error State with Retry Button */}
        {!loading && error && error !== 'EMPTY_DATABASE' && crops.length === 0 && (
          <div className="bg-white rounded-3xl border border-red-200 p-8 sm:p-12 text-center max-w-lg mx-auto shadow-sm my-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center text-3xl">
              ⚠️
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {language === 'kn' ? 'ಬೆಳೆಗಳ ಮಾಹಿತಿಯನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ' : 'Failed to Load Crop Data'}
            </h3>
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              {error.includes('Server returned') || error.includes('Could not load') || error === 'API_ERROR'
                ? (language === 'kn'
                    ? 'ಬ್ಯಾಕೆಂಡ್ ಸರ್ವರ್‌ನೊಂದಿಗೆ ಸಂಪರ್ಕ ಸಾಧಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ. ದಯವಿಟ್ಟು ಸರ್ವರ್ (ಪೋರ್ಟ್ 5000) ಚಾಲನೆಯಲ್ಲಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.'
                    : 'Unable to connect to the AgroGuide backend server. Please verify the server is running on port 5000.')
                : error}
            </p>
            <button
              onClick={() => setRetryCount((prev) => prev + 1)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-green-700 hover:bg-green-800 text-white font-bold text-sm shadow-sm transition"
            >
              <ArrowPathIcon className="w-4 h-4" />
              <span>{language === 'kn' ? 'ಮರುಪ್ರಯತ್ನಿಸಿ' : 'Retry Loading'}</span>
            </button>
          </div>
        )}

        {/* Empty Database State */}
        {!loading && (error === 'EMPTY_DATABASE' || (!error && crops.length === 0)) && (
          <div className="bg-white rounded-3xl border border-amber-200 p-8 sm:p-12 text-center max-w-lg mx-auto shadow-sm my-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center text-3xl">
              🌱
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {language === 'kn' ? 'ಬೆಳೆಗಳ ದತ್ತಾಂಶ ಖಾಲಿಯಾಗಿದೆ' : 'Crop Database Empty'}
            </h3>
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              {language === 'kn'
                ? 'ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಯಾವುದೇ ಬೆಳೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೃಷಿ ದತ್ತಾಂಶವನ್ನು ಮರುಲೋಡ್ ಮಾಡಿ.'
                : 'No crops found in the database. Please verify crop seed data.'}
            </p>
            <button
              onClick={() => setRetryCount((prev) => prev + 1)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-green-700 hover:bg-green-800 text-white font-bold text-sm shadow-sm transition"
            >
              <ArrowPathIcon className="w-4 h-4" />
              <span>{language === 'kn' ? 'ಮರುಪ್ರಯತ್ನಿಸಿ' : 'Check Again'}</span>
            </button>
          </div>
        )}

        {/* Empty Search/Filter Results State (Crops exist in DB, but filter matched 0) */}
        {!loading && crops.length > 0 && filteredCrops.length === 0 && (
          <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center max-w-lg mx-auto shadow-sm my-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-amber-50 rounded-2xl flex items-center justify-center text-3xl">
              🔍
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">
              {t('crops.noCropsFound') || (language === 'kn' ? 'ಯಾವುದೇ ಬೆಳೆ ಕಂಡುಬಂದಿಲ್ಲ' : 'No crops found matching your search')}
            </h3>
            <p className="text-gray-500 text-sm mb-6">
              {language === 'kn'
                ? 'ಬೇರೆ ಬೆಳೆಯ ಹೆಸರು ಅಥವಾ ವರ್ಗವನ್ನು ಹುಡುಕಿ ನೋಡಿ.'
                : 'Try adjusting your search query, clearing filters, or browsing other categories.'}
            </p>
            <button
              onClick={() => {
                setSearch('');
                setActiveCategory('all');
                setSeasonFilter('all');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-700 hover:bg-green-800 text-white font-semibold text-sm shadow-sm transition"
            >
              <ArrowPathIcon className="w-4 h-4" />
              <span>{t('crops.clearFilters') || (language === 'kn' ? 'ಎಲ್ಲಾ ಫಿಲ್ಟರ್ ಮರುಹೊಂದಿಸಿ' : 'Reset all filters')}</span>
            </button>
          </div>
        )}

        {/* Crop Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {displayedCrops.map((crop, idx) => {
            const primaryName = getName(crop, language);
            const secondaryName = getSubName(crop, language);
            const catName = getCategoryName(crop, language);
            const seasonText = getSeason(crop, language);
            const durationText = getDuration(crop, language);
            const desc = getDesc(crop, language);
            const colorGradient = crop.color || 'from-green-500 to-emerald-600';

            return (
              <div
                key={crop.id}
                onClick={() => navigate(`/crops/${crop.id}`)}
                className="group cursor-pointer bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Color Accent */}
                  <div className={`h-2.5 bg-gradient-to-r ${colorGradient}`} />

                  <div className="p-5">
                    {/* Header: Icon & Category Tag */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-4xl shadow-inner group-hover:scale-110 transition-transform duration-300">
                        {crop.emoji || '🌱'}
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-[11px] font-semibold text-green-700 bg-green-50 border border-green-200/60 px-2.5 py-0.5 rounded-full capitalize">
                          {catName}
                        </span>
                        {durationText && (
                          <span className="text-[10px] text-gray-500 font-medium">
                            ⏱️ {durationText}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Crop Name */}
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-green-700 transition-colors leading-tight">
                      {primaryName}
                    </h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      {secondaryName && (
                        <span className="text-xs text-gray-500 font-medium">
                          {secondaryName}
                        </span>
                      )}
                      {crop.scientificName && (
                        <span className="text-[11px] text-gray-400 italic">
                          ({crop.scientificName})
                        </span>
                      )}
                    </div>

                    {/* Season Tag */}
                    <div className="mt-2.5">
                      <span className="inline-block text-[11px] font-medium text-amber-800 bg-amber-50 border border-amber-200/50 px-2 py-0.5 rounded-md">
                        🌤️ {seasonText}
                      </span>
                    </div>

                    {/* Short Description */}
                    <p className="text-gray-600 text-xs sm:text-sm mt-3 leading-relaxed line-clamp-2">
                      {desc}
                    </p>
                  </div>
                </div>

                {/* Card Footer: View Details Action */}
                <div className="px-5 py-3.5 bg-gray-50/60 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-green-700 group-hover:bg-green-50/80 transition-colors">
                  <span>{t('crops.viewDetails') || (language === 'kn' ? 'ವಿವರಗಳನ್ನು ನೋಡಿ' : 'View Details')}</span>
                  <div className="w-6 h-6 rounded-full bg-white shadow-xs flex items-center justify-center group-hover:bg-green-700 group-hover:text-white transition-all">
                    <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Load More Button */}
        {displayedCrops.length < filteredCrops.length && (
          <div className="text-center mt-10">
            <button
              onClick={() => setPageSize((prev) => prev + 12)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white hover:bg-gray-50 border border-gray-300 shadow-sm text-gray-800 font-bold text-sm hover:border-green-500 transition-all"
            >
              <span>{t('crops.loadMore') || (language === 'kn' ? 'ಹೆಚ್ಚಿನ ಬೆಳೆಗಳನ್ನು ತೋರಿಸಿ' : 'Load More Crops')}</span>
              <span className="text-xs text-gray-400">
                ({filteredCrops.length - displayedCrops.length} {language === 'kn' ? 'ಉಳಿದಿದೆ' : 'more'})
              </span>
            </button>
          </div>
        )}

        {/* All Loaded Footer */}
        {displayedCrops.length >= filteredCrops.length && filteredCrops.length > 0 && (
          <div className="text-center mt-10 text-xs text-gray-400">
            ✓ {t('crops.allLoaded', { total: filteredCrops.length }) || (language === 'kn'
              ? `ಎಲ್ಲಾ ${filteredCrops.length} ಬೆಳೆಗಳು ಪ್ರದರ್ಶಿಸಲ್ಪಟ್ಟಿವೆ`
              : `All ${filteredCrops.length} crops displayed`)}
          </div>
        )}

      </div>

      {/* Smart AI Crop Advisor Modal */}
      {isAdvisorOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100 max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => {
                setIsAdvisorOpen(false);
                setAdvisorResults(null);
              }}
              className="absolute right-5 top-5 p-2 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center text-white text-2xl shadow-md">
                🤖
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  {t('crops.smartAdvisor') || (language === 'kn' ? 'ಸ್ಮಾರ್ಟ್ ಬೆಳೆ ಶಿಫಾರಸು (AI)' : 'Smart AI Crop Advisor')}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500">
                  {t('crops.advisorSubtitle') || (language === 'kn'
                    ? 'ನಿಮ್ಮ ಮಣ್ಣು, ಋತು ಮತ್ತು ನೀರಿನ ಲಭ್ಯತೆಗೆ ಸೂಕ್ತವಾದ ಬೆಳೆಗಳನ್ನು ಕಂಡುಕೊಳ್ಳಿ'
                    : 'Get tailored crop recommendations for your soil, season, and water availability')}
                </p>
              </div>
            </div>

            {/* Advisor Form */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
              {/* Soil */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  {t('crops.selectSoil') || (language === 'kn' ? 'ಮಣ್ಣಿನ ಪ್ರಕಾರ' : 'Soil Type')}
                </label>
                <select
                  value={advisorForm.soil}
                  onChange={(e) => setAdvisorForm({ ...advisorForm, soil: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium focus:ring-2 focus:ring-green-500 focus:outline-none"
                >
                  {SOIL_OPTIONS.filter(o => o.id !== 'all').map(opt => (
                    <option key={opt.id} value={opt.id}>{language === 'kn' ? opt.kn : opt.en}</option>
                  ))}
                </select>
              </div>

              {/* Season */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  {t('crops.selectSeason') || (language === 'kn' ? 'ಉದ್ದೇಶಿತ ಋತು' : 'Target Season')}
                </label>
                <select
                  value={advisorForm.season}
                  onChange={(e) => setAdvisorForm({ ...advisorForm, season: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium focus:ring-2 focus:ring-green-500 focus:outline-none"
                >
                  {SEASONS.filter(s => s.id !== 'all').map(opt => (
                    <option key={opt.id} value={opt.id}>{language === 'kn' ? opt.kn : opt.en}</option>
                  ))}
                </select>
              </div>

              {/* Water */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  {t('crops.selectWater') || (language === 'kn' ? 'ನೀರಿನ ಲಭ್ಯತೆ' : 'Water Availability')}
                </label>
                <select
                  value={advisorForm.water}
                  onChange={(e) => setAdvisorForm({ ...advisorForm, water: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium focus:ring-2 focus:ring-green-500 focus:outline-none"
                >
                  {WATER_OPTIONS.filter(w => w.id !== 'all').map(opt => (
                    <option key={opt.id} value={opt.id}>{language === 'kn' ? opt.kn : opt.en}</option>
                  ))}
                </select>
              </div>

              {/* District */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  {t('crops.selectDistrict') || (language === 'kn' ? 'ನಿಮ್ಮ ಕರ್ನಾಟಕ ಜಿಲ್ಲೆ' : 'Your Karnataka District')}
                </label>
                <select
                  value={advisorForm.district}
                  onChange={(e) => setAdvisorForm({ ...advisorForm, district: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium focus:ring-2 focus:ring-green-500 focus:outline-none"
                >
                  {KARNATAKA_DISTRICTS.map(dist => (
                    <option key={dist} value={dist}>{dist}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleRunAdvisor}
              disabled={advisorLoading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white font-bold text-sm shadow-md transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {advisorLoading ? (
                <>
                  <ArrowPathIcon className="w-5 h-5 animate-spin" />
                  <span>{language === 'kn' ? 'ಶಿಫಾರಸುಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...' : 'Analyzing recommendations...'}</span>
                </>
              ) : (
                <>
                  <SparklesIcon className="w-5 h-5 text-yellow-300" />
                  <span>{t('crops.findCrops') || (language === 'kn' ? 'ಶಿಫಾರಸು ಬೆಳೆಗಳನ್ನು ಹುಡುಕಿ' : 'Find Recommended Crops')}</span>
                </>
              )}
            </button>

            {/* Results Display */}
            {advisorResults && (
              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                    <CheckCircleIcon className="w-5 h-5 text-green-600" />
                    <span>{t('crops.recommendations') || (language === 'kn' ? 'ನಿಮಗಾಗಿ ಶಿಫಾರಸು ಮಾಡಲಾದ ಬೆಳೆಗಳು' : 'Recommended Crops for You')}</span>
                  </h4>
                  {advisorResults.aiExplanation && (
                    <span className="text-[10px] bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-medium">
                      🤖 AI Powered
                    </span>
                  )}
                </div>

                {advisorResults.aiExplanation && (
                  <p className="text-xs text-gray-600 bg-green-50/70 p-3 rounded-xl border border-green-100 mb-4 leading-relaxed">
                    {advisorResults.aiExplanation}
                  </p>
                )}

                <div className="space-y-3">
                  {advisorResults.recommendations?.slice(0, 5).map((rec, i) => (
                    <div
                      key={rec.id}
                      onClick={() => {
                        setIsAdvisorOpen(false);
                        navigate(`/crops/${rec.id}`);
                      }}
                      className="p-3.5 bg-gray-50 hover:bg-green-50 rounded-xl border border-gray-200 hover:border-green-300 cursor-pointer transition flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{rec.emoji || '🌱'}</span>
                        <div>
                          <div className="text-sm font-bold text-gray-900 group-hover:text-green-700">
                            {language === 'kn' ? rec.name?.kn || rec.name : rec.name?.en || rec.name}
                            <span className="text-xs text-gray-400 font-normal ml-2">
                              {language === 'kn' ? rec.categoryName?.kn : rec.categoryName?.en}
                            </span>
                          </div>
                          <div className="text-xs text-gray-500">
                            {language === 'kn' ? rec.reason?.kn : rec.reason?.en}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                          {rec.matchScore}%
                        </span>
                        <ArrowRightIcon className="w-4 h-4 text-gray-400 group-hover:text-green-600 group-hover:translate-x-0.5 transition" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
