import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheckIcon,
  BeakerIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  CalculatorIcon,
  TagIcon,
  BookOpenIcon
} from '@heroicons/react/24/outline';

const QUALITY_BADGE_STYLES = {
  GOOD_VISUAL_APPEARANCE: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  MODERATE_VISUAL_QUALITY: 'bg-amber-100 text-amber-900 border-amber-300',
  POOR_VISUAL_QUALITY: 'bg-red-100 text-red-900 border-red-300',
  MIXED_OR_CONTAMINATED: 'bg-orange-100 text-orange-900 border-orange-300',
  INSUFFICIENT_IMAGE_EVIDENCE: 'bg-slate-100 text-slate-800 border-slate-300'
};

const DEFECT_STATUS_META = {
  NO_VISIBLE_DEFECT: {
    en: 'No Visible Defect',
    kn: 'ದೃಶ್ಯ ದೋಷವಿಲ್ಲ',
    cls: 'bg-emerald-100 text-emerald-800'
  },
  VISIBLE_DEFECT: {
    en: 'Visible Defect',
    kn: 'ದೃಶ್ಯ ದೋಷ ಕಂಡುಬಂದಿದೆ',
    cls: 'bg-red-100 text-red-800'
  },
  SUSPECTED_DEFECT: {
    en: 'Suspected Defect',
    kn: 'ಸಂಭಾವ್ಯ ದೋಷ',
    cls: 'bg-amber-100 text-amber-900'
  },
  NOT_ASSESSABLE: {
    en: 'Not Assessable',
    kn: 'ಮೌಲ್ಯಮಾಪನ ಸಾಧ್ಯವಿಲ್ಲ',
    cls: 'bg-gray-100 text-gray-600'
  }
};

export default function SeedReportSection({ result, language = 'en' }) {
  const isKn = language === 'kn';
  const seed = result?.seedAnalysis;
  const [seedsTested, setSeedsTested] = useState('');
  const [normalSeedlings, setNormalSeedlings] = useState('');

  if (!seed) return null;

  const idInfo = seed.seedIdentification || {};
  const overall = seed.overallVisualQuality || {};
  const counts = seed.visibleSampleCounts || {};
  const packet = seed.packetLabelAnalysis || {};
  const sowing = seed.sowingGuidance || null;

  const testedNum = Number(seedsTested);
  const normalNum = Number(normalSeedlings);
  const canCalculateGerm =
    seedsTested !== '' &&
    normalSeedlings !== '' &&
    Number.isFinite(testedNum) &&
    Number.isFinite(normalNum) &&
    testedNum > 0 &&
    normalNum >= 0 &&
    normalNum <= testedNum;
  const germinationPct = canCalculateGerm ? ((normalNum / testedNum) * 100).toFixed(1) : null;

  return (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden print:shadow-none print:border-none">
      {/* HERO SEED IDENTIFICATION BANNER */}
      <div className="bg-gradient-to-r from-amber-900 via-emerald-900 to-teal-900 text-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-amber-200 text-xs font-bold uppercase tracking-wider">
              <span>🌾 SEED IDENTIFICATION</span>
              {idInfo.cropCategoryName && (
                <>
                  <span>•</span>
                  <span className="px-2 py-0.5 rounded-full bg-white/15 text-white">
                    {isKn ? idInfo.cropCategoryName.kn : idInfo.cropCategoryName.en}
                  </span>
                </>
              )}
              {idInfo.plantingMaterialLabel && (
                <span className="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-100">
                  {isKn ? idInfo.plantingMaterialLabel.kn : idInfo.plantingMaterialLabel.en}
                </span>
              )}
            </div>

            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              {idInfo.commonName?.en || result.identifiedName?.en}
            </h2>
            {idInfo.commonName?.kn && idInfo.commonName.kn !== idInfo.commonName.en && (
              <div className="text-lg sm:text-xl font-bold text-emerald-200">
                {idInfo.commonName.kn}
              </div>
            )}
            {idInfo.scientificName && (
              <div className="text-sm italic text-amber-100/90 font-medium">
                {idInfo.scientificName}
              </div>
            )}
          </div>

          <div className="flex flex-col items-start sm:items-end gap-2 shrink-0">
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl px-4 py-2.5 border border-white/20 text-right">
              <div className="text-[10px] uppercase tracking-wider text-amber-200 font-bold">
                {isKn ? 'ಮಾದರಿ ಗುರುತಿಸುವಿಕೆ ಖಚಿತತೆ' : 'Model ID Confidence'}
              </div>
              <div className="text-2xl font-black">
                {Math.round((idInfo.modelConfidence || 0) * 100)}%
              </div>
              <div className="text-[10px] text-white/80">
                {isKn ? 'ಗುಣಮಟ್ಟಕ್ಕಿಂತ ಪ್ರತ್ಯೇಕ' : 'Separate from quality'}
              </div>
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs text-amber-100/90 leading-relaxed">
          {isKn ? idInfo.varietyDisclaimer?.kn : idInfo.varietyDisclaimer?.en}
        </p>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        {/* SAFETY / SUPERVISED DEMO MODE NOTICE */}
        {seed.safetyAdvisory && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-start gap-2.5">
            <ShieldCheckIcon className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-bold">
                {isKn ? 'ಸುರಕ್ಷತಾ ಮತ್ತು ಪ್ರದರ್ಶನ ಮಾರ್ಗಸೂಚಿ' : 'Farmer Safety & Screening Notice'}
              </div>
              <p className="leading-relaxed">{isKn ? seed.safetyAdvisory.kn : seed.safetyAdvisory.en}</p>
            </div>
          </div>
        )}

        {/* 4-SECTION SEED PEST & TREATMENT GUIDANCE */}
        {seed.pestGuidance && (
          <div className="space-y-4">
            {/* Result State Banner */}
            <div className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-2 ${seed.pestGuidance.resultState?.badgeClass || 'bg-slate-100 text-slate-800 border-slate-300'}`}>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider opacity-80">
                  {isKn ? 'ಬೀಜ ತಪಾಸಣೆ ಸ್ಥಿತಿ' : 'Seed Screening Result State'}
                </div>
                <div className="text-lg font-black">
                  {isKn ? seed.pestGuidance.resultState?.kn : seed.pestGuidance.resultState?.en}
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-white/80 text-xs font-bold">
                {seed.pestGuidance.intendedUse === 'pre_sowing_seed'
                  ? (isKn ? 'ಬಿತ್ತನೆಗೆ ಬೀಜ' : 'Intended for Sowing')
                  : seed.pestGuidance.intendedUse === 'stored_grain'
                  ? (isKn ? 'ಶೇಖರಣಾ ಬೀಜ / ಧಾನ್ಯ' : 'Stored Seed / Grain')
                  : (isKn ? 'ಉದ್ದೇಶ: ಖಚಿತವಿಲ್ಲ' : 'Intended Use: Not Sure')}
              </span>
            </div>

            {/* Section A: What is visible in this photo */}
            <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50/70 space-y-2.5">
              <h3 className="text-sm sm:text-base font-extrabold text-gray-900">
                A. {isKn ? 'ಈ ಫೋಟೋದಲ್ಲಿ ಕಂಡುಬರುವುದು' : 'What is visible in this photo'}
              </h3>
              <p className="text-xs sm:text-sm text-gray-800 leading-relaxed">
                {isKn
                  ? seed.pestGuidance.whatScannerObserved?.summary?.kn
                  : seed.pestGuidance.whatScannerObserved?.summary?.en}
              </p>
              {Array.isArray(seed.visibleObservations) && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {seed.visibleObservations.map((obs) => (
                    <span
                      key={obs.key}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                        obs.observed
                          ? 'bg-orange-100 text-orange-900 border-orange-300'
                          : 'bg-white text-gray-500 border-gray-200'
                      }`}
                    >
                      {obs.observed ? '● ' : '○ '}
                      {isKn ? obs.label?.kn : obs.label?.en}
                    </span>
                  ))}
                </div>
              )}
              <p className="text-[11px] text-gray-600 italic">
                {isKn
                  ? seed.pestGuidance.whatScannerObserved?.separationNote?.kn
                  : seed.pestGuidance.whatScannerObserved?.separationNote?.en}
              </p>
            </div>

            {/* Section B: What the visible signs might mean */}
            <div className="p-5 rounded-2xl border border-blue-200 bg-blue-50/40 space-y-1.5">
              <h3 className="text-sm sm:text-base font-extrabold text-blue-950">
                B. {isKn ? 'ಕಂಡುಬಂದ ಲಕ್ಷಣಗಳ ಸಂಭಾವ್ಯ ಅರ್ಥ' : 'What the visible signs might mean'}
              </h3>
              <p className="text-xs sm:text-sm text-blue-900 leading-relaxed">
                {isKn
                  ? seed.pestGuidance.whatMightExplainIt?.kn
                  : seed.pestGuidance.whatMightExplainIt?.en}
              </p>
            </div>

            {/* Section C: What to check or photograph next */}
            <div className="p-5 rounded-2xl border border-emerald-200 bg-emerald-50/50 space-y-2">
              <h3 className="text-sm sm:text-base font-extrabold text-emerald-950">
                C. {isKn ? 'ಮುಂದೆ ಏನು ಪರಿಶೀಲಿಸಬೇಕು ಅಥವಾ ಫೋಟೋ ತೆಗೆಯಬೇಕು' : 'What to check or photograph next'}
              </h3>
              <ul className="space-y-1.5 list-disc list-inside text-xs sm:text-sm text-emerald-950">
                {(seed.pestGuidance.whatFarmerShouldCheckNext || []).map((item, idx) => (
                  <li key={idx}>{isKn ? item.kn : item.en}</li>
                ))}
              </ul>
            </div>

            {/* Section D: Verified options, if the seed, pest, and intended use match a source */}
            <div className="p-5 rounded-2xl border border-purple-200 bg-purple-50/40 space-y-3">
              <h3 className="text-sm sm:text-base font-extrabold text-purple-950 flex items-center gap-2">
                <BeakerIcon className="w-5 h-5 text-purple-700" />
                <span>
                  D. {isKn ? 'ಬೀಜ, ಕೀಟ ಮತ್ತು ಬಳಕೆಯ ಉದ್ದೇಶ ತಾಳೆಯಾದರೆ ದೃಢೀಕೃತ ಆಯ್ಕೆಗಳು' : 'Verified options, if the seed, pest, and intended use match a source'}
                </span>
              </h3>

              {seed.pestGuidance.verifiedOptions?.status === 'VERIFIED_MATCH' ? (
                <div className="space-y-3">
                  <p className="text-xs sm:text-sm font-semibold text-emerald-900">
                    {isKn
                      ? seed.pestGuidance.verifiedOptions.message?.kn
                      : seed.pestGuidance.verifiedOptions.message?.en}
                  </p>
                  {seed.pestGuidance.verifiedOptions.matches.map((lbl) => (
                    <div
                      key={lbl.id}
                      className="p-4 rounded-xl bg-white border border-purple-200 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="font-extrabold text-sm sm:text-base text-gray-900">
                            {lbl.productName}
                          </div>
                          <div className="text-xs text-purple-800 font-semibold">
                            {lbl.formulationType} • {isKn ? lbl.targetPestLabel?.kn : lbl.targetPestLabel?.en}
                          </div>
                        </div>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
                          ✓ PPQS/CIBRC ({lbl.reviewDate})
                        </span>
                      </div>

                      {lbl.requiresLicensedFumigation && lbl.licensedProfessionalReferral ? (
                        <div className="p-3 rounded-xl bg-red-50 border border-red-300 text-xs sm:text-sm text-red-900 font-semibold">
                          ⚠️ {isKn ? lbl.licensedProfessionalReferral.kn : lbl.licensedProfessionalReferral.en}
                        </div>
                      ) : (
                        <div className="text-xs sm:text-sm text-gray-800">
                          <span className="font-bold">{isKn ? 'ಲೇಬಲ್ ಸೂಚನೆ: ' : 'Label directions: '}</span>
                          {isKn ? lbl.labelDirections?.kn : lbl.labelDirections?.en}
                        </div>
                      )}

                      <div className="text-xs text-amber-900 bg-amber-50 p-2.5 rounded-lg border border-amber-200">
                        <span className="font-bold">{isKn ? 'ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು: ' : 'Precautions: '}</span>
                        {isKn ? lbl.precautions?.kn : lbl.precautions?.en}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-600 pt-1 border-t border-gray-100">
                        <span>{lbl.sourceAuthority} — {lbl.sourceDocument}</span>
                        {lbl.sourceUrl && (
                          <a
                            href={lbl.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-purple-800 font-bold underline"
                          >
                            {isKn ? 'ಅಧಿಕೃತ ಮೂಲ' : 'Official Source'} ↗
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 space-y-1.5">
                  <div className="font-bold text-xs sm:text-sm text-amber-950">
                    {isKn
                      ? seed.pestGuidance.verifiedOptions?.message?.kn
                      : seed.pestGuidance.verifiedOptions?.message?.en}
                  </div>
                  <p className="text-xs text-amber-900">
                    {isKn
                      ? seed.pestGuidance.verifiedOptions?.nextStep?.kn
                      : seed.pestGuidance.verifiedOptions?.nextStep?.en}
                  </p>
                </div>
              )}

              {/* ICAR / University Educational References */}
              {seed.pestGuidance.educationalReferences?.length > 0 && (
                <div className="pt-2 space-y-1.5">
                  <div className="text-[11px] font-bold uppercase text-gray-600">
                    {isKn ? 'ICAR / ಕೃಷಿ ವಿಶ್ವವಿದ್ಯಾಲಯ ಉಲ್ಲೇಖಗಳು' : 'ICAR & Agricultural University References'}
                  </div>
                  {seed.pestGuidance.educationalReferences.map((ref, idx) => (
                    <div
                      key={idx}
                      className="flex flex-wrap items-center justify-between gap-2 text-xs bg-white p-2.5 rounded-lg border border-gray-200"
                    >
                      <span>
                        <strong>{ref.institution}</strong> — {ref.documentTitle} ({ref.reviewDate})
                      </span>
                      <a
                        href={ref.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 font-bold underline"
                      >
                        {isKn ? 'ಮೂಲ ನೋಡಿ' : 'Source'} ↗
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* OVERALL VISUAL QUALITY CLASSIFICATION */}
        <div className={`p-5 rounded-2xl border ${QUALITY_BADGE_STYLES[overall.classification] || QUALITY_BADGE_STYLES.INSUFFICIENT_IMAGE_EVIDENCE}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider opacity-80">
                {isKn ? 'ಒಟ್ಟಾರೆ ದೃಶ್ಯ ಗುಣಮಟ್ಟ ವರ್ಗೀಕರಣ (ಪ್ರಾಥಮಿಕ ತಪಾಸಣೆ)' : 'Overall Visual Quality Screening'}
              </div>
              <h3 className="text-lg sm:text-xl font-black mt-0.5">
                {isKn ? overall.label?.kn : overall.label?.en} ({overall.classification})
              </h3>
            </div>
          </div>
          <p className="text-sm mt-2 font-medium leading-relaxed">
            {isKn ? overall.summary?.kn : overall.summary?.en}
          </p>
          <p className="text-[11px] mt-2 font-semibold opacity-85">
            ⚠️ {isKn ? overall.screeningDisclaimer?.kn : overall.screeningDisclaimer?.en}
          </p>
        </div>

        {/* MORPHOLOGICAL SEED IDENTIFICATION DETAILS */}
        <div className="space-y-3">
          <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
            <span>🔬</span>
            <span>{isKn ? 'ದೃಶ್ಯ ಬೀಜ ಗುರುತಿಸುವಿಕೆ ಮತ್ತು ಲಕ್ಷಣಗಳು' : 'Visual Seed Identification & Morphology'}</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            {[
              { label: isKn ? 'ಬೀಜದ ವಿಧ' : 'Seed Type', val: idInfo.seedType },
              { label: isKn ? 'ಕಾಣುವ ಬಣ್ಣ' : 'Visible Colour', val: idInfo.visibleColour },
              { label: isKn ? 'ಆಕಾರ' : 'Visible Shape', val: idInfo.visibleShape },
              { label: isKn ? 'ಮೇಲ್ಮೈ ವಿನ್ಯಾಸ' : 'Surface Texture', val: idInfo.surfaceTexture },
              { label: isKn ? 'ಗಾತ್ರ ವ್ಯತ್ಯಾಸ' : 'Size Variation', val: idInfo.sizeVariation },
              { label: isKn ? 'ಬೀಜದ ಸಿಪ್ಪೆ ಲಕ್ಷಣ' : 'Seed Coat Characteristics', val: idInfo.seedCoatCharacteristics }
            ].map((item, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-gray-50 border border-gray-200">
                <div className="text-[11px] font-bold text-gray-500">{item.label}</div>
                <div className="text-gray-900 font-semibold mt-0.5">
                  {isKn ? item.val?.kn : item.val?.en}
                </div>
              </div>
            ))}
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950">
            <span className="font-bold">{isKn ? 'ದೃಶ್ಯ ಪುರಾವೆ: ' : 'Visible Evidence: '}</span>
            <span>{isKn ? idInfo.identificationEvidence?.kn : idInfo.identificationEvidence?.en}</span>
          </div>
          {Array.isArray(idInfo.alternativeIdentities) && idInfo.alternativeIdentities.length > 0 && (
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
              <div className="font-bold text-slate-800">
                {isKn ? 'ಪರ್ಯಾಯ ಸಂಭಾವ್ಯ ಬೀಜ ಗುರುತುಗಳು' : 'Alternative Possible Seed Identities'}
              </div>
              {idInfo.alternativeIdentities.map((alt, i) => (
                <div key={i} className="text-slate-700">
                  • <span className="font-semibold">{isKn ? alt.commonName?.kn : alt.commonName?.en}</span>{' '}
                  {alt.scientificName && <span className="italic text-slate-500">({alt.scientificName})</span>}
                  {alt.distinguishingNote && (
                    <span> — {isKn ? alt.distinguishingNote.kn : alt.distinguishingNote.en}</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 14-PARAMETER VISUAL SEED QUALITY ASSESSMENT */}
        <div className="space-y-3">
          <h3 className="text-base font-extrabold text-gray-900">
            {isKn ? '14 ಅಂಶಗಳ ದೃಶ್ಯ ಬೀಜ ಗುಣಮಟ್ಟ ತಪಾಸಣೆ' : '14-Point Visual Seed Quality Assessment'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {(seed.visualQualityAssessment || []).map((item) => {
              const meta = DEFECT_STATUS_META[item.status] || DEFECT_STATUS_META.NOT_ASSESSABLE;
              return (
                <div key={item.key} className="p-3 rounded-xl border border-gray-200 bg-white flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-gray-900">
                      {isKn ? item.label?.kn : item.label?.en}
                    </span>
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${meta.cls}`}>
                      {isKn ? meta.kn : meta.en}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-600 leading-snug">
                    {isKn ? item.evidence?.kn : item.evidence?.en}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* VISIBLE SAMPLE COUNTING (ONLY WHEN SEPARATED / ASSESSABLE) */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
          <div className="font-extrabold text-slate-900">
            {isKn ? 'ದೃಶ್ಯ ಮಾದರಿ ಎಣಿಕೆ (ಫೋಟೋದಲ್ಲಿ ಕಾಣುವ ಮಾದರಿ ಮಾತ್ರ)' : 'Visible Sample Counts (Examined Sample Only)'}
          </div>
          {counts.countingAvailable ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
              <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                <div className="text-[10px] text-slate-500">{isKn ? 'ಅಂದಾಜು ಬೀಜಗಳು' : 'Approx. Visible Seeds'}</div>
                <div className="text-lg font-black text-slate-900">{counts.approximateVisibleSeedCount}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                <div className="text-[10px] text-slate-500">{isKn ? 'ಹಾನಿಗೊಳಗಾದವು' : 'Visible Damaged'}</div>
                <div className="text-lg font-black text-amber-700">{counts.visibleDamagedCount ?? '—'}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                <div className="text-[10px] text-slate-500">{isKn ? 'ಒಡೆದ ಬೀಜಗಳು' : 'Visible Broken'}</div>
                <div className="text-lg font-black text-orange-700">{counts.visibleBrokenCount ?? '—'}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                <div className="text-[10px] text-slate-500">{isKn ? 'ಕೀಟ ಹಾನಿ' : 'Insect-Damaged'}</div>
                <div className="text-lg font-black text-red-700">{counts.visibleInsectDamagedCount ?? '—'}</div>
              </div>
            </div>
          ) : (
            <p className="text-slate-700">
              {isKn ? counts.unavailabilityReason?.kn : counts.unavailabilityReason?.en}
            </p>
          )}
          <p className="text-[11px] text-slate-500 italic">
            {isKn ? counts.sampleScopeNote?.kn : counts.sampleScopeNote?.en}
          </p>
        </div>

        {/* SEED PACKET & LABEL ANALYSIS */}
        {packet.packetDetected && (
          <div className="p-5 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-3 text-xs">
            <div className="flex items-center gap-2 font-extrabold text-indigo-950 text-sm">
              <TagIcon className="w-5 h-5 text-indigo-700" />
              <span>{isKn ? 'ಬೀಜದ ಪ್ಯಾಕೆಟ್ ಮತ್ತು ಲೇಬಲ್ ವಿಶ್ಲೇಷಣೆ (ಲೇಬಲ್-ಘೋಷಿತ ವಿವರಗಳು)' : 'Seed Packet & Certification Label Extraction (Label-Declared Only)'}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                ['Crop Name', packet.cropName],
                ['Brand', packet.brand],
                ['Variety / Hybrid', packet.varietyOrHybrid],
                ['Lot Number', packet.lotNumber],
                ['Packing Date', packet.packingDate],
                ['Test Date', packet.testDate],
                ['Validity Date', packet.validityDate],
                ['Declared Germination', packet.declaredGermination],
                ['Declared Physical Purity', packet.declaredPhysicalPurity],
                ['Treatment Warning', packet.seedTreatmentWarnings],
                ['Certification Label', packet.certificationLabel]
              ].map(([k, v]) => (
                <div key={k} className="p-2.5 rounded-xl bg-white border border-indigo-100">
                  <div className="text-[10px] text-indigo-600 font-bold">{k}</div>
                  <div className="font-semibold text-gray-900 mt-0.5">{v || (isKn ? 'ಕಾಣುತ್ತಿಲ್ಲ' : 'Not visible')}</div>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-indigo-900 font-medium">
              {isKn ? packet.consistencyNote?.kn : packet.consistencyNote?.en}
            </p>
          </div>
        )}

        {/* SCIENTIFIC LIMITATIONS (11 PARAMETERS -> REQUIRES TESTING) */}
        <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
          <div className="flex items-center gap-2 font-extrabold text-gray-900 text-sm">
            <ExclamationTriangleIcon className="w-5 h-5 text-amber-600" />
            <span>{isKn ? 'ವೈಜ್ಞಾನಿಕ ಮಿತಿಗಳು (ಫೋಟೋದಿಂದ ಅಳೆಯಲಾಗದ ಅಂಶಗಳು)' : 'Scientific Limitations — Cannot Be Measured From a Photograph'}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
            {(seed.scientificLimitations || []).map((lim) => (
              <div key={lim.key} className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white border border-gray-200">
                <span className="text-gray-700 font-medium">{isKn ? lim.kn : lim.en}</span>
                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-bold shrink-0">
                  {isKn ? lim.statusKn : lim.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* FARMER-ENTERED GERMINATION CALCULATOR */}
        <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-3">
          <div className="flex items-center gap-2 font-extrabold text-emerald-950 text-sm">
            <CalculatorIcon className="w-5 h-5 text-emerald-700" />
            <span>{isKn ? 'ರೈತರು ದಾಖಲಿಸುವ ಮೊಳಕೆ ಶೇಕಡಾವಾರು ಕ್ಯಾಲ್ಕುಲೇಟರ್' : 'Farmer-Entered Home Germination Calculator'}</span>
          </div>
          <p className="text-xs text-emerald-900">
            {isKn
              ? 'ನಿಮ್ಮ ಮನೆಮಟ್ಟದ ಮೊಳಕೆ ಪರೀಕ್ಷೆಯ ಸಂಖ್ಯೆಗಳನ್ನು ನಮೂದಿಸಿ. ಇದು ಬಳಕೆದಾರರು ನಮೂದಿಸಿದ ಫಲಿತಾಂಶವಾಗಿದೆ — ಫೋಟೋದಿಂದ ಅಂದಾಜಿಸಿದ ಮೌಲ್ಯವಲ್ಲ ಅಥವಾ ಅಧಿಕೃತ ಪ್ರಮಾಣೀಕರಣವಲ್ಲ.'
              : 'Enter counts from your own rag-doll / paper-towel germination test. This is a user-entered test calculation, NOT predicted from the photograph and NOT official seed certification.'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
            <div>
              <label className="block text-[11px] font-bold text-emerald-900 mb-1">
                {isKn ? 'ಪರೀಕ್ಷಿಸಿದ ಒಟ್ಟು ಬೀಜಗಳು' : 'Total Seeds Tested'}
              </label>
              <input
                type="number"
                min="1"
                value={seedsTested}
                onChange={(e) => setSeedsTested(e.target.value)}
                placeholder="e.g. 100"
                className="w-full px-3 py-2 rounded-xl border border-emerald-300 bg-white text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-emerald-900 mb-1">
                {isKn ? 'ಬಂದ ಸಾಮಾನ್ಯ ಸಸಿಗಳು' : 'Normal Seedlings Obtained'}
              </label>
              <input
                type="number"
                min="0"
                value={normalSeedlings}
                onChange={(e) => setNormalSeedlings(e.target.value)}
                placeholder="e.g. 84"
                className="w-full px-3 py-2 rounded-xl border border-emerald-300 bg-white text-sm font-semibold"
              />
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-emerald-300 text-center">
              <div className="text-[10px] font-bold text-emerald-700 uppercase">
                {isKn ? 'ಬಳಕೆದಾರ ನಮೂದಿಸಿದ ಮೊಳಕೆ %' : 'User-Entered Germination %'}
              </div>
              <div className="text-xl font-black text-emerald-900">
                {germinationPct !== null ? `${germinationPct}%` : '—'}
              </div>
            </div>
          </div>
        </div>

        {/* SEED QUALITY TESTING GUIDANCE */}
        <div className="space-y-2.5">
          <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
            <BeakerIcon className="w-5 h-5 text-emerald-700" />
            <span>{isKn ? 'ಬೀಜ ಗುಣಮಟ್ಟ ಪರೀಕ್ಷಾ ಮಾರ್ಗದರ್ಶಿ' : 'Seed Quality Testing & Sampling Guidance'}</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
            {(seed.testingGuidance || []).map((g) => (
              <div key={g.key} className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 space-y-1">
                <div className="font-bold text-gray-900">{isKn ? g.kn.title : g.en.title}</div>
                <p className="text-gray-600 leading-relaxed">{isKn ? g.kn.detail : g.en.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* DOCUMENTED SEED SOWING & CROP GUIDANCE (FROM AGROGUIDE CROP DB) */}
        {sowing && (
          <div className="p-5 rounded-2xl bg-teal-50/70 border border-teal-200 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-extrabold text-teal-950 text-sm">
                <BookOpenIcon className="w-5 h-5 text-teal-700" />
                <span>{isKn ? 'ಬಿತ್ತನೆ ಮತ್ತು ಬೆಳೆ ಮಾರ್ಗದರ್ಶಿ (ಅಗ್ರೋಗೈಡ್ ದತ್ತಸಂಚಯ)' : 'Documented Sowing & Storage Guidance (AgroGuide Crop Database)'}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  to={sowing.links?.cropDetail || '/crops'}
                  className="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold"
                >
                  {isKn ? 'ಬೆಳೆ ಮಾಹಿತಿ ನೋಡಿ' : 'View Crop Information'}
                </Link>
                <Link
                  to={sowing.links?.cropDiseases || '/crop-diseases'}
                  className="px-3 py-1.5 rounded-lg bg-white border border-teal-300 text-teal-900 hover:bg-teal-100 text-xs font-bold"
                >
                  {isKn ? 'ಬೆಳೆ ರೋಗಗಳು ನೋಡಿ' : 'View Crop Diseases'}
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {[
                [isKn ? 'ಹಂಗಾಮು' : 'Growing Season', sowing.season],
                [isKn ? 'ಹವಾಮಾನ' : 'Climate', sowing.climate],
                [isKn ? 'ಮಣ್ಣು' : 'Suitable Soil', sowing.soil],
                [isKn ? 'ಬಿತ್ತನೆ ವಿಧಾನ ಮತ್ತು ಅಂತರ' : 'Sowing Method & Spacing', sowing.sowingMethod],
                [isKn ? 'ಬೀಜ ದರ' : 'Seed Rate', sowing.seedRate],
                [isKn ? 'ನೀರಾವರಿ ಮಾರ್ಗದರ್ಶಿ' : 'Irrigation Guidance', sowing.irrigation],
                [isKn ? 'ಬೀಜ ಸಂಗ್ರಹಣೆ' : 'Storage Guidance', sowing.storage]
              ]
                .filter(([, v]) => Boolean(v))
                .map(([label, val]) => (
                  <div key={label} className="p-3 rounded-xl bg-white border border-teal-100">
                    <div className="text-[11px] font-bold text-teal-700">{label}</div>
                    <div className="text-gray-800 font-medium mt-0.5">{isKn ? val.kn || val.en : val.en}</div>
                  </div>
                ))}
            </div>

            {Array.isArray(sowing.commonSeedAndSeedlingProblems) && sowing.commonSeedAndSeedlingProblems.length > 0 && (
              <div className="space-y-1.5 text-xs">
                <div className="font-bold text-teal-950">
                  {isKn ? 'ಸಾಮಾನ್ಯ ಬೀಜ ಮತ್ತು ಸಸಿ ಹಂತದ ಸಮಸ್ಯೆಗಳು' : 'Common Seed & Seedling Stage Problems'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {sowing.commonSeedAndSeedlingProblems.map((prob) => (
                    <Link
                      key={prob.id}
                      to={`/crop-diseases?crop=${sowing.cropId}&q=${encodeURIComponent(prob.name?.en || '')}`}
                      className="px-2.5 py-1 rounded-lg bg-white border border-teal-200 text-teal-900 hover:bg-teal-100 font-semibold"
                    >
                      {isKn ? prob.name?.kn : prob.name?.en}
                    </Link>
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
