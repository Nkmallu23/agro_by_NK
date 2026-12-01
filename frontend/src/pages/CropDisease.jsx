import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { apiFetch } from '../config/api';
import Card from '../components/Card';
import SearchBar from '../components/SearchBar';
import VoiceButton from '../components/VoiceButton';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  ChevronDownIcon,
  ChevronUpIcon,
  ShieldCheckIcon,
  BeakerIcon,
  BookOpenIcon,
  FunnelIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const PROBLEM_TYPE_OPTIONS = [
  { id: 'all', en: 'All Problem Types', kn: 'ಎಲ್ಲಾ ಸಮಸ್ಯೆ ವಿಧಗಳು' },
  { id: 'diseases', en: 'All Diseases', kn: 'ಎಲ್ಲಾ ರೋಗಗಳು' },
  { id: 'pests', en: 'All Insect & Mite Pests', kn: 'ಎಲ್ಲಾ ಕೀಟ ಮತ್ತು ನುಸಿಗಳು' },
  { id: 'disorders', en: 'Nutrient & Abiotic Disorders', kn: 'ಪೋಷಕಾಂಶ ಮತ್ತು ಪರಿಸರ ಅಸ್ವಸ್ಥತೆಗಳು' },
  { id: 'fungal_disease', en: 'Fungal Diseases', kn: 'ಶಿಲೀಂಧ್ರ ರೋಗಗಳು' },
  { id: 'oomycete_disease', en: 'Oomycete Diseases', kn: 'ಓಮೈಸೀಟ್ ರೋಗಗಳು' },
  { id: 'bacterial_disease', en: 'Bacterial Diseases', kn: 'ಬ್ಯಾಕ್ಟೀರಿಯಾ ರೋಗಗಳು' },
  { id: 'viral_disease', en: 'Viral Diseases', kn: 'ವೈರಸ್ ರೋಗಗಳು' },
  { id: 'phytoplasma_disease', en: 'Phytoplasma Diseases', kn: 'ಫೈಟೋಪ್ಲಾಸ್ಮಾ ರೋಗಗಳು' },
  { id: 'insect_pest', en: 'Insect Pests', kn: 'ಕೀಟ ಬಾಧೆಗಳು' },
  { id: 'mite', en: 'Mite Pests', kn: 'ನುಸಿ ಬಾಧೆಗಳು' },
  { id: 'nutrient_deficiency', en: 'Nutrient Deficiencies', kn: 'ಪೋಷಕಾಂಶ ಕೊರತೆ' },
  { id: 'physiological_disorder', en: 'Physiological / Waterlogging Stress', kn: 'ಶಾರೀರಿಕ / ನೀರು ನಿಲ್ಲುವ ಒತ್ತಡ' }
];

const PLANT_PART_OPTIONS = [
  { id: 'all', en: 'All Plant Parts', kn: 'ಸಸ್ಯದ ಎಲ್ಲಾ ಭಾಗಗಳು' },
  { id: 'leaf', en: 'Leaf / Foliage', kn: 'ಎಲೆ / ಚಿಗುರು' },
  { id: 'stem', en: 'Stem / Branch / Collar', kn: 'ಕಾಂಡ / ಕೊಂಬೆ / ಬುಡ' },
  { id: 'root', en: 'Root / Tuber / Rhizome', kn: 'ಬೇರು / ಗಡ್ಡೆ' },
  { id: 'flower', en: 'Flower / Panicle / Bud', kn: 'ಹೂವು / ತೆನೆ / ಮೊಗ್ಗು' },
  { id: 'fruit', en: 'Fruit / Pod / Grain', kn: 'ಹಣ್ಣು / ಕಾಯಿ / ಕಾಳು' },
  { id: 'whole_plant', en: 'Whole Plant / Canopy', kn: 'ಸಂಪೂರ್ಣ ಸಸ್ಯ' }
];

const CROP_CATEGORY_OPTIONS = [
  { id: 'all', en: 'All Crop Categories', kn: 'ಎಲ್ಲಾ ಬೆಳೆ ವರ್ಗಗಳು' },
  { id: 'cereals', en: 'Cereals', kn: 'ಧಾನ್ಯಗಳು' },
  { id: 'millets', en: 'Millets', kn: 'ಸಿರಿಧಾನ್ಯಗಳು' },
  { id: 'pulses', en: 'Pulses & Legumes', kn: 'ದ್ವಿದಳ ಧಾನ್ಯಗಳು' },
  { id: 'oilseeds', en: 'Oilseeds', kn: 'ಎಣ್ಣೆಕಾಳುಗಳು' },
  { id: 'vegetables', en: 'Vegetables', kn: 'ತರಕಾರಿಗಳು' },
  { id: 'fruits', en: 'Fruits', kn: 'ಹಣ್ಣುಗಳು' },
  { id: 'commercial', en: 'Commercial & Plantation', kn: 'ವಾಣಿಜ್ಯ ಮತ್ತು ತೋಟಗಾರಿಕೆ' },
  { id: 'spices', en: 'Spices & Medicinal', kn: 'ಮಸಾಲೆ ಮತ್ತು ಔಷಧೀಯ' }
];

export default function CropDisease() {
  const { language } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const isKn = language === 'kn';

  const [stats, setStats] = useState(null);
  const [crops, setCrops] = useState([]);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters synced with URL query params
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCropId, setSelectedCropId] = useState(searchParams.get('crop') || 'all');
  const [selectedProblemType, setSelectedProblemType] = useState('all');
  const [selectedPlantPart, setSelectedPlantPart] = useState('all');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, totalPages: 1, limit: 12 });
  const [expandedIds, setExpandedIds] = useState({});

  // Load dynamic stats and all 75 crops once on mount
  useEffect(() => {
    let active = true;
    Promise.all([
      apiFetch('/api/diseases/stats').then((r) => r.json()),
      apiFetch('/api/diseases/crops').then((r) => r.json())
    ])
      .then(([statsJson, cropsJson]) => {
        if (!active) return;
        if (statsJson?.success) setStats(statsJson.stats);
        if (cropsJson?.success && Array.isArray(cropsJson.crops)) setCrops(cropsJson.crops);
      })
      .catch((err) => {
        console.warn('Failed to fetch knowledge metadata:', err);
      });
    return () => { active = false; };
  }, []);

  // Filter crop dropdown options by selected crop category
  const filteredCrops = useMemo(() => {
    if (selectedCategory === 'all') return crops;
    return crops.filter((c) => c.category === selectedCategory);
  }, [crops, selectedCategory]);

  // Fetch filtered & paginated problems from shared backend API
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    const params = new URLSearchParams({
      page: String(page),
      limit: '12',
      includeUniversal: 'true'
    });
    if (selectedCropId && selectedCropId !== 'all') params.set('cropId', selectedCropId);
    if (selectedCategory && selectedCategory !== 'all') params.set('cropCategory', selectedCategory);
    if (selectedProblemType && selectedProblemType !== 'all') params.set('problemType', selectedProblemType);
    if (selectedPlantPart && selectedPlantPart !== 'all') params.set('plantPart', selectedPlantPart);
    if (searchQuery.trim()) params.set('q', searchQuery.trim());

    apiFetch(`/api/diseases?${params.toString()}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (!active) return;
        setRecords(Array.isArray(json.data) ? json.data : []);
        setPagination({
          total: json.total || 0,
          totalPages: json.totalPages || 1,
          limit: json.limit || 12
        });
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Failed to load agricultural knowledge records.');
        setLoading(false);
      });

    return () => { active = false; };
  }, [selectedCropId, selectedCategory, selectedProblemType, selectedPlantPart, searchQuery, page]);

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedCropId('all');
    setSelectedProblemType('all');
    setSelectedPlantPart('all');
    setPage(1);
    setSearchParams({});
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedCropId !== 'all' ||
    selectedProblemType !== 'all' ||
    selectedPlantPart !== 'all';

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-green-800 via-emerald-800 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-emerald-100 text-xs font-bold">
              <BookOpenIcon className="w-4 h-4" />
              <span>{isKn ? 'ಏಕೀಕೃತ ಕೃಷಿ ಜ್ಞಾನ ಭಂಡಾರ' : 'Unified Crop Protection Knowledge Base'}</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              {isKn ? 'ಬೆಳೆ ರೋಗಗಳು, ಕೀಟ ಬಾಧೆ ಮತ್ತು ಅಸ್ವಸ್ಥತೆಗಳ ಮಾರ್ಗದರ್ಶಿ' : 'Crop Diseases, Pests & Disorders Directory'}
            </h1>
            <p className="text-sm text-emerald-100 max-w-3xl">
              {isKn
                ? 'ಎಲ್ಲಾ ಬೆಳೆಗಳ ರೋಗಗಳು, ಕೀಟ ಬಾಧೆಗಳು, ಪೋಷಕಾಂಶ ಕೊರತೆ ಹಾಗೂ ICAR/CIBRC ಸಮಗ್ರ ನಿರ್ವಹಣಾ (IPM) ಮಾಹಿತಿಯನ್ನು ಹುಡುಕಿ.'
                : 'Explore verified plant diseases, insect & mite pests, nutrient deficiencies, differential identification, and ICAR/IPM management across all supported crops.'}
            </p>
          </div>
          <Link
            to="/scanner"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold shadow transition-colors shrink-0"
          >
            <span>📸</span>
            <span>{isKn ? 'ಸ್ಮಾರ್ಟ್ ಸ್ಕ್ಯಾನರ್ ತೆರೆಯಿರಿ' : 'Open Smart Scanner'}</span>
          </Link>
        </div>

        {/* Dynamic Coverage Counters (Loaded live from /api/diseases/stats) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3.5 border border-white/15">
            <div className="text-xs text-emerald-200 font-semibold">
              {isKn ? 'ಒಟ್ಟು ಬೆಂಬಲಿತ ಬೆಳೆಗಳು' : 'Supported Crops'}
            </div>
            <div className="text-2xl font-black mt-0.5">
              {stats ? stats.totalSupportedCrops : '—'}
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3.5 border border-white/15">
            <div className="text-xs text-emerald-200 font-semibold">
              {isKn ? 'ದೃಢೀಕೃತ ರೋಗ ದಾಖಲೆಗಳು' : 'Disease Records'}
            </div>
            <div className="text-2xl font-black mt-0.5">
              {stats ? stats.totalDiseases : '—'}
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3.5 border border-white/15">
            <div className="text-xs text-emerald-200 font-semibold">
              {isKn ? 'ಕೀಟ ಮತ್ತು ನುಸಿ ದಾಖಲೆಗಳು' : 'Insect & Mite Pests'}
            </div>
            <div className="text-2xl font-black mt-0.5">
              {stats ? stats.totalPests : '—'}
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3.5 border border-white/15">
            <div className="text-xs text-emerald-200 font-semibold">
              {isKn ? 'ಪೋಷಕಾಂಶ ಮತ್ತು ಶಾರೀರಿಕ' : 'Crop Disorders'}
            </div>
            <div className="text-2xl font-black mt-0.5">
              {stats ? stats.totalDisorders : '—'}
            </div>
          </div>
        </div>
      </div>

      {/* Search & Multi-Faceted Filter Bar */}
      <Card className="p-4 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="flex-1">
            <SearchBar
              value={searchQuery}
              onChange={(val) => {
                setSearchQuery(val);
                setPage(1);
              }}
              placeholder={
                isKn
                  ? 'ಬೆಳೆ (ಭತ್ತ, ಟೊಮೇಟೊ), ರೋಗ, ಕೀಟ, ವೈಜ್ಞಾನಿಕ ಹೆಸರು ಅಥವಾ ಲಕ್ಷಣ ಹುಡುಕಿ...'
                  : 'Search crop (Rice, ಭತ್ತ), disease, pest, scientific name, symptoms, or plant part...'
              }
            />
          </div>
          {hasActiveFilters && (
            <button
              onClick={handleClearFilters}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold transition-colors"
            >
              <XMarkIcon className="w-4 h-4" />
              <span>{isKn ? 'ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ' : 'Clear Filters'}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          {/* Crop Category */}
          <div>
            <label className="block text-[11px] font-bold text-gray-600 mb-1">
              {isKn ? 'ಬೆಳೆ ವರ್ಗ' : 'Crop Category'}
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setSelectedCropId('all');
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-white text-xs sm:text-sm font-medium focus:outline-none focus:border-emerald-500"
            >
              {CROP_CATEGORY_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {isKn ? opt.kn : opt.en}
                </option>
              ))}
            </select>
          </div>

          {/* Crop Selector (All 75 crops) */}
          <div>
            <label className="block text-[11px] font-bold text-gray-600 mb-1">
              {isKn ? `ಬೆಳೆ ಆಯ್ಕೆಮಾಡಿ (${filteredCrops.length})` : `Select Crop (${filteredCrops.length})`}
            </label>
            <select
              value={selectedCropId}
              onChange={(e) => {
                setSelectedCropId(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-white text-xs sm:text-sm font-medium focus:outline-none focus:border-emerald-500"
            >
              <option value="all">{isKn ? 'ಎಲ್ಲಾ ಬೆಳೆಗಳು' : 'All Supported Crops'}</option>
              {filteredCrops.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.emoji} {isKn ? `${c.name?.kn} (${c.name?.en})` : `${c.name?.en} (${c.totalRecords})`}
                </option>
              ))}
            </select>
          </div>

          {/* Problem Type */}
          <div>
            <label className="block text-[11px] font-bold text-gray-600 mb-1">
              {isKn ? 'ಸಮಸ್ಯೆಯ ವಿಧ' : 'Problem Classification'}
            </label>
            <select
              value={selectedProblemType}
              onChange={(e) => {
                setSelectedProblemType(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-white text-xs sm:text-sm font-medium focus:outline-none focus:border-emerald-500"
            >
              {PROBLEM_TYPE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {isKn ? opt.kn : opt.en}
                </option>
              ))}
            </select>
          </div>

          {/* Affected Plant Part */}
          <div>
            <label className="block text-[11px] font-bold text-gray-600 mb-1">
              {isKn ? 'ಬಾಧಿತ ಸಸ್ಯದ ಭಾಗ' : 'Affected Plant Part'}
            </label>
            <select
              value={selectedPlantPart}
              onChange={(e) => {
                setSelectedPlantPart(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-white text-xs sm:text-sm font-medium focus:outline-none focus:border-emerald-500"
            >
              {PLANT_PART_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {isKn ? opt.kn : opt.en}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Result Count & Safety Note */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100 text-xs text-gray-600">
          <div className="flex items-center gap-1.5 font-semibold">
            <FunnelIcon className="w-4 h-4 text-emerald-600" />
            <span>
              {isKn
                ? `ಒಟ್ಟು ${pagination.total} ದಾಖಲೆಗಳು ಲಭ್ಯವಿವೆ (ಪುಟ ${page} / ${pagination.totalPages})`
                : `Showing ${records.length} of ${pagination.total} verified records (Page ${page} of ${pagination.totalPages})`}
            </span>
          </div>
          <span className="text-[11px] text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200 font-medium">
            {isKn
              ? 'ಶೈಕ್ಷಣಿಕ ಉಲ್ಲೇಖ ಮಾತ್ರ — ರಾಸಾಯನಿಕ ಸಿಂಪಡಣೆಗೆ ಮುನ್ನ KVK ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ.'
              : 'Educational reference only — consult your local KVK officer before chemical treatment.'}
          </span>
        </div>
      </Card>

      {/* Results Grid */}
      {loading ? (
        <div className="py-12 flex justify-center">
          <LoadingSpinner />
        </div>
      ) : error ? (
        <Card className="p-6 text-center text-red-700 bg-red-50 border border-red-200">
          <p className="font-bold text-sm">{error}</p>
        </Card>
      ) : records.length === 0 ? (
        <Card className="p-8 text-center space-y-3">
          <div className="text-4xl">🌾</div>
          <h3 className="font-bold text-gray-800">
            {isKn ? 'ಹೊಂದಾಣಿಕೆಯ ದಾಖಲೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ' : 'No matching disease or pest records found'}
          </h3>
          <p className="text-xs text-gray-500">
            {isKn ? 'ದಯವಿಟ್ಟು ಹುಡುಕಾಟದ ಪದ ಅಥವಾ ಫಿಲ್ಟರ್ ಬದಲಿಸಿ.' : 'Try adjusting your search keywords or clearing filters.'}
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {records.map((item) => {
            const isExpanded = Boolean(expandedIds[item.id]);
            const probTitle = isKn ? (item.name?.kn || item.name?.en) : item.name?.en;
            const cropTitle = isKn ? (item.cropName?.kn || item.cropName?.en) : item.cropName?.en;
            const symText = isKn ? (item.symptoms?.kn || item.symptoms?.en) : item.symptoms?.en;
            const catLabel = isKn ? item.problemCategoryLabel?.kn : item.problemCategoryLabel?.en;

            return (
              <Card key={item.id} className="p-5 flex flex-col justify-between space-y-4 border border-emerald-100 hover:border-emerald-300 transition-all">
                <div className="space-y-3">
                  {/* Card Top Row: Neutral Category Icon + Badges */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-2xl shrink-0">
                        {item.problemCategoryLabel?.icon || item.cropEmoji || '🌿'}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-bold">
                            {item.cropEmoji} {cropTitle}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-800 text-[10px] font-bold">
                            {catLabel}
                          </span>
                          {item.severity && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-semibold capitalize">
                              {isKn ? `ತೀವ್ರತೆ: ${item.severity}` : `Profile Severity: ${item.severity}`}
                            </span>
                          )}
                        </div>
                        <h3 className="text-base sm:text-lg font-extrabold text-gray-900 leading-snug">
                          {probTitle}
                        </h3>
                        {item.scientificName && item.scientificName !== 'Not specified' && (
                          <p className="text-xs text-emerald-700 italic font-medium">{item.scientificName}</p>
                        )}
                      </div>
                    </div>

                    <VoiceButton text={`${probTitle}. ${symText}`} lang={isKn ? 'kn-IN' : 'en-IN'} />
                  </div>

                  {/* Short Symptom Summary */}
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <span className="font-bold text-gray-900">{isKn ? 'ಮುಖ್ಯ ಲಕ್ಷಣಗಳು: ' : 'Key Symptoms: '}</span>
                    {symText || (isKn ? 'ದೃಶ್ಯ ಲಕ್ಷಣಗಳ ವಿವರ ಲಭ್ಯವಿಲ್ಲ.' : 'Symptom summary unavailable.')}
                  </p>

                  {/* Expandable View Details */}
                  {isExpanded && (
                    <div className="space-y-3 pt-2 border-t border-gray-200 text-xs text-gray-700 animate-fade-in">
                      {item.affectedParts?.en && (
                        <div>
                          <span className="font-bold text-gray-900">{isKn ? 'ಬಾಧಿತ ಭಾಗಗಳು: ' : 'Affected Plant Parts: '}</span>
                          <span>{isKn ? (item.affectedParts.kn || item.affectedParts.en) : item.affectedParts.en}</span>
                        </div>
                      )}

                      {(item.likelyCauses?.en || item.favourableConditions?.en) && (
                        <div className="p-3 rounded-xl bg-amber-50/50 border border-amber-100 space-y-1">
                          <div className="font-bold text-amber-950">{isKn ? 'ಕಾರಣಗಳು ಮತ್ತು ಅನುಕೂಲಕರ ಪರಿಸ್ಥಿತಿಗಳು' : 'Causes & Favorable Conditions'}</div>
                          {item.likelyCauses?.en && (
                            <p>{isKn ? (item.likelyCauses.kn || item.likelyCauses.en) : item.likelyCauses.en}</p>
                          )}
                          {item.favourableConditions?.en && (
                            <p className="text-gray-600">{isKn ? (item.favourableConditions.kn || item.favourableConditions.en) : item.favourableConditions.en}</p>
                          )}
                        </div>
                      )}

                      {item.differentialGuidance?.en && (
                        <div className="p-3 rounded-xl bg-blue-50/50 border border-blue-100">
                          <div className="font-bold text-blue-950">{isKn ? 'ವ್ಯತ್ಯಾಸ ಗುರುತಿಸುವಿಕೆ (Differential ID)' : 'Differential Identification Guidance'}</div>
                          <p className="mt-0.5">{isKn ? (item.differentialGuidance.kn || item.differentialGuidance.en) : item.differentialGuidance.en}</p>
                        </div>
                      )}

                      {item.similarProblems?.length > 0 && (
                        <div>
                          <span className="font-bold text-gray-900">{isKn ? 'ಹೋಲುವ ಇತರ ಸಮಸ್ಯೆಗಳು: ' : 'Similar-Looking Crop Problems: '}</span>
                          <div className="flex flex-wrap gap-1.5 mt-1">
                            {item.similarProblems.map((sim) => (
                              <span key={sim.id} className="px-2 py-0.5 rounded-lg bg-gray-100 text-gray-700 text-[11px] font-medium">
                                {isKn ? (sim.name?.kn || sim.name?.en) : sim.name?.en}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Prevention & IPM */}
                      <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-1.5">
                        <div className="font-bold text-emerald-950">
                          {isKn ? 'ತಡೆಗಟ್ಟುವಿಕೆ, ಜೈವಿಕ ಮತ್ತು ಸಮಗ್ರ ನಿರ್ವಹಣೆ (IPM)' : 'Prevention, Organic & Integrated Pest Management (IPM)'}
                        </div>
                        {item.ipm?.cultural?.en && (
                          <p><span className="font-semibold">{isKn ? 'ಬೇಸಾಯ ಕ್ರಮ: ' : 'Cultural: '}</span>{isKn ? (item.ipm.cultural.kn || item.ipm.cultural.en) : item.ipm.cultural.en}</p>
                        )}
                        {item.ipm?.mechanical?.en && (
                          <p><span className="font-semibold">{isKn ? 'ಯಾಂತ್ರಿಕ: ' : 'Mechanical: '}</span>{isKn ? (item.ipm.mechanical.kn || item.ipm.mechanical.en) : item.ipm.mechanical.en}</p>
                        )}
                        {item.ipm?.biological?.en && (
                          <p><span className="font-semibold">{isKn ? 'ಜೈವಿಕ: ' : 'Biological: '}</span>{isKn ? (item.ipm.biological.kn || item.ipm.biological.en) : item.ipm.biological.en}</p>
                        )}
                        {item.preventionMeasures?.length > 0 && (
                          <ul className="list-disc pl-4 space-y-0.5">
                            {item.preventionMeasures.map((pm, i) => <li key={i}>{pm}</li>)}
                          </ul>
                        )}
                      </div>

                      {/* Reference Sources */}
                      {item.sourceReferences?.length > 0 && (
                        <div className="text-[11px] text-gray-500">
                          <span className="font-bold text-gray-700">{isKn ? 'ಕೃಷಿ ಉಲ್ಲೇಖ ಮೂಲಗಳು: ' : 'Agricultural References: '}</span>
                          {item.sourceReferences.map((s) => s.institution || s.documentTitle).filter(Boolean).join(' • ')}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Card Actions Footer */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-gray-100">
                  <button
                    onClick={() => toggleExpand(item.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition-colors"
                  >
                    {isExpanded ? <ChevronUpIcon className="w-4 h-4" /> : <ChevronDownIcon className="w-4 h-4" />}
                    <span>{isExpanded ? (isKn ? 'ವಿವರ ಮರೆಮಾಡಿ' : 'Hide Details') : (isKn ? 'ವಿವರ ನೋಡಿ' : 'View Details')}</span>
                  </button>

                  <Link
                    to={item.pesticideAdvisoryUrl}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 text-xs font-semibold transition-colors"
                    title={isKn ? 'ಶೈಕ್ಷಣಿಕ ಕೀಟನಾಶಕ ಸಲಹೆ ನೋಡಿ' : 'View educational Pesticide Advisory'}
                  >
                    <BeakerIcon className="w-4 h-4 text-emerald-600" />
                    <span>{isKn ? 'ಕೀಟನಾಶಕ ಸಲಹೆ ನೋಡಿ' : 'View Pesticide Advisory'}</span>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Server-Side Pagination Controls */}
      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-4 py-2 rounded-xl bg-white border border-gray-300 text-xs font-bold text-gray-700 disabled:opacity-40 hover:bg-gray-50"
          >
            {isKn ? 'ಹಿಂದಿನದು' : 'Previous'}
          </button>
          <span className="text-xs font-bold text-gray-700">
            {isKn ? `ಪುಟ ${page} / ${pagination.totalPages}` : `Page ${page} of ${pagination.totalPages}`}
          </span>
          <button
            disabled={page >= pagination.totalPages}
            onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
            className="px-4 py-2 rounded-xl bg-white border border-gray-300 text-xs font-bold text-gray-700 disabled:opacity-40 hover:bg-gray-50"
          >
            {isKn ? 'ಮುಂದಿನದು' : 'Next'}
          </button>
        </div>
      )}
    </div>
  );
}
