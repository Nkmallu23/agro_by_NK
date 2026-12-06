import React, { useState, useEffect, useMemo } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { apiFetch } from '../config/api';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowPathIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  MagnifyingGlassIcon,
  ShieldCheckIcon,
  BeakerIcon,
  BugAntIcon,
  SparklesIcon,
  BookOpenIcon,
  ClipboardDocumentCheckIcon
} from '@heroicons/react/24/outline';

const INTENDED_USE_OPTIONS = [
  {
    id: 'standing_crop',
    icon: '🌱',
    titleKey: 'spraying.useStandingCrop',
    descKey: 'spraying.useStandingCropDesc',
    badgeClass: 'border-emerald-300 bg-emerald-50/70'
  },
  {
    id: 'pre_sowing_seed',
    icon: '🌾',
    titleKey: 'spraying.usePreSowing',
    descKey: 'spraying.usePreSowingDesc',
    badgeClass: 'border-amber-300 bg-amber-50/70'
  },
  {
    id: 'stored_grain',
    icon: '🧺',
    titleKey: 'spraying.useStoredGrain',
    descKey: 'spraying.useStoredGrainDesc',
    badgeClass: 'border-purple-300 bg-purple-50/70'
  },
  {
    id: 'uncertain',
    icon: '❓',
    titleKey: 'spraying.useUncertain',
    descKey: 'spraying.useUncertainDesc',
    badgeClass: 'border-gray-300 bg-gray-50'
  }
];

export default function SprayingAdvisory() {
  const { t, language } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isKn = language === 'kn';

  const val = (obj, fallback = '') => {
    if (!obj) return fallback;
    if (typeof obj === 'string') return obj;
    return obj[language] || obj.en || fallback;
  };

  // Prefill from Smart Scanner (location.state or query params)
  const navState = location.state || {};
  const prefillCropId = navState.prefillCropId || searchParams.get('cropId') || '';
  const prefillPestName = navState.prefillPestName || searchParams.get('pest') || '';
  const prefillSymptoms = navState.prefillSymptoms || searchParams.get('symptoms') || '';
  const isFromScanner = Boolean(navState.fromScanner || searchParams.get('fromScanner'));

  const [step, setStep] = useState(1);
  const [crops, setCrops] = useState([]);
  const [cropsLoading, setCropsLoading] = useState(true);
  const [cropSearch, setCropSearch] = useState('');
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [cropConfirmed, setCropConfirmed] = useState(false);

  const [cropProblems, setCropProblems] = useState([]);
  const [problemsLoading, setProblemsLoading] = useState(false);
  const [pestSelectionMode, setPestSelectionMode] = useState('catalog'); // 'catalog' | 'describe' | 'uncertain'
  const [selectedPestId, setSelectedPestId] = useState('');
  const [pestQuery, setPestQuery] = useState(prefillPestName);
  const [symptomsText, setSymptomsText] = useState(prefillSymptoms || prefillPestName);
  const [pestConfirmed, setPestConfirmed] = useState(false);

  const [intendedUse, setIntendedUse] = useState('standing_crop');

  const [packIngredient, setPackIngredient] = useState('');
  const [packConcentration, setPackConcentration] = useState('');
  const [packFormulation, setPackFormulation] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [advisoryResult, setAdvisoryResult] = useState(null);
  const [submitError, setSubmitError] = useState(null);

  // Load crops
  useEffect(() => {
    let mounted = true;
    async function fetchCrops() {
      try {
        setCropsLoading(true);
        const res = await apiFetch('/api/pesticides/crops');
        const json = await res.json();
        if (mounted && Array.isArray(json.data)) {
          setCrops(json.data);
          if (prefillCropId) {
            const match = json.data.find(
              (c) => c.id.toLowerCase() === String(prefillCropId).toLowerCase()
            );
            if (match) {
              setSelectedCrop(match);
              setCropConfirmed(false); // Force farmer confirmation
            }
          }
        }
      } catch (err) {
        console.error('Failed to load crops for spraying advisory:', err);
      } finally {
        if (mounted) setCropsLoading(false);
      }
    }
    fetchCrops();
    return () => {
      mounted = false;
    };
  }, [prefillCropId]);

  // Pre-populate pest mode if coming from scanner
  useEffect(() => {
    if (isFromScanner && (prefillPestName || prefillSymptoms)) {
      setPestSelectionMode('describe');
      setPestQuery(prefillPestName);
      setSymptomsText(prefillSymptoms || prefillPestName);
      setPestConfirmed(false);
    }
  }, [isFromScanner, prefillPestName, prefillSymptoms]);

  // Load problems when crop changes
  useEffect(() => {
    if (!selectedCrop?.id) {
      setCropProblems([]);
      return;
    }
    let mounted = true;
    async function fetchProblems() {
      try {
        setProblemsLoading(true);
        const res = await apiFetch(`/api/pesticides/crops/${selectedCrop.id}/problems?stageMode=all`);
        const json = await res.json();
        if (mounted && Array.isArray(json.problems)) {
          setCropProblems(json.problems);
        }
      } catch (err) {
        console.error('Failed to load crop problems:', err);
      } finally {
        if (mounted) setProblemsLoading(false);
      }
    }
    fetchProblems();
    return () => {
      mounted = false;
    };
  }, [selectedCrop?.id]);

  const filteredCrops = useMemo(() => {
    const q = cropSearch.trim().toLowerCase();
    if (!q) return crops;
    return crops.filter(
      (c) =>
        (c.name?.en || '').toLowerCase().includes(q) ||
        (c.name?.kn || '').toLowerCase().includes(q) ||
        (c.id || '').toLowerCase().includes(q)
    );
  }, [crops, cropSearch]);

  const handleConfirmCropAndNext = () => {
    if (!selectedCrop) return;
    setCropConfirmed(true);
    setStep(2);
  };

  const handleConfirmPestAndNext = () => {
    if (pestSelectionMode === 'catalog' && !selectedPestId) return;
    if (pestSelectionMode === 'describe' && !symptomsText.trim() && !pestQuery.trim()) return;
    setPestConfirmed(true);
    setStep(3);
  };

  const handleViewNextSteps = async (overridePack = undefined) => {
    try {
      setSubmitting(true);
      setSubmitError(null);
      const packDetails =
        overridePack !== undefined
          ? overridePack
          : packIngredient.trim() || packConcentration.trim() || packFormulation.trim()
          ? {
              activeIngredient: packIngredient.trim(),
              concentration: packConcentration.trim(),
              formulation: packFormulation.trim()
            }
          : null;
      const payload = {
        cropId: selectedCrop?.id || null,
        pestId:
          pestSelectionMode === 'uncertain'
            ? 'uncertain'
            : pestSelectionMode === 'catalog'
            ? selectedPestId
            : null,
        pestQuery: pestSelectionMode === 'describe' ? pestQuery : null,
        symptomsText: pestSelectionMode === 'describe' ? symptomsText : null,
        intendedUse,
        packDetails,
        fromScanner: isFromScanner
      };

      const res = await apiFetch('/api/pesticides/spraying-advisory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || 'Unable to generate advisory');
      }
      setAdvisoryResult(json);
      setStep(4);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setAdvisoryResult(null);
    setSubmitError(null);
  };

  const stepLabels = [
    t('spraying.step1Title'),
    t('spraying.step2Title'),
    t('spraying.step3Title'),
    t('spraying.step4Title')
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/70 via-white to-gray-50 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-800 via-emerald-700 to-teal-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-lime-200 text-xs font-bold mb-2">
                <ShieldCheckIcon className="w-4 h-4" />
                <span>{t('spraying.badge')}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold">{t('spraying.title')}</h1>
              <p className="text-green-100 text-sm sm:text-base mt-1">{t('spraying.subtitle')}</p>
            </div>
            {step > 1 && (
              <button
                onClick={handleReset}
                className="self-start inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-colors"
              >
                <ArrowPathIcon className="w-4 h-4" />
                <span>{t('spraying.startOver')}</span>
              </button>
            )}
          </div>

          {/* 4-Step Progress Bar */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {stepLabels.map((label, idx) => {
              const num = idx + 1;
              const isActive = step === num;
              const isDone = step > num;
              return (
                <div
                  key={num}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border transition-all ${
                    isActive
                      ? 'bg-white text-green-900 border-white shadow-md'
                      : isDone
                      ? 'bg-emerald-900/50 text-lime-200 border-emerald-400/40'
                      : 'bg-white/10 text-green-100/80 border-white/15'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                      isActive
                        ? 'bg-green-700 text-white'
                        : isDone
                        ? 'bg-lime-400 text-green-950'
                        : 'bg-white/20 text-white'
                    }`}
                  >
                    {isDone ? '✓' : num}
                  </span>
                  <span className="truncate">{label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Prefill from Scanner Notice */}
        {isFromScanner && step <= 2 && (
          <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 flex items-start gap-3 shadow-sm">
            <InformationCircleIcon className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-sm text-amber-950">
              <div className="font-bold">{t('spraying.scannerPrefillTitle')}</div>
              <p className="text-xs sm:text-sm mt-0.5">{t('spraying.scannerPrefillDesc')}</p>
            </div>
          </div>
        )}

        {/* STEP 1: SELECT CROP */}
        {step === 1 && (
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{t('spraying.step1Heading')}</h2>
              <p className="text-sm text-gray-600 mt-1">{t('spraying.step1Desc')}</p>
            </div>

            {selectedCrop && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{selectedCrop.emoji || '🌱'}</span>
                  <div>
                    <div className="text-xs font-bold uppercase text-emerald-700">
                      {t('spraying.selectedCropLabel')}
                    </div>
                    <div className="text-lg font-extrabold text-emerald-950">
                      {val(selectedCrop.name)}
                    </div>
                    <div className="text-xs text-emerald-700 italic">
                      {selectedCrop.scientificName}
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleConfirmCropAndNext}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-green-700 hover:bg-green-800 text-white text-sm font-bold shadow transition-colors"
                >
                  <span>{t('spraying.confirmCropBtn')}</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="relative">
              <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={cropSearch}
                onChange={(e) => setCropSearch(e.target.value)}
                placeholder={t('spraying.searchCropPlaceholder')}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm"
              />
            </div>

            {cropsLoading ? (
              <LoadingSpinner />
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-96 overflow-y-auto pr-1">
                {filteredCrops.map((c) => {
                  const isSelected = selectedCrop?.id === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setSelectedCrop(c);
                        setCropConfirmed(false);
                        setSelectedPestId('');
                      }}
                      className={`p-3 rounded-2xl border text-left transition-all ${
                        isSelected
                          ? 'border-green-600 bg-green-50 ring-2 ring-green-500/30 shadow-sm'
                          : 'border-gray-200 hover:border-green-300 hover:bg-green-50/40'
                      }`}
                    >
                      <div className="text-2xl mb-1">{c.emoji || '🌱'}</div>
                      <div className="font-bold text-sm text-gray-900 truncate">
                        {val(c.name)}
                      </div>
                      <div className="text-[11px] text-emerald-700 truncate">
                        {isKn ? c.name?.en : c.name?.kn}
                      </div>
                      <div className="text-[10px] text-gray-500 truncate">
                        {c.scientificName}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* STEP 2: SELECT OR DESCRIBE PEST / SYMPTOMS */}
        {step === 2 && (
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-xl font-bold text-gray-900">{t('spraying.step2Heading')}</h2>
                <p className="text-sm text-gray-600 mt-1">
                  {t('spraying.step2Desc')} —{' '}
                  <span className="font-bold text-green-800">{val(selectedCrop?.name)}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-green-700 hover:underline"
              >
                <ArrowLeftIcon className="w-4 h-4" />
                <span>{t('spraying.editCrop')}</span>
              </button>
            </div>

            {/* Mode tabs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPestSelectionMode('catalog')}
                className={`p-3 rounded-xl border text-sm font-bold transition-all ${
                  pestSelectionMode === 'catalog'
                    ? 'bg-green-700 text-white border-green-700 shadow'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-green-50'
                }`}
              >
                🐛 {t('spraying.modeSelectCatalog')}
              </button>
              <button
                type="button"
                onClick={() => setPestSelectionMode('describe')}
                className={`p-3 rounded-xl border text-sm font-bold transition-all ${
                  pestSelectionMode === 'describe'
                    ? 'bg-green-700 text-white border-green-700 shadow'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-green-50'
                }`}
              >
                ✍️ {t('spraying.modeDescribe')}
              </button>
              <button
                type="button"
                onClick={() => setPestSelectionMode('uncertain')}
                className={`p-3 rounded-xl border text-sm font-bold transition-all ${
                  pestSelectionMode === 'uncertain'
                    ? 'bg-amber-600 text-white border-amber-600 shadow'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-amber-50'
                }`}
              >
                ❓ {t('spraying.modeUncertain')}
              </button>
            </div>

            {pestSelectionMode === 'catalog' && (
              <div className="space-y-3">
                {problemsLoading ? (
                  <LoadingSpinner />
                ) : cropProblems.length === 0 ? (
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-600">
                    {t('spraying.noCatalogProblems')}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
                    {cropProblems.map((p) => {
                      const active = selectedPestId === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setSelectedPestId(p.id)}
                          className={`p-4 rounded-2xl border text-left transition-all ${
                            active
                              ? 'border-green-600 bg-green-50 ring-2 ring-green-500/30'
                              : 'border-gray-200 hover:border-green-300'
                          }`}
                        >
                          <div className="font-bold text-sm text-gray-900">{val(p.name)}</div>
                          {p.scientificName && (
                            <div className="text-[11px] italic text-gray-500 mt-0.5">
                              {p.scientificName}
                            </div>
                          )}
                          {p.symptoms && (
                            <p className="text-xs text-gray-600 mt-1.5 line-clamp-2">
                              {val(p.symptoms)}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {pestSelectionMode === 'describe' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {t('spraying.suspectedPestLabel')}
                  </label>
                  <input
                    type="text"
                    value={pestQuery}
                    onChange={(e) => setPestQuery(e.target.value)}
                    placeholder={t('spraying.suspectedPestPlaceholder')}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {t('spraying.describeSymptomsLabel')}
                  </label>
                  <textarea
                    rows={3}
                    value={symptomsText}
                    onChange={(e) => setSymptomsText(e.target.value)}
                    placeholder={t('spraying.describeSymptomsPlaceholder')}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>
            )}

            {pestSelectionMode === 'uncertain' && (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-sm text-amber-900">
                {t('spraying.uncertainPestNotice')}
              </div>
            )}

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-gray-300 text-gray-700 text-sm font-semibold hover:bg-gray-50"
              >
                <ArrowLeftIcon className="w-4 h-4" />
                <span>{t('spraying.back')}</span>
              </button>
              <button
                type="button"
                onClick={handleConfirmPestAndNext}
                disabled={
                  (pestSelectionMode === 'catalog' && !selectedPestId) ||
                  (pestSelectionMode === 'describe' && !symptomsText.trim() && !pestQuery.trim())
                }
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-green-700 hover:bg-green-800 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-sm font-bold shadow transition-colors"
              >
                <span>{t('spraying.confirmPestBtn')}</span>
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: CONFIRM INTENDED USE */}
        {step === 3 && (
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{t('spraying.step3Heading')}</h2>
              <p className="text-sm text-gray-600 mt-1">{t('spraying.step3Desc')}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {INTENDED_USE_OPTIONS.map((opt) => {
                const active = intendedUse === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setIntendedUse(opt.id)}
                    className={`p-5 rounded-2xl border text-left transition-all ${
                      active
                        ? `${opt.badgeClass} ring-2 ring-green-600 shadow-md`
                        : 'border-gray-200 hover:border-green-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-1.5">
                      <span className="text-2xl">{opt.icon}</span>
                      <span className="font-bold text-base text-gray-900">{t(opt.titleKey)}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {t(opt.descKey)}
                    </p>
                  </button>
                );
              })}
            </div>

            {submitError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
                {submitError}
              </div>
            )}

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-gray-300 text-gray-700 text-sm font-semibold hover:bg-gray-50"
              >
                <ArrowLeftIcon className="w-4 h-4" />
                <span>{t('spraying.back')}</span>
              </button>
              <button
                type="button"
                onClick={() => handleViewNextSteps()}
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-green-700 hover:bg-green-800 text-white text-sm font-bold shadow transition-colors"
              >
                <span>{submitting ? t('spraying.loadingResults') : t('spraying.viewNextStepsBtn')}</span>
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: VIEW NEXT STEPS */}
        {step === 4 && advisoryResult && (
          <div className="space-y-6">
            {/* Confirmed Summary */}
            <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-3xl">{advisoryResult.confirmedContext?.crop?.emoji || '🌱'}</span>
                <div>
                  <div className="text-xs font-bold uppercase text-green-700">
                    {t('spraying.confirmedContextLabel')}
                  </div>
                  <div className="text-lg font-extrabold text-gray-900">
                    {val(advisoryResult.confirmedContext?.crop?.name)} •{' '}
                    {advisoryResult.confirmedContext?.pest
                      ? val(advisoryResult.confirmedContext.pest.name)
                      : t('spraying.uncertainPestShort')}
                  </div>
                  <div className="text-xs text-gray-600 mt-0.5">
                    {t('spraying.intendedUseLabel')}:{' '}
                    <span className="font-bold text-gray-800">
                      {t(
                        INTENDED_USE_OPTIONS.find(
                          (o) => o.id === advisoryResult.confirmedContext?.intendedUse
                        )?.titleKey || 'spraying.useUncertain'
                      )}
                    </span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2 rounded-xl border border-green-300 text-green-800 text-xs font-bold hover:bg-green-50"
              >
                {t('spraying.changeInputs')}
              </button>
            </div>

            {/* 1. What to inspect first */}
            <div className="bg-white rounded-3xl border border-emerald-200 shadow-sm p-6 space-y-3">
              <h3 className="text-lg font-extrabold text-emerald-950 flex items-center gap-2">
                <ClipboardDocumentCheckIcon className="w-6 h-6 text-emerald-600" />
                <span>{t('spraying.inspectFirstTitle')}</span>
              </h3>
              <ul className="space-y-2">
                {(advisoryResult.whatToInspectFirst || []).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-800 bg-emerald-50/50 p-3 rounded-xl">
                    <CheckCircleIcon className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{val(item)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 2. Non-chemical & IPM options */}
            <div className="bg-white rounded-3xl border border-lime-200 shadow-sm p-6 space-y-3">
              <h3 className="text-lg font-extrabold text-green-950 flex items-center gap-2">
                <SparklesIcon className="w-6 h-6 text-green-600" />
                <span>{t('spraying.ipmOptionsTitle')}</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {(advisoryResult.nonChemicalIpmOptions || []).map((opt, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-lime-50/60 border border-lime-200 space-y-1">
                    <div className="text-[11px] font-bold uppercase text-green-700">
                      {val(opt.category)}
                    </div>
                    <div className="font-bold text-sm text-gray-900">{val(opt.title)}</div>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                      {val(opt.detail)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Verified Spray Options (PPQS/CIBRC) */}
            <div className="bg-white rounded-3xl border border-blue-200 shadow-sm p-6 space-y-4">
              <h3 className="text-lg font-extrabold text-blue-950 flex items-center gap-2">
                <BeakerIcon className="w-6 h-6 text-blue-600" />
                <span>{t('spraying.labelLookupTitle')}</span>
              </h3>

              {/* Product Pack Comparison Inputs */}
              {(advisoryResult.labelLookup?.availableOptionsCount > 0 || advisoryResult.labelLookup?.packFilterApplied) && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900">{t('spraying.packCompareTitle')}</div>
                    <p className="text-xs text-slate-600 mt-0.5">{t('spraying.packCompareDesc')}</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <input
                      type="text"
                      value={packIngredient}
                      onChange={(e) => setPackIngredient(e.target.value)}
                      placeholder={t('spraying.packActiveIngredient')}
                      className="px-3 py-2 rounded-xl border border-gray-300 text-xs sm:text-sm bg-white"
                    />
                    <input
                      type="text"
                      value={packConcentration}
                      onChange={(e) => setPackConcentration(e.target.value)}
                      placeholder={t('spraying.packConcentration')}
                      className="px-3 py-2 rounded-xl border border-gray-300 text-xs sm:text-sm bg-white"
                    />
                    <input
                      type="text"
                      value={packFormulation}
                      onChange={(e) => setPackFormulation(e.target.value)}
                      placeholder={t('spraying.packFormulation')}
                      className="px-3 py-2 rounded-xl border border-gray-300 text-xs sm:text-sm bg-white"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleViewNextSteps()}
                      disabled={submitting}
                      className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold"
                    >
                      {t('spraying.packMatchBtn')}
                    </button>
                    {advisoryResult.labelLookup?.packFilterApplied && (
                      <button
                        type="button"
                        onClick={() => {
                          setPackIngredient('');
                          setPackConcentration('');
                          setPackFormulation('');
                          handleViewNextSteps(null);
                        }}
                        disabled={submitting}
                        className="px-4 py-2 rounded-xl bg-white border border-gray-300 text-gray-800 hover:bg-gray-100 text-xs font-bold"
                      >
                        {t('spraying.packClearBtn')}
                      </button>
                    )}
                  </div>
                </div>
              )}

              {advisoryResult.labelLookup?.status === 'VERIFIED_MATCH' ? (
                <div className="space-y-4">
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-900 font-medium">
                    {val(advisoryResult.labelLookup.message)}
                  </div>
                  {advisoryResult.labelLookup.matches.map((lbl) => (
                    <div
                      key={lbl.id}
                      className="p-5 rounded-2xl border border-blue-200 bg-blue-50/40 space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="text-base sm:text-lg font-extrabold text-blue-950">
                            {lbl.productName}
                          </div>
                          <div className="text-xs text-blue-800 font-semibold">
                            {val(lbl.targetPestLabel)} • {t('spraying.activeIngredientLabel')}: {lbl.activeIngredientName || lbl.productName} • {t('spraying.concentrationLabel')}: {lbl.concentration || 'Not stated on this label.'} • {t('spraying.formulationLabel')}: {lbl.formulationCode || lbl.formulationType}
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-bold">
                          ✓ PPQS / CIBRC Verified ({lbl.reviewDate})
                        </span>
                      </div>

                      {lbl.requiresLicensedFumigation && lbl.licensedProfessionalReferral ? (
                        <div className="p-4 rounded-xl bg-red-50 border border-red-300 text-xs sm:text-sm text-red-900 font-semibold flex items-start gap-2.5">
                          <ExclamationTriangleIcon className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                          <div>{val(lbl.licensedProfessionalReferral)}</div>
                        </div>
                      ) : (
                        <div className="text-xs sm:text-sm text-gray-800">
                          <span className="font-bold">{t('spraying.labelDirections')}: </span>
                          {val(lbl.labelDirections)}
                        </div>
                      )}

                      <div className="text-xs sm:text-sm text-amber-900 bg-amber-50 p-3 rounded-xl border border-amber-200">
                        <span className="font-bold">{t('spraying.precautions')}: </span>
                        {val(lbl.precautions)}
                      </div>

                      <div className="text-xs sm:text-sm text-gray-800">
                        <span className="font-bold">{t('spraying.waitingPeriod')}: </span>
                        {val(lbl.waitingPeriod)}
                      </div>

                      <div className="pt-2 border-t border-blue-200/70 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="text-gray-600">
                          {lbl.sourceAuthority} — {lbl.sourceDocument} ({t('spraying.sourceSectionLabel')}: {lbl.sourceSection || lbl.sourceDocument})
                        </span>
                        {lbl.sourceUrl && (
                          <a
                            href={lbl.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-700 hover:text-blue-900 font-bold underline"
                          >
                            {t('spraying.officialSourceLink')} ↗
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-5 rounded-2xl bg-amber-50 border border-amber-300 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <ExclamationTriangleIcon className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" />
                    <div className="space-y-1.5">
                      <div className="font-bold text-sm sm:text-base text-amber-950">
                        {val(advisoryResult.labelLookup?.message)}
                      </div>
                      <p className="text-xs sm:text-sm text-amber-900">
                        {val(advisoryResult.labelLookup?.nextStep)}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pl-8">
                    <Link
                      to="/crop-diseases"
                      className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold"
                    >
                      {t('spraying.fieldChecksLink')} →
                    </Link>
                    <Link
                      to="/organic-farming"
                      className="px-3.5 py-2 rounded-xl bg-white border border-emerald-300 text-emerald-900 hover:bg-emerald-50 text-xs font-bold"
                    >
                      {t('spraying.ipmGuidanceLink')} →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* 4. ICAR & Agricultural University References */}
            {advisoryResult.educationalReferences?.length > 0 && (
              <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 space-y-3">
                <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                  <BookOpenIcon className="w-5 h-5 text-green-700" />
                  <span>{t('spraying.icarReferencesTitle')}</span>
                </h3>
                <div className="space-y-2">
                  {advisoryResult.educationalReferences.map((ref, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-gray-50 border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <span className="font-bold text-gray-900">{ref.institution}</span>:{' '}
                        {ref.documentTitle}{' '}
                        <span className="text-gray-500">({ref.reviewDate})</span>
                      </div>
                      <a
                        href={ref.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-700 hover:text-green-900 font-bold underline shrink-0"
                      >
                        {t('spraying.viewSource')} ↗
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
