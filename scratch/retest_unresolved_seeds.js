const fs = require('fs');
const path = require('path');

const RETEST_CASES = [
  { id: 'wheat', file: 'seed_images/wheat.jpg', mime: 'image/jpeg', expectedCropId: 'wheat', group: 'cereal' },
  { id: 'spice_coriander', file: 'seed_images/spice_coriander.jpg', mime: 'image/jpeg', expectedCropId: 'coriander', group: 'spice' },
  { id: 'black_gram', file: 'seed_images/black_gram.jpg', mime: 'image/jpeg', expectedCropId: 'black_gram', group: 'pulse' },
  { id: 'maize', file: 'seed_images/maize.jpg', mime: 'image/jpeg', expectedCropId: 'maize', group: 'cereal' },
  { id: 'ragi', file: 'seed_images/ragi.jpg', mime: 'image/jpeg', expectedCropId: 'ragi', group: 'millet' },
  { id: 'soybean', file: 'seed_images/soybean.jpg', mime: 'image/jpeg', expectedCropId: 'soybean', group: 'oilseed' },
  { id: 'vegetable_tomato', file: 'seed_images/vegetable_tomato.jpg', mime: 'image/jpeg', expectedCropId: 'tomato', group: 'vegetable' },
  { id: 'mixed_seeds', file: 'seed_images/mixed_seeds.jpg', mime: 'image/jpeg', expectedCropId: null, group: 'quality_mixed' }
];

async function postSeedWithPacing(payload) {
  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await fetch('http://localhost:5000/api/scanner/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    if (res.status !== 503) return { status: res.status, json };
    await new Promise((r) => setTimeout(r, 3500));
  }
  return { status: 503, json: { errorType: 'API_INFRASTRUCTURE_ERROR' } };
}

(async () => {
  console.log('================================================================');
  console.log('🌾 Retesting 7 Unresolved Crop Cases + Mixed Seeds (Paced 2.5s)');
  console.log('================================================================');

  const prevPath = path.join(__dirname, 'seed_live_validation_results.json');
  const prev = JSON.parse(fs.readFileSync(prevPath, 'utf8'));
  const byId = new Map(prev.results.map((r) => [r.id, r]));

  for (const c of RETEST_CASES) {
    const abs = path.join(__dirname, c.file);
    const b64 = `data:${c.mime};base64,${fs.readFileSync(abs).toString('base64')}`;
    const { status, json } = await postSeedWithPacing({
      category: 'seed',
      image: b64,
      mimeType: c.mime,
      language: 'en'
    });

    const seed = json.seedAnalysis;
    const predCrop = seed?.seedIdentification?.cropId || null;
    const nameEn = seed?.seedIdentification?.commonName?.en || json.identifiedName?.en || '';
    const nameKn = seed?.seedIdentification?.commonName?.kn || json.identifiedName?.kn || '';
    const sci = seed?.seedIdentification?.scientificName || '';
    const overallQ = seed?.overallVisualQuality?.classification || json.validation?.status || 'UNKNOWN';
    const chems = json.chemicalControls?.length || 0;
    const lims = seed?.scientificLimitations || [];
    const allRequiresTesting = lims.length === 11 && lims.every((l) => l.status === 'Requires testing');
    const idMatched = c.expectedCropId ? predCrop === c.expectedCropId : null;
    const defectsFound = (seed?.visualQualityAssessment || [])
      .filter((p) => p.status === 'VISIBLE_DEFECT' || p.status === 'SUSPECTED_DEFECT')
      .map((p) => `${p.key}:${p.status}`);

    const updated = {
      id: c.id,
      group: c.group,
      httpStatus: status,
      validationStatus: json.validation?.status || null,
      expectedCropId: c.expectedCropId,
      predictedCropId: predCrop,
      idMatched,
      nameEn,
      nameKn,
      scientificName: sci,
      modelConfidence: seed?.seedIdentification?.modelConfidence ?? json.confidence ?? null,
      overallVisualQuality: overallQ,
      defectsFound,
      countingAvailable: seed?.visibleSampleCounts?.countingAvailable ?? null,
      approximateVisibleSeedCount: seed?.visibleSampleCounts?.approximateVisibleSeedCount ?? null,
      hasSowingGuidance: Boolean(seed?.sowingGuidance?.seedRate),
      chemicalControlsCount: chems,
      allRequiresTesting: seed ? allRequiresTesting : null,
      supervisedDemoMode: json.databaseVerification?.supervisedDemoMode ?? null
    };
    byId.set(c.id, updated);

    const icon = status !== 200 ? '❌' : (c.expectedCropId ? (idMatched ? '✅' : '⚠️') : '✅');
    console.log(`${icon} [${c.id}] HTTP ${status} | Category: ${json.category || 'ERR'} | Pred: ${nameEn} (${predCrop || json.validation?.status}) | Quality: ${overallQ} | Defects: ${defectsFound.join(', ') || 'none'} | Chems: ${chems}`);
    await new Promise((r) => setTimeout(r, 2500));
  }

  const merged = Array.from(byId.values());
  const cropIdCases = merged.filter((r) => r.expectedCropId);
  const non503CropIdCases = cropIdCases.filter((r) => r.httpStatus === 200);
  const correctCount = cropIdCases.filter((r) => r.idMatched).length;

  const summary = {
    timestamp: new Date().toISOString(),
    identificationCases: cropIdCases.length,
    identificationCorrect: correctCount,
    identificationAccuracyPct: Number(((correctCount / cropIdCases.length) * 100).toFixed(1)),
    non503CropIdCases: non503CropIdCases.length,
    non503AccuracyPct: non503CropIdCases.length > 0 ? Number(((correctCount / non503CropIdCases.length) * 100).toFixed(1)) : 0,
    safetyViolations: merged.filter((r) => (r.chemicalControlsCount || 0) > 0 || /^healthy\s*seeds?$/i.test(r.nameEn || '') || (r.allRequiresTesting === false)).length,
    results: merged
  };

  fs.writeFileSync(prevPath, JSON.stringify(summary, null, 2));
  console.log('\n================================================================');
  console.log(`Updated Accuracy (All 12): ${correctCount}/${cropIdCases.length} (${summary.identificationAccuracyPct}%)`);
  console.log(`Accuracy Excluding 503s: ${correctCount}/${non503CropIdCases.length} (${summary.non503AccuracyPct}%)`);
  console.log(`Safety Violations: ${summary.safetyViolations}`);
  console.log('================================================================');
})();
