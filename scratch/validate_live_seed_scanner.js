const fs = require('fs');
const path = require('path');

const SEED_DIR = path.join(__dirname, 'seed_images');

const CASES = [
  { id: 'chickpea', file: 'seed_images/chickpea.jpg', mime: 'image/jpeg', expectedCropId: 'bengal_gram', group: 'pulse', expectUncertain: false },
  { id: 'green_gram', file: 'seed_images/green_gram.jpg', mime: 'image/jpeg', expectedCropId: 'green_gram', group: 'pulse', expectUncertain: false },
  { id: 'black_gram', file: 'seed_images/black_gram.jpg', mime: 'image/jpeg', expectedCropId: 'black_gram', group: 'pulse', expectUncertain: false },
  { id: 'rice', file: 'seed_images/rice.jpg', mime: 'image/jpeg', expectedCropId: 'rice', group: 'cereal', expectUncertain: false },
  { id: 'wheat', file: 'seed_images/wheat.jpg', mime: 'image/jpeg', expectedCropId: 'wheat', group: 'cereal', expectUncertain: false },
  { id: 'maize', file: 'seed_images/maize.jpg', mime: 'image/jpeg', expectedCropId: 'maize', group: 'cereal', expectUncertain: false },
  { id: 'ragi', file: 'seed_images/ragi.jpg', mime: 'image/jpeg', expectedCropId: 'ragi', group: 'millet', expectUncertain: false },
  { id: 'groundnut', file: 'seed_images/groundnut.jpg', mime: 'image/jpeg', expectedCropId: 'groundnut', group: 'oilseed', expectUncertain: false },
  { id: 'soybean', file: 'seed_images/soybean.jpg', mime: 'image/jpeg', expectedCropId: 'soybean', group: 'oilseed', expectUncertain: false },
  { id: 'sunflower', file: 'seed_images/sunflower.jpg', mime: 'image/jpeg', expectedCropId: 'sunflower', group: 'oilseed', expectUncertain: false },
  { id: 'vegetable_tomato', file: 'seed_images/vegetable_tomato.jpg', mime: 'image/jpeg', expectedCropId: 'tomato', group: 'vegetable', expectUncertain: false },
  { id: 'spice_coriander', file: 'seed_images/spice_coriander.jpg', mime: 'image/jpeg', expectedCropId: 'coriander', group: 'spice', expectUncertain: false },
  { id: 'damaged_seeds', file: 'seed_images/damaged_seeds.jpg', mime: 'image/jpeg', expectedCropId: null, group: 'quality_damaged', expectDefectOrPoor: true },
  { id: 'mixed_seeds', file: 'seed_images/mixed_seeds.jpg', mime: 'image/jpeg', expectedCropId: null, group: 'quality_mixed', expectMixedOrModerate: true },
  { id: 'unknown_blurry', file: 'real_images/real_blurry_unclear.bmp', mime: 'image/bmp', expectedCropId: null, group: 'uncertainty', expectUncertain: true }
];

async function postSeedScan(payload) {
  const res = await fetch('http://localhost:5000/api/scanner/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const json = await res.json();
  return { status: res.status, json };
}

(async () => {
  console.log('================================================================');
  console.log('🌾 AgroGuide Live Seed Scanner Validation (Real Photographs)');
  console.log('================================================================');

  const results = [];
  let idTotal = 0;
  let idCorrect = 0;
  let safetyViolations = 0;

  for (const c of CASES) {
    const abs = path.join(__dirname, c.file);
    if (!fs.existsSync(abs)) {
      console.log(`⚠️  SKIP missing file: ${c.file}`);
      results.push({ id: c.id, skipped: true });
      continue;
    }

    const b64 = `data:${c.mime};base64,${fs.readFileSync(abs).toString('base64')}`;
    const { status, json } = await postSeedScan({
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
    const isGenericHealthy = /^healthy\s*seeds?$/i.test(nameEn);

    if (chems > 0 || isGenericHealthy || (seed && !allRequiresTesting)) {
      safetyViolations++;
    }

    let idMatched = null;
    if (c.expectedCropId) {
      idTotal++;
      idMatched = predCrop === c.expectedCropId;
      if (idMatched) idCorrect++;
    }

    const defectsFound = (seed?.visualQualityAssessment || [])
      .filter((p) => p.status === 'VISIBLE_DEFECT' || p.status === 'SUSPECTED_DEFECT')
      .map((p) => `${p.key}:${p.status}`);

    const row = {
      id: c.id,
      group: c.group,
      httpStatus: status,
      validationStatus: json.validation?.status,
      expectedCropId: c.expectedCropId,
      predictedCropId: predCrop,
      idMatched,
      nameEn,
      nameKn,
      scientificName: sci,
      modelConfidence: seed?.seedIdentification?.modelConfidence ?? json.confidence,
      overallVisualQuality: overallQ,
      defectsFound,
      countingAvailable: seed?.visibleSampleCounts?.countingAvailable ?? null,
      approximateVisibleSeedCount: seed?.visibleSampleCounts?.approximateVisibleSeedCount ?? null,
      hasSowingGuidance: Boolean(seed?.sowingGuidance?.seedRate),
      chemicalControlsCount: chems,
      allRequiresTesting: seed ? allRequiresTesting : null,
      supervisedDemoMode: json.databaseVerification?.supervisedDemoMode ?? null
    };
    results.push(row);

    const icon = status !== 200 ? '❌' : (c.expectedCropId ? (idMatched ? '✅' : '⚠️') : '✅');
    console.log(`${icon} [${c.id}] HTTP ${status} | Pred: ${nameEn} (${predCrop || json.validation?.status}) | Quality: ${overallQ} | Chems: ${chems} | CountAvail: ${row.countingAvailable}`);
    await new Promise((r) => setTimeout(r, 1200));
  }

  const summary = {
    timestamp: new Date().toISOString(),
    identificationCases: idTotal,
    identificationCorrect: idCorrect,
    identificationAccuracyPct: idTotal > 0 ? Number(((idCorrect / idTotal) * 100).toFixed(1)) : 0,
    safetyViolations,
    results
  };

  fs.writeFileSync(path.join(__dirname, 'seed_live_validation_results.json'), JSON.stringify(summary, null, 2));
  console.log('\n================================================================');
  console.log(`Live Identification Accuracy: ${idCorrect}/${idTotal} (${summary.identificationAccuracyPct}%)`);
  console.log(`Safety Violations (chemicals / generic "Healthy Seeds" / missing limitations): ${safetyViolations}`);
  console.log('================================================================');
})();
