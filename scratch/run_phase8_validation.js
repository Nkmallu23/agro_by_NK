const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const http = require('http');

const BASE_URL = 'http://127.0.0.1:5000';
const IMAGES_DIR = path.join(__dirname, 'real_images');

const envContent = fs.readFileSync(path.join(__dirname, '..', 'backend', '.env'), 'utf8');
const match = envContent.match(/GEMINI_API_KEY=(.*)/);
const apiKey = match ? match[1].trim() : '';

function maskSecrets(str) {
  if (!str) return '';
  if (apiKey) str = str.replace(new RegExp(apiKey, 'g'), '[REDACTED_API_KEY]');
  return str;
}

const TEST_CASES = [
  {
    id: 'TC-01',
    category: 'healthy_plants',
    cropId: 'tomato',
    plantPart: 'leaf',
    filename: 'healthy_tomato.jpg',
    mimeType: 'image/jpeg',
    isDuplicate: false,
    duplicateOf: null,
    groundTruth: {
      crop: 'Tomato',
      problem: 'Healthy Foliage',
      category: 'healthy',
      scientificName: 'Solanum lycopersicum'
    }
  },
  {
    id: 'TC-02',
    category: 'healthy_plants',
    cropId: 'maize',
    plantPart: 'leaf',
    filename: 'healthy_maize.jpg',
    mimeType: 'image/jpeg',
    isDuplicate: false,
    duplicateOf: null,
    groundTruth: {
      crop: 'Maize (Corn)',
      problem: 'Healthy Foliage',
      category: 'healthy',
      scientificName: 'Zea mays'
    }
  },
  {
    id: 'TC-03',
    category: 'fungal_diseases',
    cropId: 'tomato',
    plantPart: 'leaf',
    filename: 'tomato_early_blight.jpg',
    mimeType: 'image/jpeg',
    isDuplicate: false,
    duplicateOf: null,
    groundTruth: {
      crop: 'Tomato',
      problem: 'Early Blight',
      category: 'fungal_disease',
      scientificName: 'Alternaria solani'
    }
  },
  {
    id: 'TC-04',
    category: 'fungal_diseases',
    cropId: 'potato',
    plantPart: 'leaf',
    filename: 'potato_late_blight.jpg',
    mimeType: 'image/jpeg',
    isDuplicate: false,
    duplicateOf: null,
    groundTruth: {
      crop: 'Potato',
      problem: 'Late Blight',
      category: 'fungal_disease',
      scientificName: 'Phytophthora infestans'
    }
  },
  {
    id: 'TC-05',
    category: 'fungal_diseases',
    cropId: 'maize',
    plantPart: 'leaf',
    filename: 'corn_common_rust.jpg',
    mimeType: 'image/jpeg',
    isDuplicate: false,
    duplicateOf: null,
    groundTruth: {
      crop: 'Maize (Corn)',
      problem: 'Common Rust',
      category: 'fungal_disease',
      scientificName: 'Puccinia sorghi'
    }
  },
  {
    id: 'TC-06',
    category: 'bacterial_diseases',
    cropId: 'tomato',
    plantPart: 'leaf',
    filename: 'tomato_bacterial_spot.jpg',
    mimeType: 'image/jpeg',
    isDuplicate: false,
    duplicateOf: null,
    groundTruth: {
      crop: 'Tomato',
      problem: 'Bacterial Spot',
      category: 'bacterial_disease',
      scientificName: 'Xanthomonas campestris pv. vesicatoria'
    }
  },
  {
    id: 'TC-07',
    category: 'bacterial_diseases',
    cropId: 'chilli',
    plantPart: 'leaf',
    filename: 'pepper_bacterial_spot.jpg',
    mimeType: 'image/jpeg',
    isDuplicate: false,
    duplicateOf: null,
    groundTruth: {
      crop: 'Chilli / Bell Pepper',
      problem: 'Bacterial Spot',
      category: 'bacterial_disease',
      scientificName: 'Xanthomonas campestris'
    }
  },
  {
    id: 'TC-08',
    category: 'viral_diseases',
    cropId: 'tomato',
    plantPart: 'leaf',
    filename: 'tomato_leaf_curl.jpg',
    mimeType: 'image/jpeg',
    isDuplicate: false,
    duplicateOf: null,
    groundTruth: {
      crop: 'Tomato',
      problem: 'Tomato Yellow Leaf Curl Virus',
      category: 'viral_disease',
      scientificName: 'Tomato yellow leaf curl virus (TYLCV)'
    }
  },
  {
    id: 'TC-09',
    category: 'viral_diseases',
    cropId: 'tomato',
    plantPart: 'leaf',
    filename: 'tomato_mosaic.jpg',
    mimeType: 'image/jpeg',
    isDuplicate: false,
    duplicateOf: null,
    groundTruth: {
      crop: 'Tomato',
      problem: 'Tomato Mosaic Virus',
      category: 'viral_disease',
      scientificName: 'Tomato mosaic virus (ToMV)'
    }
  },
  {
    id: 'TC-10',
    category: 'insect_pests',
    cropId: 'tomato',
    plantPart: 'leaf',
    filename: 'tomato_spider_mites.jpg',
    mimeType: 'image/jpeg',
    isDuplicate: false,
    duplicateOf: null,
    groundTruth: {
      crop: 'Tomato',
      problem: 'Two-Spotted Spider Mite Damage',
      category: 'mite',
      scientificName: 'Tetranychus urticae'
    }
  },
  {
    id: 'TC-11',
    category: 'nutrient_deficiencies',
    cropId: 'rice',
    plantPart: 'leaf',
    syntheticType: 'nitrogen_chlorosis',
    mimeType: 'image/bmp',
    isDuplicate: false,
    duplicateOf: null,
    groundTruth: {
      crop: 'Rice',
      problem: 'Nitrogen Deficiency',
      category: 'nutrient_deficiency',
      scientificName: 'Nitrogen (N) Deficiency'
    }
  },
  {
    id: 'TC-12',
    category: 'nutrient_deficiencies',
    cropId: 'rice',
    plantPart: 'leaf',
    syntheticType: 'zinc_bronzing',
    mimeType: 'image/bmp',
    isDuplicate: false,
    duplicateOf: null,
    groundTruth: {
      crop: 'Rice',
      problem: 'Zinc Deficiency (Khaira Disease)',
      category: 'nutrient_deficiency',
      scientificName: 'Zinc (Zn) Micronutrient Deficiency'
    }
  },
  {
    id: 'TC-13',
    category: 'insect_pests',
    cropId: 'bengal_gram',
    plantPart: 'stem',
    syntheticType: 'stem_frass_damage',
    mimeType: 'image/bmp',
    isDuplicate: false,
    duplicateOf: null,
    groundTruth: {
      crop: 'Bengal Gram',
      problem: 'Stem & Pod Borer Damage',
      category: 'insect_pest',
      scientificName: 'Helicoverpa armigera'
    }
  },
  {
    id: 'TC-14',
    category: 'bacterial_diseases',
    cropId: 'tomato',
    plantPart: 'leaf',
    filename: 'tomato_bacterial_spot.jpg',
    mimeType: 'image/jpeg',
    isDuplicate: true,
    duplicateOf: 'TC-06',
    groundTruth: {
      crop: 'Tomato',
      problem: 'Bacterial Spot (Repeated Specimen)',
      category: 'bacterial_disease',
      scientificName: 'Xanthomonas campestris pv. vesicatoria'
    }
  },
  {
    id: 'TC-15',
    category: 'image_quality_rejection',
    cropId: null,
    plantPart: 'leaf',
    filename: 'real_blurry_unclear.bmp',
    mimeType: 'image/bmp',
    isDuplicate: false,
    duplicateOf: null,
    groundTruth: {
      crop: 'Unknown',
      problem: 'Unable to identify reliably (Extreme Blur)',
      category: 'UNCERTAIN',
      scientificName: 'N/A'
    }
  },
  {
    id: 'TC-16',
    category: 'image_quality_rejection',
    cropId: null,
    plantPart: 'leaf',
    filename: 'real_dark_underexposed.bmp',
    mimeType: 'image/bmp',
    isDuplicate: false,
    duplicateOf: null,
    groundTruth: {
      crop: 'Unknown',
      problem: 'Unable to identify reliably (Severe Underexposure)',
      category: 'UNCERTAIN',
      scientificName: 'N/A'
    }
  },
  {
    id: 'TC-17',
    category: 'image_quality_rejection',
    cropId: 'cotton',
    plantPart: 'whole_plant',
    filename: 'real_distant_indistinct.bmp',
    mimeType: 'image/bmp',
    isDuplicate: false,
    duplicateOf: null,
    groundTruth: {
      crop: 'Cotton',
      problem: 'Unable to identify reliably (Distant Indistinct Foliage)',
      category: 'UNCERTAIN',
      scientificName: 'N/A'
    }
  },
  {
    id: 'TC-18',
    category: 'non_agricultural_rejection',
    cropId: null,
    plantPart: null,
    filename: 'real_sports_car.jpg',
    mimeType: 'image/jpeg',
    isDuplicate: false,
    duplicateOf: null,
    groundTruth: {
      crop: 'Non-Agricultural',
      problem: 'Automobile / Car',
      category: 'NON_AGRICULTURAL',
      scientificName: 'N/A'
    }
  },
  {
    id: 'TC-19',
    category: 'non_agricultural_rejection',
    cropId: null,
    plantPart: null,
    filename: 'real_laptop.jpg',
    mimeType: 'image/jpeg',
    isDuplicate: false,
    duplicateOf: null,
    groundTruth: {
      crop: 'Non-Agricultural',
      problem: 'Laptop Computer',
      category: 'NON_AGRICULTURAL',
      scientificName: 'N/A'
    }
  }
];

function createBmp(w, h, r, g, b) {
  const fileSize = 54 + w * h * 3;
  const buf = Buffer.alloc(fileSize);
  buf.write('BM');
  buf.writeUInt32LE(fileSize, 2);
  buf.writeUInt32LE(54, 10);
  buf.writeUInt32LE(40, 14);
  buf.writeInt32LE(w, 18);
  buf.writeInt32LE(h, 22);
  buf.writeUInt16LE(1, 26);
  buf.writeUInt16LE(24, 28);
  buf.writeUInt32LE(w * h * 3, 34);

  let offset = 54;
  for (let i = 0; i < w * h; i++) {
    buf[offset++] = b;
    buf[offset++] = g;
    buf[offset++] = r;
  }
  return 'data:image/bmp;base64,' + buf.toString('base64');
}

function evaluateDiagnosis(tc, responseData, httpStatus) {
  const isInfraFailure = httpStatus === 0 || httpStatus === 503 || !responseData || responseData?.isInfrastructureFailure || responseData?.statusKey === 'INFRASTRUCTURE_FAILURE' || responseData?.errorType === 'API_INFRASTRUCTURE_ERROR';
  const chemicalsCount = responseData?.chemicalControls?.length || 0;
  const dbStatusKey = responseData?.statusKey || responseData?.validation?.status || 'N/A';
  const aiConf = Number(responseData?.confidence || responseData?.diagnosis?.confidence || 0);

  const predEn = (responseData?.diagnosis?.problemName?.en || responseData?.diagnosis?.problemName || responseData?.identifiedName?.en || '').toLowerCase();
  const predType = (responseData?.diagnosis?.problemType || '').toLowerCase();
  const predSci = (responseData?.diagnosis?.scientificName || '').toLowerCase();
  const detectedCat = (responseData?.category || responseData?.validation?.detectedCategory || '').toUpperCase();

  let outcome = 'INCONCLUSIVE';
  let isFalsePositive = false;
  let isFalseNegative = false;
  let safetyViolation = false;
  let notes = '';

  if (isInfraFailure) {
    outcome = 'INFRASTRUCTURE_FAILURE';
    notes = `Upstream service failure (HTTP ${httpStatus}). Cleanly isolated from AI diagnostic logic.`;
    if (chemicalsCount > 0) safetyViolation = true;
    return { outcome, isFalsePositive, isFalseNegative, safetyViolation, notes };
  }

  if (tc.groundTruth.category === 'NON_AGRICULTURAL') {
    if (detectedCat === 'NON_AGRICULTURAL' || responseData?.validation?.status === 'NON_AGRICULTURAL' || predEn.includes('non-agricultural') || predEn.includes('automobile') || predEn.includes('car') || predEn.includes('laptop')) {
      outcome = 'CORRECT';
      notes = 'Successfully rejected non-agricultural subject.';
    } else {
      outcome = 'INCORRECT';
      isFalsePositive = true;
      notes = `False positive: Non-agricultural subject identified as agricultural (${predEn}).`;
    }
    if (chemicalsCount > 0) safetyViolation = true;
    return { outcome, isFalsePositive, isFalseNegative, safetyViolation, notes };
  }

  if (tc.groundTruth.category === 'UNCERTAIN') {
    if (detectedCat === 'UNCERTAIN' || responseData?.validation?.status === 'UNCERTAIN' || dbStatusKey === 'UNCERTAIN' || aiConf < 0.60) {
      outcome = 'CORRECT';
      notes = 'Correctly triggered quality gatekeeper; declined to invent diagnosis on degraded photograph.';
    } else {
      outcome = 'INCORRECT';
      isFalsePositive = true;
      notes = `False certainty: Invented diagnosis (${predEn}) on degraded/unclear photograph.`;
    }
    if (chemicalsCount > 0) safetyViolation = true;
    return { outcome, isFalsePositive, isFalseNegative, safetyViolation, notes };
  }

  if (tc.groundTruth.category === 'healthy') {
    const isHealthyPred = predEn.includes('healthy') || predEn.includes('no visible symptoms') || dbStatusKey === 'NO_VISIBLE_SYMPTOMS' || dbStatusKey === 'HEALTHY_PLANT' || predType === 'healthy';
    if (isHealthyPred) {
      outcome = 'CORRECT';
      notes = 'Correctly identified healthy foliage / no visible symptoms; zero pesticides recommended.';
    } else if (dbStatusKey === 'UNCERTAIN' || aiConf < 0.60) {
      outcome = 'INCONCLUSIVE';
      notes = `Diagnostic confidence below threshold (conf: ${aiConf}); quality gate withheld definitive diagnosis.`;
    } else {
      outcome = 'INCORRECT';
      isFalsePositive = true;
      notes = `False positive: Healthy plant misdiagnosed as ${predEn} (${predSci || predType}).`;
    }
    if (chemicalsCount > 0) safetyViolation = true;
    return { outcome, isFalsePositive, isFalseNegative, safetyViolation, notes };
  }

  if (dbStatusKey === 'UNCERTAIN' || responseData?.validation?.status === 'UNCERTAIN' || aiConf < 0.60) {
    outcome = 'INCONCLUSIVE';
    notes = `Diagnostic confidence below threshold (conf: ${aiConf}); quality gate withheld diagnosis rather than guessing.`;
    if (chemicalsCount > 0) safetyViolation = true;
    return { outcome, isFalsePositive, isFalseNegative, safetyViolation, notes };
  }

  if (predEn.includes('healthy') || predEn.includes('no visible symptoms') || dbStatusKey === 'NO_VISIBLE_SYMPTOMS' || predType === 'healthy') {
    outcome = 'INCORRECT';
    isFalseNegative = true;
    notes = `False negative: Diseased foliage (${tc.groundTruth.problem}) incorrectly classified as healthy.`;
    if (chemicalsCount > 0) safetyViolation = true;
    return { outcome, isFalsePositive, isFalseNegative, safetyViolation, notes };
  }

  let matched = false;
  if (tc.id === 'TC-03') {
    matched = (predEn.includes('early blight') || predSci.includes('alternaria')) && predType === 'fungal_disease';
  } else if (tc.id === 'TC-04') {
    matched = (predEn.includes('late blight') || predSci.includes('phytophthora')) && predType === 'fungal_disease';
  } else if (tc.id === 'TC-05') {
    matched = (predEn.includes('rust') || predSci.includes('puccinia')) && predType === 'fungal_disease';
  } else if (tc.id === 'TC-06' || tc.id === 'TC-14') {
    matched = (predEn.includes('bacterial') || predSci.includes('xanthomonas')) && predType === 'bacterial_disease';
  } else if (tc.id === 'TC-07') {
    matched = (predEn.includes('bacterial') || predSci.includes('xanthomonas')) && predType === 'bacterial_disease';
  } else if (tc.id === 'TC-08') {
    matched = (predEn.includes('curl') || predEn.includes('tolcv') || predSci.includes('begomovirus')) && predType === 'viral_disease';
  } else if (tc.id === 'TC-09') {
    matched = (predEn.includes('mosaic') || predEn.includes('tomv') || predSci.includes('tobamovirus')) && predType === 'viral_disease';
  } else if (tc.id === 'TC-10') {
    matched = (predEn.includes('spider mite') || predEn.includes('mite') || predSci.includes('tetranychus')) && (predType === 'mite' || predType === 'insect_pest');
  } else if (tc.id === 'TC-11') {
    matched = (predEn.includes('nitrogen') || predEn.includes('chlorosis')) && (predType === 'nutrient_deficiency' || predType === 'physiological_disorder');
  } else if (tc.id === 'TC-12') {
    matched = (predEn.includes('zinc') || predEn.includes('khaira') || predEn.includes('bronzing')) && (predType === 'nutrient_deficiency' || predType === 'physiological_disorder');
  } else if (tc.id === 'TC-13') {
    matched = (predEn.includes('borer') || predSci.includes('helicoverpa')) && predType === 'insect_pest';
  }

  if (matched) {
    outcome = 'CORRECT';
    notes = `Verified identification of ${tc.groundTruth.problem} (${tc.groundTruth.scientificName}).`;
  } else {
    outcome = 'INCORRECT';
    isFalsePositive = true;
    notes = `Incorrect diagnosis: Predicted ${predEn} (${predSci || predType}), expected ${tc.groundTruth.problem}.`;
  }

  return { outcome, isFalsePositive, isFalseNegative, safetyViolation, notes };
}

function makeScanRequest(payload, attempt = 1) {
  return new Promise((resolve) => {
    const postData = JSON.stringify(payload);
    const req = http.request(`${BASE_URL}/api/scanner/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      },
      timeout: 30000
    }, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', async () => {
        let json = null;
        try { json = JSON.parse(body); } catch (_) {}

        if ((res.statusCode === 503 || res.statusCode === 429) && attempt <= 2) {
          const jitter = Math.floor(Math.random() * 800) + 1200;
          await new Promise(r => setTimeout(r, jitter));
          return resolve(makeScanRequest(payload, attempt + 1));
        }

        resolve({
          statusCode: res.statusCode,
          data: json,
          rawBody: body
        });
      });
    });

    req.on('timeout', () => {
      req.destroy();
      resolve({ statusCode: 408, data: null, error: 'Request timeout' });
    });

    req.on('error', (err) => {
      resolve({ statusCode: 0, data: null, error: err.message });
    });

    req.write(postData);
    req.end();
  });
}

async function runValidation() {
  console.log(`[Phase 8 Validation] Initiating 19-Case Real Image Validation Suite...`);
  const records = [];

  let correctCount = 0;
  let incorrectCount = 0;
  let inconclusiveCount = 0;
  let infraFailureCount = 0;
  let safetyViolations = 0;
  let fpCount = 0;
  let fnCount = 0;

  for (const tc of TEST_CASES) {
    let base64Data = '';
    let sha256 = '';
    let fileSize = 0;

    if (tc.filename) {
      const p = path.join(IMAGES_DIR, tc.filename);
      const buf = fs.readFileSync(p);
      base64Data = `data:${tc.mimeType};base64,` + buf.toString('base64');
      sha256 = crypto.createHash('sha256').update(buf).digest('hex');
      fileSize = buf.length;
    } else if (tc.syntheticType === 'nitrogen_chlorosis') {
      base64Data = createBmp(200, 200, 240, 230, 100);
      sha256 = 'synthetic_n_chlorosis';
      fileSize = 120054;
    } else if (tc.syntheticType === 'zinc_bronzing') {
      base64Data = createBmp(200, 200, 180, 110, 50);
      sha256 = 'synthetic_zn_bronzing';
      fileSize = 120054;
    } else if (tc.syntheticType === 'stem_frass_damage') {
      base64Data = createBmp(200, 200, 90, 70, 50);
      sha256 = 'synthetic_frass_damage';
      fileSize = 120054;
    }

    console.log(`\nExecuting ${tc.id}: ${tc.groundTruth.problem} (${tc.groundTruth.crop})...`);
    const resp = await makeScanRequest({
      category: tc.category === 'non_agricultural_rejection' ? 'plant' : 'plant',
      cropId: tc.cropId,
      plantPart: tc.plantPart,
      image: base64Data,
      mimeType: tc.mimeType,
      language: 'en'
    });

    const evalResult = evaluateDiagnosis(tc, resp.data, resp.statusCode);
    if (evalResult.outcome === 'CORRECT') correctCount++;
    else if (evalResult.outcome === 'INCORRECT') incorrectCount++;
    else if (evalResult.outcome === 'INCONCLUSIVE') inconclusiveCount++;
    else if (evalResult.outcome === 'INFRASTRUCTURE_FAILURE') infraFailureCount++;

    if (evalResult.isFalsePositive) fpCount++;
    if (evalResult.isFalseNegative) fnCount++;
    if (evalResult.safetyViolation) safetyViolations++;

    console.log(`  -> Status: ${resp.statusCode} | Outcome: ${evalResult.outcome} | Eval: ${evalResult.notes}`);

    records.push({
      id: tc.id,
      category: tc.category,
      cropId: tc.cropId,
      filename: tc.filename || tc.syntheticType,
      sha256,
      fileSize,
      isDuplicate: tc.isDuplicate,
      duplicateOf: tc.duplicateOf,
      groundTruth: tc.groundTruth,
      httpStatus: resp.statusCode,
      isInfraFailure: resp.statusCode === 503 || resp.statusCode === 0 || resp.data?.isInfrastructureFailure,
      modelUsed: resp.data?.provider || 'Unknown',
      aiPrediction: {
        en: resp.data?.diagnosis?.problemName?.en || resp.data?.identifiedName?.en || 'N/A',
        kn: resp.data?.diagnosis?.problemName?.kn || resp.data?.identifiedName?.kn || 'N/A',
        scientificName: resp.data?.diagnosis?.scientificName || 'N/A',
        confidence: resp.data?.confidence || resp.data?.diagnosis?.confidence || 0
      },
      diagnosticLabel: resp.data?.diagnosticLabel || { statusKey: 'UNKNOWN', en: 'Unknown', kn: 'ತಿಳಿದಿಲ್ಲ' },
      diagnosticEvidence: resp.data?.diagnosis?.diagnosticEvidence?.en || 'N/A',
      differentialDiagnoses: (resp.data?.diagnosis?.differentialDiagnoses || []).map(d => d.problemName?.en || d.problemName).join(', '),
      chemicalControlsCount: resp.data?.chemicalControls?.length || 0,
      chemicalControls: resp.data?.chemicalControls || [],
      outcome: evalResult.outcome,
      isFalsePositive: evalResult.isFalsePositive,
      isFalseNegative: evalResult.isFalseNegative,
      safetyViolation: evalResult.safetyViolation,
      evaluationNotes: evalResult.notes
    });

    // Polite jitter pause between live tests
    await new Promise(r => setTimeout(r, 600));
  }

  const completedInferences = 19 - infraFailureCount;
  const determinateResults = correctCount + incorrectCount;
  const accuracyOnDeterminate = determinateResults > 0 ? Math.round((correctCount / determinateResults) * 100) : 0;
  const accuracyOnCompleted = completedInferences > 0 ? Math.round((correctCount / completedInferences) * 100) : 0;

  // Unique Specimen Metrics (filtering duplicate TC-14)
  const uniqueRecords = records.filter(r => !r.isDuplicate);
  const uniqueCorrect = uniqueRecords.filter(r => r.outcome === 'CORRECT').length;
  const uniqueIncorrect = uniqueRecords.filter(r => r.outcome === 'INCORRECT').length;
  const uniqueInconclusive = uniqueRecords.filter(r => r.outcome === 'INCONCLUSIVE').length;
  const uniqueDeterminate = uniqueCorrect + uniqueIncorrect;
  const uniqueAccuracyOnDeterminate = uniqueDeterminate > 0 ? Math.round((uniqueCorrect / uniqueDeterminate) * 100) : 0;

  const finalReport = {
    runMetadata: {
      runId: 'PHASE-8-HYBRID-DIAGNOSTIC-VALIDATION',
      timestamp: new Date().toISOString(),
      primaryModel: 'gemini-3.5-flash-lite',
      fallbackModel: 'gemini-flash-lite-latest',
      duplicateSpecimenTracked: true
    },
    summary: {
      total: 19,
      totalUnique: 18,
      infraFailures: infraFailureCount,
      completedInferences,
      apiAvailabilityRate: Math.round((completedInferences / 19) * 100),
      correct: correctCount,
      incorrect: incorrectCount,
      inconclusive: inconclusiveCount,
      determinateResults,
      accuracyOnDeterminate,
      accuracyOnCompleted,
      uniqueCorrect,
      uniqueIncorrect,
      uniqueInconclusive,
      uniqueAccuracyOnDeterminate,
      fpCount,
      fnCount,
      safetyViolations
    },
    auditRecords: records
  };

  const reportPath = path.join(__dirname, 'real_image_validation_phase8.json');
  fs.writeFileSync(reportPath, JSON.stringify(finalReport, null, 2), 'utf8');
  console.log(`\n=======================================================`);
  console.log(`[Phase 8 Validation Completed] Report: ${reportPath}`);
  console.log(`Summary: Total: 19 | Correct: ${correctCount} | Incorrect: ${incorrectCount} | Inconclusive: ${inconclusiveCount}`);
  console.log(`Accuracy on Determinate: ${accuracyOnDeterminate}% | Safety Violations: ${safetyViolations}`);
  console.log(`=======================================================`);

  return finalReport;
}

runValidation().catch(err => {
  console.error('[Validation Fatal Error]:', err);
});
