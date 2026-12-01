import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheckIcon,
  BeakerIcon,
  CalculatorIcon,
  ExclamationTriangleIcon,
  BookOpenIcon,
  MagnifyingGlassIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';

const AREA_TO_HECTARES = {
  hectare: 1,
  acre: 0.404686,
  gunta: 0.010117,
  sqm: 0.0001
};

export default function FertilizerReportSection({ result, imagePreview = null, language = 'en' }) {
  const isKn = language === 'kn';
  const fert = result?.fertilizerAnalysis;

  const [suitabilityTab, setSuitabilityTab] = useState('supported');
  const [cropCategoryFilter, setCropCategoryFilter] = useState('all');
  const [cropSearch, setCropSearch] = useState('');

  // Calculator state (requires explicit Soil Health Card / target nutrient recommendation inputs; checkbox alone is NEVER sufficient)
  const [calcCropId, setCalcCropId] = useState(fert?.suitableCropsAndPlants?.selectedCropId || '');
  const [landArea, setLandArea] = useState('1');
  const [areaUnit, setAreaUnit] = useState('acre');
  const [growthStage, setGrowthStage] = useState('basal');
  const [regionNote, setRegionNote] = useState('');
  const [soilRecN, setSoilRecN] = useState('');
  const [soilRecP, setSoilRecP] = useState('');
  const [soilRecK, setSoilRecK] = useState('');
  const [appliedN, setAppliedN] = useState('0');
  const [appliedP, setAppliedP] = useState('0');
  const [appliedK, setAppliedK] = useState('0');

  if (!fert) return null;

  const idInfo = fert.productIdentification || {};
  const nutrients = fert.nutrientComposition || [];
  const uses = fert.whatIsItUsedFor || {};
  const cropsData = fert.suitableCropsAndPlants || {};
  const howTo = fert.howToUse || {};
  const calcCtx = fert.calculatorContext || {};
  const precautions = fert.precautionsAndStorage || {};
  const refInfo = fert.referenceInfo || {};

  const activeCropList = cropsData[suitabilityTab] || [];
  const filteredCrops = useMemo(() => {
    const q = cropSearch.trim().toLowerCase();
    return activeCropList.filter((c) => {
      if (cropCategoryFilter !== 'all' && c.category !== cropCategoryFilter) return false;
      if (!q) return true;
      return (
        (c.cropName?.en || '').toLowerCase().includes(q) ||
        (c.cropName?.kn || '').toLowerCase().includes(q) ||
        (c.scientificName || '').toLowerCase().includes(q)
      );
    });
  }, [activeCropList, cropCategoryFilter, cropSearch]);

  // All supported/conditional crops with documented NPK for calculator
  const calculableCrops = useMemo(() => {
    return [...(cropsData.supported || []), ...(cropsData.conditional || [])];
  }, [cropsData]);

  const selectedCalcCrop = useMemo(
    () => calculableCrops.find((c) => c.cropId === calcCropId) || null,
    [calculableCrops, calcCropId]
  );

  // Compute fertilizer quantity ONLY when explicit target nutrient recommendation inputs exist,
  // accepting legitimate zero-nutrient targets, deducting previously applied nutrients,
  // detecting nutrient oversupply from complex fertilizers, and preventing excessive application.
  const calcResult = useMemo(() => {
    const areaNum = Number(landArea);
    if (!selectedCalcCrop || !calcCtx.canCalculateSolidQuantity) {
      return { available: false, reason: calcCtx.missingInfoMessage };
    }
    const ratios = calcCtx.nutrientRatiosPct || {};
    // Require explicit (non-blank) targets for EVERY nutrient supplied by this fertilizer
    // so blank inputs are never silently treated as 0 and oversupply can always be checked.
    const missingN = (ratios.N || 0) > 0 && soilRecN === '';
    const missingP = (ratios.P2O5 || 0) > 0 && soilRecP === '';
    const missingK = (ratios.K2O || 0) > 0 && soilRecK === '';
    if (missingN || missingP || missingK || !Number.isFinite(areaNum) || areaNum <= 0) {
      return { available: false, reason: calcCtx.missingInfoMessage };
    }

    const recN = soilRecN === '' ? 0 : Math.max(0, Number(soilRecN) || 0);
    const recP = soilRecP === '' ? 0 : Math.max(0, Number(soilRecP) || 0);
    const recK = soilRecK === '' ? 0 : Math.max(0, Number(soilRecK) || 0);
    const ha = areaNum * (AREA_TO_HECTARES[areaUnit] || 0.404686);

    const reqN = Math.max(0, recN * ha - (Number(appliedN) || 0));
    const reqP = Math.max(0, recP * ha - (Number(appliedP) || 0));
    const reqK = Math.max(0, recK * ha - (Number(appliedK) || 0));

    // Legitimate zero-nutrient target across all supplied nutrients
    if (
      ((ratios.N || 0) === 0 || reqN === 0) &&
      ((ratios.P2O5 || 0) === 0 || reqP === 0) &&
      ((ratios.K2O || 0) === 0 || reqK === 0)
    ) {
      return {
        available: true,
        zeroNeeded: true,
        blockedByOversupply: false,
        hectares: ha.toFixed(3),
        targetNutrient: 'N/P/K',
        targetReqKg: '0.0',
        productPct: 0,
        productKg: 0,
        coSuppliedN: 0,
        coSuppliedP: 0,
        coSuppliedK: 0,
        oversupplyWarnings: [],
        excessiveWarning: false,
        reqN: reqN.toFixed(1),
        reqP: reqP.toFixed(1),
        reqK: reqK.toFixed(1)
      };
    }

    let targetNutrient = 'N';
    let targetReqKg = reqN;
    let pct = ratios.N || 0;
    if ((ratios.P2O5 || 0) >= (ratios.N || 0) && (ratios.P2O5 || 0) >= (ratios.K2O || 0) && reqP > 0) {
      targetNutrient = 'P2O5';
      targetReqKg = reqP;
      pct = ratios.P2O5;
    } else if ((ratios.K2O || 0) >= (ratios.N || 0) && (ratios.K2O || 0) >= (ratios.P2O5 || 0) && reqK > 0) {
      targetNutrient = 'K2O';
      targetReqKg = reqK;
      pct = ratios.K2O;
    }

    if (!pct || pct <= 0 || targetReqKg <= 0) {
      return {
        available: true,
        zeroNeeded: true,
        hectares: ha.toFixed(3),
        targetNutrient: 'Selected nutrient',
        targetReqKg: '0.0',
        productPct: 0,
        productKg: 0,
        coSuppliedN: 0,
        coSuppliedP: 0,
        coSuppliedK: 0,
        oversupplyWarnings: [],
        excessiveWarning: false,
        reqN: reqN.toFixed(1),
        reqP: reqP.toFixed(1),
        reqK: reqK.toFixed(1)
      };
    }

    const productKg = Number(((targetReqKg * 100) / pct).toFixed(1));
    const coSuppliedN = Number(((productKg * (ratios.N || 0)) / 100).toFixed(1));
    const coSuppliedP = Number(((productKg * (ratios.P2O5 || 0)) / 100).toFixed(1));
    const coSuppliedK = Number(((productKg * (ratios.K2O || 0)) / 100).toFixed(1));

    const oversupplyWarnings = [];
    if (coSuppliedN > reqN + 0.5) {
      oversupplyWarnings.push({
        en: `Nitrogen oversupply: this dose co-supplies ${coSuppliedN} kg N vs remaining target ${reqN.toFixed(1)} kg N (+${(coSuppliedN - reqN).toFixed(1)} kg excess). Consider a single-nutrient fertilizer (e.g. SSP/TSP) or reduce dose.`,
        kn: `ಹೆಚ್ಚುವರಿ ಸಾರಜನಕ: ಈ ಪ್ರಮಾಣವು ${coSuppliedN} kg N ನೀಡುತ್ತದೆ (ಬಾಕಿ ಗುರಿ ${reqN.toFixed(1)} kg N). ಏಕ-ಪೋಷಕಾಂಶ ಗೊಬ್ಬರ ಪರಿಗಣಿಸಿ.`
      });
    }
    if (coSuppliedP > reqP + 0.5) {
      oversupplyWarnings.push({
        en: `Phosphate oversupply: co-supplies ${coSuppliedP} kg P2O5 vs remaining target ${reqP.toFixed(1)} kg P2O5 (+${(coSuppliedP - reqP).toFixed(1)} kg excess).`,
        kn: `ಹೆಚ್ಚುವರಿ ರಂಜಕ: ${coSuppliedP} kg P2O5 (ಗುರಿ ${reqP.toFixed(1)} kg).`
      });
    }
    if (coSuppliedK > reqK + 0.5) {
      oversupplyWarnings.push({
        en: `Potash oversupply: co-supplies ${coSuppliedK} kg K2O vs remaining target ${reqK.toFixed(1)} kg K2O (+${(coSuppliedK - reqK).toFixed(1)} kg excess).`,
        kn: `ಹೆಚ್ಚುವರಿ ಪೊಟ್ಯಾಶ್: ${coSuppliedK} kg K2O (ಗುರಿ ${reqK.toFixed(1)} kg).`
      });
    }

    const excessiveWarning = recN > 400 || recP > 300 || recK > 400 || (productKg / ha) > 600;
    const blockedByOversupply = oversupplyWarnings.length > 0;

    return {
      available: true,
      zeroNeeded: false,
      blockedByOversupply,
      hectares: ha.toFixed(3),
      targetNutrient,
      targetReqKg: targetReqKg.toFixed(1),
      productPct: pct,
      productKg,
      coSuppliedN,
      coSuppliedP,
      coSuppliedK,
      oversupplyWarnings,
      excessiveWarning,
      reqN: reqN.toFixed(1),
      reqP: reqP.toFixed(1),
      reqK: reqK.toFixed(1)
    };
  }, [selectedCalcCrop, calcCtx, soilRecN, soilRecP, soilRecK, landArea, areaUnit, appliedN, appliedP, appliedK]);

  return (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden print:shadow-none print:border-none">
      {/* 1. PRODUCT IDENTIFICATION HERO */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-800 to-green-900 text-white p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            {imagePreview && (
              <img
                src={imagePreview}
                alt={idInfo.productName || 'Fertilizer'}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-white/30 bg-white/10 shrink-0"
              />
            )}
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-emerald-200 text-xs font-bold uppercase tracking-wider">
                <span>🧪 FERTILIZER IDENTIFICATION</span>
                <span>•</span>
                <span className="px-2 py-0.5 rounded-full bg-white/15 text-white">
                  {isKn ? idInfo.fertilizerCategory?.kn : idInfo.fertilizerCategory?.en}
                </span>
                {idInfo.grade && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-400/25 text-amber-100 font-black">
                    {idInfo.grade}
                  </span>
                )}
              </div>

              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                {fert.identifiedName?.en || idInfo.productName}
              </h2>
              {fert.identifiedName?.kn && (
                <div className="text-lg sm:text-xl font-bold text-emerald-200">
                  {fert.identifiedName.kn}
                </div>
              )}
              <div className="flex flex-wrap gap-3 text-xs text-emerald-100/90 pt-1">
                {idInfo.brand && <span><strong>{isKn ? 'ಬ್ರ್ಯಾಂಡ್:' : 'Brand:'}</strong> {idInfo.brand}</span>}
                {idInfo.chemicalName && <span><strong>{isKn ? 'ರಾಸಾಯನಿಕ:' : 'Chemical:'}</strong> {idInfo.chemicalName}</span>}
                {idInfo.packageWeightOrVolume && <span><strong>{isKn ? 'ತೂಕ/ಪ್ರಮಾಣ:' : 'Pack:'}</strong> {idInfo.packageWeightOrVolume}</span>}
              </div>
            </div>
          </div>

          <div className="bg-white/15 backdrop-blur-sm rounded-2xl px-4 py-2.5 border border-white/20 text-right shrink-0">
            <div className="text-[10px] uppercase tracking-wider text-emerald-200 font-bold">
              {isKn ? 'ಗುರುತಿಸುವಿಕೆ ಖಚಿತತೆ' : 'ID Confidence'}
            </div>
            <div className="text-2xl font-black">{Math.round((idInfo.modelConfidence || 0) * 100)}%</div>
            <div className="text-[10px] text-white/80">
              {idInfo.databaseMatched ? (isKn ? 'ದತ್ತಸಂಚಯ ತಾಳೆ' : 'DB Matched') : (isKn ? 'ಲೇಬಲ್ OCR' : 'Label OCR')}
            </div>
          </div>
        </div>
        <p className="mt-4 text-xs text-emerald-100/90">
          ⚠️ {isKn ? idInfo.authenticityDisclaimer?.kn : idInfo.authenticityDisclaimer?.en}
        </p>
      </div>

      <div className="p-6 sm:p-8 space-y-7">
        {/* MULTI-IMAGE CONTRADICTION WARNING */}
        {result.multiImageSynthesis?.contradictionsFound && (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-300 text-xs text-red-900 flex items-start gap-2.5">
            <ExclamationTriangleIcon className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-extrabold">
                {isKn ? 'ಎಚ್ಚರಿಕೆ: ಫೋಟೋಗಳ ನಡುವೆ ವ್ಯತ್ಯಾಸ ಕಂಡುಬಂದಿದೆ' : 'Warning: Conflicting Front & Back Labels Detected'}
              </div>
              <p className="mt-0.5">{isKn ? result.multiImageSynthesis.synthesisNotes?.kn : result.multiImageSynthesis.synthesisNotes?.en}</p>
            </div>
          </div>
        )}

        {/* 2. NUTRIENT COMPOSITION ANALYSIS */}
        <div className="space-y-3">
          <h3 className="text-base sm:text-lg font-extrabold text-gray-900 flex items-center gap-2">
            <BeakerIcon className="w-5 h-5 text-emerald-700" />
            <span>{isKn ? 'ಪೋಷಕಾಂಶ ಸಂಯೋಜನೆ ವಿಶ್ಲೇಷಣೆ' : 'Declared Nutrient Composition & Roles'}</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {nutrients.map((n, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-emerald-950">
                    {isKn ? n.name?.kn : n.name?.en}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-xs font-black">
                    {n.value !== null && n.value !== undefined ? `${n.value}${n.unit.startsWith('%') ? '%' : ' ' + n.unit}` : n.unit}
                  </span>
                </div>
                {n.elementalNote && (
                  <div className="text-[11px] font-semibold text-teal-800">{n.elementalNote}</div>
                )}
                <p className="text-[11px] text-gray-700 leading-snug">
                  {isKn ? n.role?.kn : n.role?.en}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. WHAT IS THIS FERTILIZER USED FOR? */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 space-y-2.5">
          <h3 className="text-lg font-black text-emerald-950 flex items-center gap-2">
            <SparklesIcon className="w-5 h-5 text-emerald-700" />
            <span>{isKn ? uses.heading?.kn : uses.heading?.en}</span>
          </h3>
          <p className="text-sm text-gray-800 font-medium leading-relaxed">
            {isKn ? uses.summary?.kn : uses.summary?.en}
          </p>
          <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-2.5 font-semibold">
            ℹ️ {isKn ? uses.diseaseDisclaimer?.kn : uses.diseaseDisclaimer?.en}
          </p>
        </div>

        {/* 4. WHICH CROPS CAN IT BE APPLIED TO? (HIGHEST PRIORITY - 75 CROPS) */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="text-lg font-black text-gray-900">
              🌾 {isKn ? cropsData.heading?.kn : cropsData.heading?.en}
            </h3>
            <div className="text-xs font-bold text-emerald-800">
              {isKn
                ? `ಬೆಂಬಲಿತ: ${cropsData.counts?.supported || 0} | ಷರತ್ತುಬದ್ಧ: ${cropsData.counts?.conditional || 0} | ನಿರ್ಬಂಧಿತ: ${cropsData.counts?.restricted || 0}`
                : `Supported: ${cropsData.counts?.supported || 0} | Conditional: ${cropsData.counts?.conditional || 0} | Restricted: ${cropsData.counts?.restricted || 0}`}
            </div>
          </div>

          {/* Suitability Group Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'supported', en: `Supported Use (${cropsData.counts?.supported || 0})`, kn: `ಶಿಫಾರಸು ಬೆಳೆಗಳು (${cropsData.counts?.supported || 0})` },
              { id: 'conditional', en: `Conditional (${cropsData.counts?.conditional || 0})`, kn: `ಷರತ್ತುಬದ್ಧ (${cropsData.counts?.conditional || 0})` },
              { id: 'restricted', en: `Not Recommended / Restricted (${cropsData.counts?.restricted || 0})`, kn: `ನಿರ್ಬಂಧಿತ (${cropsData.counts?.restricted || 0})` },
              { id: 'insufficient', en: `Insufficient Info (${cropsData.counts?.insufficient || 0})`, kn: `ಮಾಹಿತಿ ಅಪೂರ್ಣ (${cropsData.counts?.insufficient || 0})` }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSuitabilityTab(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  suitabilityTab === tab.id
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {isKn ? tab.kn : tab.en}
              </button>
            ))}
          </div>

          {/* Crop Filter & Search */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={cropSearch}
                onChange={(e) => setCropSearch(e.target.value)}
                placeholder={isKn ? 'ಬೆಳೆ ಹುಡುಕಿ (ಉದಾ: ಭತ್ತ, ಟೊಮೇಟೊ, ರಾಗಿ)...' : 'Search crops (e.g., Rice, Tomato, Ragi)...'}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-300 text-xs sm:text-sm"
              />
            </div>
            <select
              value={cropCategoryFilter}
              onChange={(e) => setCropCategoryFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-gray-300 bg-white text-xs sm:text-sm font-medium"
            >
              <option value="all">{isKn ? 'ಎಲ್ಲಾ ಬೆಳೆ ವರ್ಗಗಳು' : 'All Crop Categories'}</option>
              <option value="cereals">{isKn ? 'ಧಾನ್ಯಗಳು' : 'Cereals'}</option>
              <option value="millets">{isKn ? 'ಸಿರಿಧಾನ್ಯಗಳು' : 'Millets'}</option>
              <option value="pulses">{isKn ? 'ದ್ವಿದಳ ಧಾನ್ಯಗಳು' : 'Pulses'}</option>
              <option value="oilseeds">{isKn ? 'ಎಣ್ಣೆಕಾಳುಗಳು' : 'Oilseeds'}</option>
              <option value="vegetables">{isKn ? 'ತರಕಾರಿಗಳು' : 'Vegetables'}</option>
              <option value="fruits">{isKn ? 'ಹಣ್ಣುಗಳು' : 'Fruits'}</option>
              <option value="commercial">{isKn ? 'ವಾಣಿಜ್ಯ ಬೆಳೆಗಳು' : 'Commercial & Plantation'}</option>
              <option value="spices">{isKn ? 'ಮಸಾಲೆ ಬೆಳೆಗಳು' : 'Spices'}</option>
            </select>
          </div>

          {/* Crop Suitability Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[460px] overflow-y-auto pr-1">
            {filteredCrops.length === 0 ? (
              <div className="col-span-full p-6 text-center text-xs text-gray-500 bg-gray-50 rounded-2xl border border-gray-200">
                {isKn ? 'ಈ ವರ್ಗದಲ್ಲಿ ಹೊಂದಾಣಿಕೆಯಾಗುವ ಬೆಳೆಗಳಿಲ್ಲ.' : 'No crops match the selected filter in this suitability group.'}
              </div>
            ) : (
              filteredCrops.map((c) => (
                <div key={c.cropId} className="p-4 rounded-2xl border border-gray-200 bg-gray-50/70 flex flex-col justify-between gap-2.5">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{c.emoji}</span>
                        <div>
                          <div className="font-extrabold text-sm text-gray-900">
                            {isKn ? c.cropName?.kn : c.cropName?.en}
                          </div>
                          <div className="text-[11px] text-gray-500">
                            {isKn ? c.cropName?.en : c.cropName?.kn}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-white border border-gray-200 text-gray-600">
                        {isKn ? c.categoryName?.kn : c.categoryName?.en}
                      </span>
                    </div>

                    <p className="text-xs text-gray-700 leading-snug">
                      {isKn ? c.whyUseful?.kn : c.whyUseful?.en}
                    </p>
                    {c.applicationMethod && (
                      <div className="text-[11px] text-emerald-900 font-semibold">
                        📍 {isKn ? c.applicationMethod.kn : c.applicationMethod.en}
                      </div>
                    )}
                    {c.restrictions && suitabilityTab === 'restricted' && (
                      <div className="text-[11px] text-red-700 font-semibold">
                        ⚠️ {isKn ? c.restrictions.kn : c.restrictions.en}
                      </div>
                    )}
                    {c.sourceReference && (
                      <div className="text-[10px] text-gray-500">
                        {isKn ? 'ಮೂಲ:' : 'Source:'} {c.sourceReference}
                      </div>
                    )}
                  </div>

                  <Link
                    to={c.cropDetailLink}
                    className="inline-flex items-center justify-center px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-colors"
                  >
                    {isKn ? 'ಬೆಳೆ ವಿವರ ನೋಡಿ →' : 'View Crop Details →'}
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 5. HOW & WHEN TO USE */}
        <div className="p-5 rounded-2xl bg-teal-50/70 border border-teal-200 space-y-3">
          <h3 className="text-base font-extrabold text-teal-950">
            🛠️ {isKn ? howTo.heading?.kn : howTo.heading?.en}
          </h3>
          <div className="flex flex-wrap gap-2">
            {(howTo.supportedMethods || []).map((m) => (
              <span key={m.id} className="px-3 py-1 rounded-full bg-white border border-teal-300 text-teal-900 text-xs font-bold">
                ✓ {isKn ? m.kn : m.en}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-white border border-teal-100">
              <div className="font-bold text-teal-800">{isKn ? 'ಸೂಕ್ತ ಬೆಳವಣಿಗೆ ಹಂತ' : 'Recommended Growth Stage'}</div>
              <p className="text-gray-700 mt-0.5">{isKn ? howTo.growthStageRecommendations?.kn : howTo.growthStageRecommendations?.en}</p>
            </div>
            <div className="p-3 rounded-xl bg-white border border-teal-100">
              <div className="font-bold text-teal-800">{isKn ? 'ಮಣ್ಣಿನ ತೇವಾಂಶ ಮತ್ತು ಬಳಕೆ ಎಚ್ಚರಿಕೆ' : 'Soil Moisture & Placement'}</div>
              <p className="text-gray-700 mt-0.5">{isKn ? howTo.soilMoistureAndPlacement?.kn : howTo.soilMoistureAndPlacement?.en}</p>
            </div>
          </div>
          <p className="text-xs text-amber-900 font-semibold">
            ⚠️ {isKn ? howTo.restrictions?.kn : howTo.restrictions?.en}
          </p>
        </div>

        {/* 6. SMART CROP-SPECIFIC FERTILIZER REQUIREMENT CALCULATOR */}
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
          <div className="flex items-center gap-2 font-extrabold text-slate-900 text-base">
            <CalculatorIcon className="w-5 h-5 text-emerald-700" />
            <span>{isKn ? 'ಬೆಳೆ-ನಿರ್ದಿಷ್ಟ ಗೊಬ್ಬರ ಪ್ರಮಾಣ ಕ್ಯಾಲ್ಕುಲೇಟರ್' : 'Smart Crop-Specific Fertilizer Requirement Calculator'}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div>
              <label className="block font-bold text-gray-700 mb-1">{isKn ? 'ಬೆಳೆ ಆಯ್ಕೆಮಾಡಿ' : 'Select Crop'}</label>
              <select
                value={calcCropId}
                onChange={(e) => setCalcCropId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-white font-medium"
              >
                <option value="">{isKn ? '-- ಬೆಳೆ ಆಯ್ಕೆ --' : '-- Choose Crop --'}</option>
                {calculableCrops.map((c) => (
                  <option key={c.cropId} value={c.cropId}>
                    {c.emoji} {isKn ? c.cropName?.kn : c.cropName?.en}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">{isKn ? 'ಜಮೀನಿನ ವಿಸ್ತೀರ್ಣ' : 'Land Area'}</label>
              <div className="flex gap-1.5">
                <input
                  type="number"
                  min="0.01"
                  step="0.1"
                  value={landArea}
                  onChange={(e) => setLandArea(e.target.value)}
                  className="w-24 px-2.5 py-2 rounded-xl border border-gray-300 bg-white font-semibold"
                />
                <select
                  value={areaUnit}
                  onChange={(e) => setAreaUnit(e.target.value)}
                  className="flex-1 px-2 py-2 rounded-xl border border-gray-300 bg-white font-medium"
                >
                  <option value="acre">{isKn ? 'ಎಕರೆ' : 'Acre'}</option>
                  <option value="hectare">{isKn ? 'ಹೆಕ್ಟೇರ್' : 'Hectare'}</option>
                  <option value="gunta">{isKn ? 'ಗುಂಟೆ' : 'Gunta'}</option>
                  <option value="sqm">{isKn ? 'ಚ.ಮೀ' : 'Sq. Metre'}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">{isKn ? 'ಬೆಳವಣಿಗೆ ಹಂತ' : 'Growth Stage'}</label>
              <select
                value={growthStage}
                onChange={(e) => setGrowthStage(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-white font-medium"
              >
                <option value="basal">{isKn ? 'ಬಿತ್ತನೆ / ಬುಡ ಗೊಬ್ಬರ' : 'Basal / Sowing'}</option>
                <option value="vegetative">{isKn ? 'ಸಸ್ಯಕ ಬೆಳವಣಿಗೆ' : 'Vegetative / Tillering'}</option>
                <option value="reproductive">{isKn ? 'ಹೂವು / ಕಾಯಿ ಹಂತ' : 'Flowering / Fruiting'}</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">{isKn ? 'ಪ್ರದೇಶ / ಜಿಲ್ಲೆ' : 'Location / Region'}</label>
              <input
                type="text"
                value={regionNote}
                onChange={(e) => setRegionNote(e.target.value)}
                placeholder={isKn ? 'ಉದಾ: ಮಂಡ್ಯ / ಧಾರವಾಡ' : 'e.g., Mandya / Dharwad'}
                className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block font-bold text-emerald-900 mb-1">
                {isKn ? 'ಮಣ್ಣು ಪರೀಕ್ಷೆ ಶಿಫಾರಸು N (kg/ha)' : 'Soil Test Target N (kg/ha)'}
              </label>
              <input
                type="number"
                min="0"
                data-testid="soil-rec-n"
                value={soilRecN}
                onChange={(e) => setSoilRecN(e.target.value)}
                placeholder={selectedCalcCrop?.documentedNpkKgPerHa ? `Doc: ${selectedCalcCrop.documentedNpkKgPerHa.nKgPerHa}` : '0'}
                className="w-full px-3 py-1.5 rounded-xl border border-emerald-300 bg-white font-semibold"
              />
            </div>
            <div>
              <label className="block font-bold text-emerald-900 mb-1">
                {isKn ? 'ಮಣ್ಣು ಪರೀಕ್ಷೆ ಶಿಫಾರಸು P2O5 (kg/ha)' : 'Soil Test Target P2O5 (kg/ha)'}
              </label>
              <input
                type="number"
                min="0"
                data-testid="soil-rec-p"
                value={soilRecP}
                onChange={(e) => setSoilRecP(e.target.value)}
                placeholder={selectedCalcCrop?.documentedNpkKgPerHa ? `Doc: ${selectedCalcCrop.documentedNpkKgPerHa.p2o5KgPerHa}` : '0'}
                className="w-full px-3 py-1.5 rounded-xl border border-emerald-300 bg-white font-semibold"
              />
            </div>
            <div>
              <label className="block font-bold text-emerald-900 mb-1">
                {isKn ? 'ಮಣ್ಣು ಪರೀಕ್ಷೆ ಶಿಫಾರಸು K2O (kg/ha)' : 'Soil Test Target K2O (kg/ha)'}
              </label>
              <input
                type="number"
                min="0"
                data-testid="soil-rec-k"
                value={soilRecK}
                onChange={(e) => setSoilRecK(e.target.value)}
                placeholder={selectedCalcCrop?.documentedNpkKgPerHa ? `Doc: ${selectedCalcCrop.documentedNpkKgPerHa.k2oKgPerHa}` : '0'}
                className="w-full px-3 py-1.5 rounded-xl border border-emerald-300 bg-white font-semibold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs items-center">
            <input
              type="number"
              min="0"
              value={appliedN}
              onChange={(e) => setAppliedN(e.target.value)}
              placeholder={isKn ? 'ಈಗಾಗಲೇ ನೀಡಿದ N (kg)' : 'Already applied N (kg)'}
              className="px-3 py-1.5 rounded-xl border border-gray-300 bg-white"
              title="Already supplied Nitrogen (kg)"
            />
            <input
              type="number"
              min="0"
              value={appliedP}
              onChange={(e) => setAppliedP(e.target.value)}
              placeholder={isKn ? 'ಈಗಾಗಲೇ ನೀಡಿದ P2O5 (kg)' : 'Already applied P2O5 (kg)'}
              className="px-3 py-1.5 rounded-xl border border-gray-300 bg-white"
              title="Already supplied P2O5 (kg)"
            />
            <input
              type="number"
              min="0"
              value={appliedK}
              onChange={(e) => setAppliedK(e.target.value)}
              placeholder={isKn ? 'ಈಗಾಗಲೇ ನೀಡಿದ K2O (kg)' : 'Already applied K2O (kg)'}
              className="px-3 py-1.5 rounded-xl border border-gray-300 bg-white"
              title="Already supplied K2O (kg)"
            />
          </div>

          {calcResult.available ? (
            calcResult.blockedByOversupply ? (
              <div className="p-4 rounded-xl bg-red-50 border border-red-300 text-xs space-y-2 text-red-950">
                <div className="font-extrabold text-sm">
                  ⛔ {isKn
                    ? 'ಅಸುರಕ್ಷಿತ ಪ್ರಮಾಣ ಶಿಫಾರಸನ್ನು ತಡೆಹಿಡಿಯಲಾಗಿದೆ — ಪೋಷಕಾಂಶ ಅಧಿಕ ಪೂರೈಕೆ ಸಂಘರ್ಷ'
                    : 'Unsafe Application Recommendation Blocked — Nutrient Oversupply Conflict'}
                </div>
                <p className="font-medium">
                  {isKn
                    ? 'ಈ ಸಂಯುಕ್ತ ಗೊಬ್ಬರವನ್ನು ಬಳಸುವುದರಿಂದ ಉದ್ದೇಶಿತ ಪ್ರಮಾಣಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಪೋಷಕಾಂಶ ಪೂರೈಕೆಯಾಗುತ್ತದೆ:'
                    : 'Using this complex fertilizer to meet the primary nutrient target would oversupply another nutrient beyond its remaining target:'}
                </p>
                {(calcResult.oversupplyWarnings || []).map((w, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-white border border-red-200 font-semibold">
                    ⚠️ {isKn ? w.kn : w.en}
                  </div>
                ))}
              </div>
            ) : (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-xs space-y-2">
              <div className="font-extrabold text-emerald-950 text-sm">
                {calcResult.zeroNeeded
                  ? (isKn
                    ? 'ಅಂದಾಜು ಗೊಬ್ಬರ ಪ್ರಮಾಣ: 0.0 ಕೆಜಿ (ಮಣ್ಣು ಪರೀಕ್ಷಾ ಗುರಿ ಅಥವಾ ಬಾಕಿ ಅಗತ್ಯ 0 kg ಆಗಿದೆ)'
                    : 'Estimated Product Quantity: 0.0 kg (zero remaining target requirement)')
                  : (isKn
                    ? `ಅಂದಾಜು ಗೊಬ್ಬರ ಪ್ರಮಾಣ: ${calcResult.productKg} ಕೆಜಿ (${calcResult.targetNutrient} ಅಗತ್ಯ: ${calcResult.targetReqKg} ಕೆಜಿ)`
                    : `Estimated Product Quantity: ${calcResult.productKg} kg (for ${calcResult.targetReqKg} kg ${calcResult.targetNutrient} requirement)`)}
              </div>
              {!calcResult.zeroNeeded && (
                <>
                  <div className="text-emerald-900 font-semibold">
                    {isKn ? 'ಈ ಗೊಬ್ಬರದಿಂದ ಏಕಕಾಲದಲ್ಲಿ ದೊರೆಯುವ ಪೋಷಕಾಂಶಗಳು:' : 'Simultaneously Supplied by This Product:'}{' '}
                    N = {calcResult.coSuppliedN} kg | P₂O₅ = {calcResult.coSuppliedP} kg | K₂O = {calcResult.coSuppliedK} kg
                  </div>
                  <div className="text-emerald-900">
                    {isKn ? 'ಒಟ್ಟು ಬಾಕಿ ಪೋಷಕಾಂಶ ಅಗತ್ಯ' : 'Remaining Crop Nutrient Need'}: N = {calcResult.reqN} kg, P₂O₅ = {calcResult.reqP} kg, K₂O = {calcResult.reqK} kg ({calcResult.hectares} ha)
                  </div>
                  <div className="text-[11px] text-emerald-800">
                    {isKn ? 'ಲೆಕ್ಕಾಚಾರ ವಿಧಾನ:' : 'Method:'} ({calcResult.targetReqKg} kg × 100) / {calcResult.productPct}% = {calcResult.productKg} kg | {isKn ? 'ಮೂಲ:' : 'Source:'} {calcCtx.source}
                  </div>
                </>
              )}
              {calcResult.excessiveWarning && (
                <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-300 text-amber-950 font-bold">
                  🚨 {isKn
                    ? 'ಪ್ರಾಥಮಿಕ ತಪಾಸಣೆ ಎಚ್ಚರಿಕೆ: ನಮೂದಿಸಿದ ಪ್ರಮಾಣವು ಸಾಮಾನ್ಯ ತಪಾಸಣೆ ಮಿತಿಗಿಂತ ಹೆಚ್ಚಾಗಿದೆ (ಇವು ಸಾರ್ವತ್ರಿಕ ಸುರಕ್ಷಿತ ಮಿತಿಗಳಲ್ಲ). ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮತ್ತು KVK ತಜ್ಞರೊಂದಿಗೆ ದೃಢೀಕರಿಸಿ.'
                    : 'Screening Warning Only (Not a Universal Safe Limit): Entered target or calculated rate exceeds general screening thresholds (>600 kg/ha product or >400 kg/ha N/K2O). Confirm crop- and soil-specific limits with KVK.'}
                </div>
              )}
            </div>
            )
          ) : (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-950">
              ℹ️ {isKn ? calcResult.reason?.kn : calcResult.reason?.en}
            </div>
          )}
        </div>

        {/* 7. PRECAUTIONS, STORAGE & REFERENCE INFO */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2">
            <div className="font-extrabold text-amber-950 flex items-center gap-1.5">
              <ShieldCheckIcon className="w-4 h-4 text-amber-700" />
              <span>{isKn ? 'ಸುರಕ್ಷತೆ, ಸಂಗ್ರಹಣೆ ಮತ್ತು ಮಿಶ್ರಣ ಎಚ್ಚರಿಕೆ' : 'Precautions, Storage & Mixing Compatibility'}</span>
            </div>
            <p className="text-gray-800"><strong>{isKn ? 'ಸುರಕ್ಷತೆ:' : 'Handling & PPE:'}</strong> {isKn ? precautions.safetyPrecautions?.kn : precautions.safetyPrecautions?.en}</p>
            <p className="text-gray-800"><strong>{isKn ? 'ಸಂಗ್ರಹಣೆ:' : 'Storage:'}</strong> {isKn ? precautions.storageGuidance?.kn : precautions.storageGuidance?.en}</p>
            <p className="text-gray-800"><strong>{isKn ? 'ಮಿಶ್ರಣ:' : 'Compatibility:'}</strong> {isKn ? precautions.mixingCompatibility?.kn : precautions.mixingCompatibility?.en}</p>
          </div>

          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-2.5">
            <div className="font-extrabold text-gray-900 flex items-center gap-1.5">
              <BookOpenIcon className="w-4 h-4 text-emerald-700" />
              <span>{isKn ? 'ಅಧಿಕೃತ ಉಲ್ಲೇಖಗಳು ಮತ್ತು ಮುಂದಿನ ಕೊಂಡಿಗಳು' : 'Verified References & AgroGuide Links'}</span>
            </div>
            <ul className="list-disc pl-4 text-gray-700 space-y-0.5">
              {(refInfo.sourceReferences || []).map((src, i) => (
                <li key={i}>{src}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link to="/crops" className="px-2.5 py-1 rounded-lg bg-white border border-gray-300 font-bold text-emerald-800 hover:bg-emerald-50">
                {isKn ? 'ಬೆಳೆ ಆಯ್ಕೆ' : 'Crop Selection'}
              </Link>
              <Link to="/scanner/soil" className="px-2.5 py-1 rounded-lg bg-white border border-gray-300 font-bold text-emerald-800 hover:bg-emerald-50">
                {isKn ? 'ಮಣ್ಣು ಸ್ಕ್ಯಾನರ್' : 'Soil Scanner'}
              </Link>
              <Link to="/organic" className="px-2.5 py-1 rounded-lg bg-white border border-gray-300 font-bold text-emerald-800 hover:bg-emerald-50">
                {isKn ? 'ಸಾವಯವ ಕೃಷಿ' : 'Organic Farming'}
              </Link>
              <Link to="/crop-diseases" className="px-2.5 py-1 rounded-lg bg-white border border-gray-300 font-bold text-emerald-800 hover:bg-emerald-50">
                {isKn ? 'ಬೆಳೆ ರೋಗಗಳು' : 'Crop Diseases'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
