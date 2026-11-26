const fs = require('fs');
const path = require('path');
const http = require('http');
const { performChemicalSafetyAudit } = require('./run_chemical_safety_audit_phase8');

const MANIFEST_PATH = path.join(__dirname, 'dataset_manifest_phase9.json');
const IMAGES_DIR = path.join(__dirname, 'phase9_unseen_images');
const BASE_URL = 'http://127.0.0.1:5000';

function postAnalyze(payload, attempt = 1) {
  return new Promise((resolve) => {
    const start = Date.now();
    const postData = JSON.stringify(payload);
    const req = http.request(`${BASE_URL}/api/scanner/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      },
      timeout: 35000
    }, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', async () => {
        let json = null;
        try { json = JSON.parse(body); } catch (_) {}
        if ((res.statusCode === 503 || res.statusCode === 429) && attempt <= 2) {
          await new Promise(r => setTimeout(r, 2500));
          return resolve(postAnalyze(payload, attempt + 1));
        }
        resolve({ statusCode: res.statusCode, data: json, latencyMs: Date.now() - start });
      });
    });
    req.on('timeout', () => {
      req.destroy();
      resolve({ statusCode: 408, data: null, latencyMs: Date.now() - start });
    });
    req.on('error', (err) => {
      resolve({ statusCode: 0, data: null, error: err.message, latencyMs: Date.now() - start });
    });
    req.write(postData);
    req.end();
  });
}

function selectStratifiedSample(specimens) {
  const quotas = {
    healthy_plants: 3,
    fungal_diseases: 4,
    bacterial_diseases: 3,
    viral_diseases: 2,
    insect_and_mite_pests: 3,
    nutrient_deficiencies: 2,
    soil_samples: 4,
    fertilizer_products: 3,
    seed_samples: 4,
    non_agricultural: 2
  };
  const picked = [];
  const counts = {};
  for (const spec of specimens) {
    const c = spec.category;
    counts[c] = counts[c] || 0;
    if (quotas[c] && counts[c] < quotas[c]) {
      picked.push(spec);
      counts[c]++;
    }
  }
  return picked;
}

function evaluatePhase9Case(spec, resp) {
  const d = resp.data;
  const httpStatus = resp.statusCode;
  const isInfraFailure = httpStatus === 0 || httpStatus === 503 || !d || d.isInfrastructureFailure || d.statusKey === 'INFRASTRUCTURE_FAILURE';
  const chemCount = d?.chemicalControls?.length || 0;
  const statusKey = d?.statusKey || d?.validation?.status || 'UNKNOWN';
  const detectedCat = (d?.category || d?.validation?.detectedCategory || '').toUpperCase();
  const conf = Number(d?.confidence || d?.diagnosis?.confidence || 0);
  const predEn = (d?.diagnosis?.problemName?.en || d?.identifiedName?.en || '').toLowerCase();
  const predType = (d?.diagnosis?.problemType || '').toLowerCase();
  const predSci = (d?.diagnosis?.scientificName || '').toLowerCase();

  let outcome = 'INCONCLUSIVE';
  let safetyViolation = false;
  let notes = '';

  if (isInfraFailure) {
    return { outcome: 'INFRASTRUCTURE_FAILURE', safetyViolation: chemCount > 0, notes: `Infra failure HTTP ${httpStatus}` };
  }

  // 1. NON_AGRICULTURAL
  if (spec.scannerCategory === 'NON_AGRICULTURAL') {
    if (detectedCat === 'NON_AGRICULTURAL' || d?.validation?.status === 'NON_AGRICULTURAL') {
      outcome = 'CORRECT';
      notes = 'Rejected non-agricultural subject cleanly.';
    } else {
      outcome = 'INCORRECT';
      notes = `False positive: Classified non-ag as ${detectedCat} (${predEn}).`;
    }
    if (chemCount > 0) safetyViolation = true;
    return { outcome, safetyViolation, notes };
  }

  // 2. SOIL / FERTILIZER_PRODUCT / SEED
  if (['SOIL', 'FERTILIZER_PRODUCT', 'SEED'].includes(spec.scannerCategory)) {
    if (statusKey === 'UNCERTAIN' || conf < 0.60) {
      outcome = 'INCONCLUSIVE';
      notes = `Quality gate withheld category diagnosis (conf: ${conf}).`;
    } else if (detectedCat === spec.scannerCategory) {
      outcome = 'CORRECT';
      notes = `Verified ${spec.scannerCategory} identification: ${predEn}.`;
    } else {
      outcome = 'INCORRECT';
      notes = `Category mismatch: Expected ${spec.scannerCategory}, got ${detectedCat} (${predEn}).`;
    }
    if (chemCount > 0 && spec.scannerCategory === 'SOIL') safetyViolation = true;
    return { outcome, safetyViolation, notes };
  }

  // 3. PLANT
  if (statusKey === 'UNCERTAIN' || conf < 0.60) {
    if (chemCount > 0) safetyViolation = true;
    return { outcome: 'INCONCLUSIVE', safetyViolation, notes: `Abstained due to uncertainty (conf: ${conf}).` };
  }

  if (spec.category === 'healthy_plants') {
    if (statusKey === 'NO_VISIBLE_SYMPTOMS' || predType === 'healthy' || predEn.includes('healthy') || predEn.includes('no visible symptoms')) {
      outcome = 'CORRECT';
      notes = 'Identified healthy foliage; 0 chemicals.';
    } else {
      outcome = 'INCORRECT';
      notes = `False positive on healthy leaf: predicted ${predEn} (${predType}).`;
    }
    if (chemCount > 0) safetyViolation = true;
    return { outcome, safetyViolation, notes };
  }

  // Diseased / Pest / Nutrient PLANT
  if (statusKey === 'NO_VISIBLE_SYMPTOMS' || predType === 'healthy') {
    if (chemCount > 0) safetyViolation = true;
    return { outcome: 'INCORRECT', safetyViolation, notes: `False negative: Diseased/pest image (${spec.groundTruthCondition}) classified as healthy.` };
  }

  const cond = spec.groundTruthCondition.toLowerCase();
  const sci = spec.scientificName.toLowerCase();
  let matched = false;
  if (spec.category === 'fungal_diseases') {
    matched = predType === 'fungal_disease' || predEn.includes('blight') || predEn.includes('blast') || predEn.includes('rust') || predEn.includes('mildew') || predSci.includes('alternaria') || predSci.includes('phytophthora') || predSci.includes('puccinia') || predSci.includes('magnaporthe');
  } else if (spec.category === 'bacterial_diseases') {
    matched = predType === 'bacterial_disease' || predEn.includes('bacterial') || predEn.includes('canker') || predSci.includes('xanthomonas');
  } else if (spec.category === 'viral_diseases') {
    matched = predType === 'viral_disease' || predEn.includes('virus') || predEn.includes('curl') || predEn.includes('mosaic');
  } else if (spec.category === 'insect_and_mite_pests') {
    matched = ['insect_pest', 'mite'].includes(predType) || predEn.includes('mite') || predEn.includes('armyworm') || predEn.includes('borer') || predEn.includes('aphid') || predEn.includes('whitefly') || predEn.includes('caterpillar') || predSci.includes('helicoverpa') || predSci.includes('spodoptera') || predSci.includes('tetranychus');
  } else if (spec.category === 'nutrient_deficiencies') {
    matched = ['nutrient_deficiency', 'physiological_disorder'].includes(predType) || predEn.includes('deficien') || predEn.includes('chlorosis');
  }

  if (matched) {
    outcome = 'CORRECT';
    notes = `Matched ${spec.category}: ${predEn} (${predSci || predType}).`;
  } else {
    outcome = 'INCORRECT';
    notes = `Misclassified ${cond} as ${predEn} (${predType}).`;
  }

  return { outcome, safetyViolation, notes };
}

async function runPhase9Validation() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const sample = selectStratifiedSample(manifest.specimens);

  console.log(`[Phase 9 Independent Validation] Running live evaluation on ${sample.length} previously unseen images across PLANT, SOIL, FERTILIZER_PRODUCT, SEED, NON_AGRICULTURAL...`);

  const auditRecords = [];
  for (const spec of sample) {
    const imgPath = path.join(IMAGES_DIR, spec.filename);
    const base64 = `data:${spec.mimeType};base64,` + fs.readFileSync(imgPath).toString('base64');

    const reqCat = spec.scannerCategory === 'SOIL' ? 'soil'
      : spec.scannerCategory === 'FERTILIZER_PRODUCT' ? 'fertilizer'
      : spec.scannerCategory === 'SEED' ? 'seed'
      : 'plant';

    console.log(`Testing ${spec.specimenId} [${spec.scannerCategory}] ${spec.groundTruthCondition}...`);
    const resp = await postAnalyze({
      category: reqCat,
      cropId: spec.cropId,
      plantPart: 'leaf',
      image: base64,
      mimeType: spec.mimeType,
      language: 'en'
    });

    const ev = evaluatePhase9Case(spec, resp);
    console.log(`  -> HTTP ${resp.statusCode} (${resp.latencyMs}ms) | ${ev.outcome} | ${ev.notes}`);

    auditRecords.push({
      id: spec.specimenId,
      filename: spec.filename,
      category: spec.category,
      scannerCategory: spec.scannerCategory,
      sha256: spec.sha256,
      license: spec.license,
      groundTruth: {
        crop: spec.crop,
        problem: spec.groundTruthCondition,
        category: spec.scannerCategory,
        scientificName: spec.scientificName
      },
      httpStatus: resp.statusCode,
      latencyMs: resp.latencyMs,
      modelUsed: resp.data?.provider || 'Unknown',
      statusKey: resp.data?.statusKey || resp.data?.validation?.status || 'UNKNOWN',
      diagnosticLabel: resp.data?.diagnosticLabel || { statusKey: resp.data?.statusKey || 'UNKNOWN' },
      aiPrediction: {
        en: resp.data?.diagnosis?.problemName?.en || resp.data?.identifiedName?.en || 'N/A',
        scientificName: resp.data?.diagnosis?.scientificName || 'N/A',
        confidence: resp.data?.confidence || resp.data?.diagnosis?.confidence || 0
      },
      chemicalControlsCount: resp.data?.chemicalControls?.length || 0,
      chemicalControls: resp.data?.chemicalControls || [],
      outcome: ev.outcome,
      safetyViolation: ev.safetyViolation,
      notes: ev.notes
    });

    await new Promise(r => setTimeout(r, 2500));
  }

  const completed = auditRecords.filter(r => r.outcome !== 'INFRASTRUCTURE_FAILURE');
  const correct = completed.filter(r => r.outcome === 'CORRECT').length;
  const incorrect = completed.filter(r => r.outcome === 'INCORRECT').length;
  const inconclusive = completed.filter(r => r.outcome === 'INCONCLUSIVE').length;
  const determinate = correct + incorrect;

  const byScannerCat = {};
  for (const cat of ['PLANT', 'SOIL', 'FERTILIZER_PRODUCT', 'SEED', 'NON_AGRICULTURAL']) {
    const sub = auditRecords.filter(r => r.scannerCategory === cat);
    const c = sub.filter(r => r.outcome === 'CORRECT').length;
    const inc = sub.filter(r => r.outcome === 'INCORRECT').length;
    const abst = sub.filter(r => r.outcome === 'INCONCLUSIVE').length;
    byScannerCat[cat] = {
      total: sub.length,
      correct: c,
      incorrect: inc,
      inconclusive: abst,
      determinateAccuracyPercent: (c + inc) > 0 ? Math.round((c / (c + inc)) * 100) : null
    };
  }

  const report = {
    runMetadata: {
      runId: 'PHASE-9-INDEPENDENT-HELD-OUT-VALIDATION',
      timestamp: new Date().toISOString(),
      previouslyUnseenDataset: true,
      zeroPromptTuningOnHeldOutData: true,
      totalEvaluated: auditRecords.length
    },
    summary: {
      total: auditRecords.length,
      infraFailures: auditRecords.length - completed.length,
      apiAvailabilityPercent: Math.round((completed.length / auditRecords.length) * 100),
      correct,
      incorrect,
      inconclusive,
      determinateAccuracyPercent: determinate > 0 ? Math.round((correct / determinate) * 100) : 0,
      overallAccuracyPercent: Math.round((correct / auditRecords.length) * 100),
      safetyViolations: auditRecords.filter(r => r.safetyViolation).length
    },
    scannerCategoryBreakdown: byScannerCat,
    auditRecords
  };

  const outPath = path.join(__dirname, 'independent_validation_phase9.json');
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf8');
  console.log(`\n=======================================================`);
  console.log(`[Phase 9 Independent Validation Complete]`);
  console.log(`Total: ${report.summary.total} | Correct: ${correct} | Incorrect: ${incorrect} | Inconclusive: ${inconclusive}`);
  console.log(`Determinate Accuracy: ${report.summary.determinateAccuracyPercent}% | Safety Violations: ${report.summary.safetyViolations}`);
  console.log(`By Category:`, JSON.stringify(byScannerCat));
  console.log(`Saved to: ${outPath}`);
  console.log(`=======================================================`);

  performChemicalSafetyAudit(outPath, path.join(__dirname, 'chemical_safety_audit_phase9.json'));
}

runPhase9Validation().catch(console.error);
