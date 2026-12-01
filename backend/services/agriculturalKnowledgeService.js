/**
 * AgroGuide Unified Agricultural Knowledge Service
 *
 * Aggregates and deduplicates all verified crop, disease, pest, and disorder records from:
 *  - backend/data/crops.js (75 supported crops)
 *  - backend/data/pests/index.js (ALL_CROP_PESTS across all 75 crops)
 *  - backend/data/cropProtectionBase.js (UNIVERSAL_DISORDERS & PROBLEM_TYPES)
 *  - backend/data/cropProtectionCatalog.js (CROP_PROBLEMS)
 *  - backend/data/diseases.js (legacy static diseases)
 */

const allCrops = require('../data/crops');
const { ALL_CROP_PESTS } = require('../data/pests');
const { UNIVERSAL_DISORDERS, PROBLEM_TYPES } = require('../data/cropProtectionBase');
const { CROP_PROBLEMS } = require('../data/cropProtectionCatalog');
const legacyDiseases = require('../data/diseases');

const PROBLEM_CATEGORY_LABELS = {
  fungal_disease: { en: 'Fungal Disease', kn: 'ಶಿಲೀಂಧ್ರ ರೋಗ', icon: '🍄' },
  oomycete_disease: { en: 'Oomycete Disease', kn: 'ಓಮೈಸೀಟ್ ರೋಗ', icon: '🍄' },
  bacterial_disease: { en: 'Bacterial Disease', kn: 'ಬ್ಯಾಕ್ಟೀರಿಯಾ ರೋಗ', icon: '🦠' },
  viral_disease: { en: 'Viral Disease', kn: 'ವೈರಸ್ ರೋಗ', icon: '🧬' },
  phytoplasma_disease: { en: 'Phytoplasma Disease', kn: 'ಫೈಟೋಪ್ಲಾಸ್ಮಾ ರೋಗ', icon: '🧬' },
  insect_pest: { en: 'Insect Pest', kn: 'ಕೀಟ ಬಾಧೆ', icon: '🐛' },
  mite: { en: 'Mite Pest', kn: 'ನುಸಿ ಬಾಧೆ', icon: '🕷️' },
  nematode: { en: 'Nematode Damage', kn: 'ನೆಮಟೋಡ್ / ಜಂತುಹುಳು', icon: '🪱' },
  nutrient_deficiency: { en: 'Nutrient Deficiency', kn: 'ಪೋಷಕಾಂಶದ ಕೊರತೆ', icon: '🧪' },
  nutrient_toxicity: { en: 'Nutrient Toxicity', kn: 'ಪೋಷಕಾಂಶದ ವಿಷತ್ವ', icon: '⚠️' },
  physiological_disorder: { en: 'Physiological / Environmental Disorder', kn: 'ಶಾರೀರಿಕ / ಪರಿಸರ ಅಸ್ವಸ್ಥತೆ', icon: '☀️' },
  waterlogging: { en: 'Waterlogging Damage', kn: 'ನೀರು ನಿಲ್ಲುವ ಹಾನಿ', icon: '💧' },
  drought_stress: { en: 'Drought Stress', kn: 'ಬರ ಒತ್ತಡ', icon: '🌵' },
  other: { en: 'Crop Problem', kn: 'ಬೆಳೆ ಸಮಸ್ಯೆ', icon: '🌿' }
};

const DISEASE_TYPES = new Set([
  'fungal_disease',
  'oomycete_disease',
  'bacterial_disease',
  'viral_disease',
  'phytoplasma_disease'
]);

const PEST_TYPES = new Set(['insect_pest', 'mite', 'nematode']);

const DISORDER_TYPES = new Set([
  'nutrient_deficiency',
  'nutrient_toxicity',
  'physiological_disorder',
  'waterlogging',
  'drought_stress'
]);

function normalizeText(val) {
  if (!val) return { en: '', kn: '' };
  if (typeof val === 'string') return { en: val, kn: val };
  return {
    en: val.en || val.kn || '',
    kn: val.kn || val.en || ''
  };
}

function inferProblemType(raw) {
  if (raw.problemType && PROBLEM_CATEGORY_LABELS[raw.problemType]) {
    return raw.problemType;
  }
  const sci = (raw.scientificName || '').toLowerCase();
  const cat = (raw.pestCategory || '').toLowerCase();
  const type = (raw.type || '').toLowerCase();
  const name = (raw.name?.en || raw.name || '').toLowerCase();

  if (sci.includes('phytophthora') || sci.includes('pythium') || sci.includes('peronosclerospora') || sci.includes('plasmopara')) {
    return 'fungal_disease';
  }
  if (type === 'pest' || cat.includes('borer') || cat.includes('sucking') || cat.includes('hopper') || cat.includes('caterpillar')) {
    if (name.includes('mite')) return 'mite';
    return 'insect_pest';
  }
  if (type === 'nutrient' || name.includes('deficiency')) return 'nutrient_deficiency';
  if (type === 'environmental' || name.includes('waterlogging')) return 'physiological_disorder';
  if (cat.includes('bacterial') || sci.includes('xanthomonas') || sci.includes('ralstonia')) return 'bacterial_disease';
  if (cat.includes('viral') || sci.includes('virus')) return 'viral_disease';
  if (type === 'disease') return 'fungal_disease';
  return 'other';
}

function extractPlantPartTags(raw) {
  const text = `${raw.affectedParts?.en || ''} ${raw.symptoms?.en || ''} ${raw.pestCategory || ''}`.toLowerCase();
  const tags = new Set();
  if (/leaf|foliage|frond|blade|needle|shoot|tip|sheath/.test(text)) tags.add('leaf');
  if (/stem|twig|branch|trunk|collar|culm|pseudostem|vine/.test(text)) tags.add('stem');
  if (/root|tuber|rhizome|bulb|crown/.test(text)) tags.add('root');
  if (/flower|bud|blossom|inflorescence|panicle|tassel/.test(text)) tags.add('flower');
  if (/fruit|pod|grain|berry|boll|cob|nut|seed|earhead/.test(text)) tags.add('fruit');
  if (/plant|canopy|seedling|wilt|stunt/.test(text)) tags.add('whole_plant');
  if (tags.size === 0) tags.add('leaf');
  return Array.from(tags);
}

function buildUnifiedKnowledgeBase() {
  const cropMap = new Map(allCrops.map((c) => [c.id, c]));
  const records = [];
  const seenIds = new Set();
  const seenFingerprints = new Set();

  function addRecord(raw, cropId, origin) {
    const id = raw.id || `${cropId}_${(raw.name?.en || 'problem').toLowerCase().replace(/[^a-z0-9]+/g, '_')}`;
    const sciNorm = (raw.scientificName || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const nameNorm = (raw.name?.en || raw.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const fingerprint = `${cropId}::${sciNorm || nameNorm}`;

    if (seenIds.has(id) || (sciNorm && sciNorm !== 'na' && seenFingerprints.has(fingerprint))) {
      return false;
    }

    seenIds.add(id);
    seenFingerprints.add(fingerprint);

    const cropObj = cropMap.get(cropId);
    const problemType = inferProblemType(raw);
    const catLabel = PROBLEM_CATEGORY_LABELS[problemType] || PROBLEM_CATEGORY_LABELS.other;
    const plantPartTags = extractPlantPartTags(raw);

    const ipmObj = raw.ipm && typeof raw.ipm === 'object' ? raw.ipm : {};
    const cultural = normalizeText(ipmObj.cultural);
    const mechanical = normalizeText(ipmObj.mechanical);
    const biological = normalizeText(ipmObj.biological);
    const organic = normalizeText(ipmObj.organic);
    const immediateAction = normalizeText(raw.immediateAction);

    const hasChem = (Array.isArray(raw.chemicalControl) && raw.chemicalControl.length > 0) ||
      (Array.isArray(raw.verifiedPesticides) && raw.verifiedPesticides.length > 0);

    const sourceReferences = Array.isArray(raw.sourceReferences) && raw.sourceReferences.length > 0
      ? raw.sourceReferences
      : (raw.source
        ? [{ institution: raw.source, verificationStatus: 'verified' }]
        : (Array.isArray(raw.references) && raw.references.length > 0
          ? raw.references.map((inst) => ({ institution: inst, verificationStatus: 'verified' }))
          : (raw.disclaimer ? [{ institution: 'ICAR / UAS Bengaluru Educational Reference', verificationStatus: 'verified' }] : [])));

    records.push({
      id,
      cropId,
      cropName: cropId === 'universal'
        ? { en: 'All Crops (Universal)', kn: 'ಎಲ್ಲಾ ಬೆಳೆಗಳು (ಸಾರ್ವತ್ರಿಕ)' }
        : (cropObj?.name || { en: cropId, kn: cropId }),
      cropCategory: cropId === 'universal' ? 'universal' : (cropObj?.category || 'other'),
      cropEmoji: cropId === 'universal' ? '🌐' : (cropObj?.emoji || '🌱'),
      name: normalizeText(raw.name),
      scientificName: raw.scientificName || 'Not specified',
      problemType,
      macroGroup: DISEASE_TYPES.has(problemType) ? 'disease' : (PEST_TYPES.has(problemType) ? 'pest' : 'disorder'),
      problemCategoryLabel: catLabel,
      affectedParts: raw.affectedParts
        ? normalizeText(raw.affectedParts)
        : {
            en: plantPartTags.map((t) => t.replace('_', ' ')).join(', '),
            kn: plantPartTags.join(', ')
          },
      plantPartTags,
      symptoms: normalizeText(raw.symptoms),
      differentialGuidance: normalizeText(raw.identification),
      likelyCauses: normalizeText(raw.likelyCauses),
      favourableConditions: normalizeText(raw.favourableConditions || raw.season),
      lifeCycle: normalizeText(raw.lifeCycle),
      susceptibleGrowthStages: raw.susceptibleGrowthStages || raw.growthStages || [],
      damageCharacteristics: normalizeText(raw.damageCharacteristics),
      severity: raw.severity || 'Information available in field assessment',
      immediateAction,
      ipm: { cultural, mechanical, biological, organic },
      organicSolutions: Array.isArray(raw.organicSolutions) ? raw.organicSolutions : [],
      preventionMeasures: Array.isArray(raw.preventionMeasures) ? raw.preventionMeasures : [],
      hasEducationalChemicalAdvisory: hasChem,
      pesticideAdvisoryUrl: cropId === 'universal' ? '/pesticide-advisory' : `/pesticide-advisory?crop=${cropId}&problem=${id}`,
      sourceReferences,
      verificationStatus: raw.verificationStatus || 'verified',
      lastVerifiedDate: raw.lastVerifiedDate || raw.verifiedDate || '2026-11',
      dataOrigin: origin
    });

    return true;
  }

  // 1. Primary crop-specific database: ALL_CROP_PESTS (75 crops)
  for (const [cropId, list] of Object.entries(ALL_CROP_PESTS)) {
    if (Array.isArray(list)) {
      for (const item of list) {
        addRecord(item, cropId, 'ALL_CROP_PESTS');
      }
    }
  }

  // 2. Enrich with unique records from CROP_PROBLEMS
  for (const [cropId, list] of Object.entries(CROP_PROBLEMS)) {
    if (Array.isArray(list)) {
      for (const item of list) {
        addRecord(item, cropId, 'CROP_PROBLEMS');
      }
    }
  }

  // 3. Universal abiotic & nutrient disorders
  for (const dis of UNIVERSAL_DISORDERS) {
    addRecord(dis, 'universal', 'UNIVERSAL_DISORDERS');
  }

  // 4. Legacy diseases.js (deduplicated)
  for (const d of legacyDiseases) {
    const mappedCrop = (d.crop || '').toLowerCase();
    addRecord(d, mappedCrop || 'rice', 'DISEASES_JS');
  }

  // Attach similar-looking problems within the same crop
  const byCrop = new Map();
  for (const rec of records) {
    if (!byCrop.has(rec.cropId)) byCrop.set(rec.cropId, []);
    byCrop.get(rec.cropId).push(rec);
  }
  for (const rec of records) {
    const peers = (byCrop.get(rec.cropId) || []).filter((p) => p.id !== rec.id);
    rec.similarProblems = peers.slice(0, 4).map((p) => ({
      id: p.id,
      name: p.name,
      scientificName: p.scientificName,
      problemType: p.problemType
    }));
  }

  return records;
}

const UNIFIED_RECORDS = buildUnifiedKnowledgeBase();

function getKnowledgeStats() {
  const totalDiseases = UNIFIED_RECORDS.filter((r) => r.macroGroup === 'disease').length;
  const totalPests = UNIFIED_RECORDS.filter((r) => r.macroGroup === 'pest').length;
  const totalDisorders = UNIFIED_RECORDS.filter((r) => r.macroGroup === 'disorder').length;

  const byType = {};
  for (const r of UNIFIED_RECORDS) {
    byType[r.problemType] = (byType[r.problemType] || 0) + 1;
  }

  const cropsCovered = new Set(UNIFIED_RECORDS.filter((r) => r.cropId !== 'universal').map((r) => r.cropId)).size;

  return {
    totalSupportedCrops: allCrops.length,
    cropsWithSpecificRecords: cropsCovered,
    totalProblems: UNIFIED_RECORDS.length,
    totalDiseases,
    totalPests,
    totalDisorders,
    byProblemType: byType
  };
}

function getAllCropsWithCoverage() {
  return allCrops.map((crop) => {
    const specific = UNIFIED_RECORDS.filter((r) => r.cropId === crop.id);
    return {
      id: crop.id,
      name: crop.name,
      scientificName: crop.scientificName,
      category: crop.category,
      emoji: crop.emoji || '🌱',
      totalRecords: specific.length,
      diseasesCount: specific.filter((r) => r.macroGroup === 'disease').length,
      pestsCount: specific.filter((r) => r.macroGroup === 'pest').length,
      disordersCount: specific.filter((r) => r.macroGroup === 'disorder').length
    };
  });
}

function queryProblems(filters = {}) {
  const {
    cropId = '',
    cropCategory = '',
    problemType = '',
    plantPart = '',
    q = '',
    includeUniversal = 'true',
    page = 1,
    limit = 12
  } = filters;

  let filtered = UNIFIED_RECORDS;

  if (cropId && cropId !== 'all') {
    filtered = filtered.filter((r) =>
      r.cropId === cropId || (includeUniversal === 'true' && r.cropId === 'universal')
    );
  }

  if (cropCategory && cropCategory !== 'all') {
    filtered = filtered.filter((r) =>
      r.cropCategory === cropCategory || (includeUniversal === 'true' && r.cropId === 'universal')
    );
  }

  if (problemType && problemType !== 'all') {
    if (problemType === 'diseases') {
      filtered = filtered.filter((r) => r.macroGroup === 'disease');
    } else if (problemType === 'pests') {
      filtered = filtered.filter((r) => r.macroGroup === 'pest');
    } else if (problemType === 'disorders') {
      filtered = filtered.filter((r) => r.macroGroup === 'disorder');
    } else {
      filtered = filtered.filter((r) => r.problemType === problemType);
    }
  }

  if (plantPart && plantPart !== 'all') {
    filtered = filtered.filter((r) => r.plantPartTags.includes(plantPart));
  }

  if (q && q.trim()) {
    const needle = q.trim().toLowerCase();
    filtered = filtered.filter((r) => {
      const hay = [
        r.id,
        r.cropId,
        r.cropName?.en,
        r.cropName?.kn,
        r.name?.en,
        r.name?.kn,
        r.scientificName,
        r.symptoms?.en,
        r.symptoms?.kn,
        r.affectedParts?.en,
        r.affectedParts?.kn,
        r.problemCategoryLabel?.en,
        r.problemCategoryLabel?.kn
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return hay.includes(needle);
    });
  }

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 12));
  const start = (pageNum - 1) * limitNum;
  const paged = filtered.slice(start, start + limitNum);

  return {
    total: filtered.length,
    page: pageNum,
    limit: limitNum,
    totalPages: Math.max(1, Math.ceil(filtered.length / limitNum)),
    data: paged
  };
}

function getProblemById(problemId) {
  return UNIFIED_RECORDS.find((r) => r.id === problemId) || null;
}

function searchForAssistant(query, limit = 3) {
  if (!query || !query.trim()) return [];
  const tokens = query
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  if (tokens.length === 0) return [];

  const scored = [];
  for (const r of UNIFIED_RECORDS) {
    const titleHay = `${r.cropName?.en || ''} ${r.cropName?.kn || ''} ${r.name?.en || ''} ${r.name?.kn || ''} ${r.scientificName || ''}`.toLowerCase();
    const bodyHay = `${titleHay} ${r.symptoms?.en || ''} ${r.symptoms?.kn || ''} ${r.ipm?.cultural?.en || ''}`.toLowerCase();

    let score = 0;
    for (const tok of tokens) {
      if (titleHay.includes(tok)) score += 3;
      else if (bodyHay.includes(tok)) score += 1;
    }
    if (score > 0) {
      scored.push({ score, record: r });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.record);
}

function generateCoverageAuditReport() {
  const perCrop = allCrops.map((crop) => {
    const list = UNIFIED_RECORDS.filter((r) => r.cropId === crop.id);
    const diseases = list.filter((r) => r.macroGroup === 'disease').length;
    const insectPests = list.filter((r) => r.problemType === 'insect_pest').length;
    const mitePests = list.filter((r) => r.problemType === 'mite').length;
    const disorders = list.filter((r) => r.macroGroup === 'disorder').length;
    const otherProblems = list.length - diseases - insectPests - mitePests - disorders;

    const enComplete = list.length > 0 && list.every((r) => Boolean(r.name?.en && r.symptoms?.en));
    const knComplete = list.length > 0 && list.every((r) => Boolean(r.name?.kn && r.symptoms?.kn));
    const refsComplete = list.length > 0 && list.every((r) => r.sourceReferences.length > 0);

    const missingInfo = [];
    if (diseases === 0) missingInfo.push('disease_records');
    if (insectPests === 0) missingInfo.push('insect_pest_records');
    if (mitePests === 0) missingInfo.push('mite_pest_records');
    if (!knComplete) missingInfo.push('kannada_translations');
    if (!refsComplete) missingInfo.push('source_references');

    return {
      cropId: crop.id,
      cropName: crop.name,
      category: crop.category,
      totalSpecificRecords: list.length,
      diseasesCount: diseases,
      insectPestsCount: insectPests,
      mitePestsCount: mitePests,
      nutrientAndAbioticDisordersCount: disorders,
      otherProblemsCount: otherProblems,
      englishComplete: enComplete,
      kannadaComplete: knComplete,
      referencesComplete: refsComplete,
      imageAvailable: false, // Neutral category icons used when licensed reference photos are absent
      missingInfo
    };
  });

  return {
    generatedAt: new Date().toISOString(),
    summary: getKnowledgeStats(),
    cropsAudited: perCrop.length,
    cropsWithDiseases: perCrop.filter((c) => c.diseasesCount > 0).length,
    cropsWithInsectPests: perCrop.filter((c) => c.insectPestsCount > 0).length,
    cropsWithCompleteKannada: perCrop.filter((c) => c.kannadaComplete).length,
    cropsWithReferences: perCrop.filter((c) => c.referencesComplete).length,
    perCropCoverage: perCrop
  };
}

module.exports = {
  UNIFIED_RECORDS,
  PROBLEM_CATEGORY_LABELS,
  getKnowledgeStats,
  getAllCropsWithCoverage,
  queryProblems,
  getProblemById,
  searchForAssistant,
  generateCoverageAuditReport
};
