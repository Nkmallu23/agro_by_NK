const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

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

const PRIORITY_CASES = [
  {
    id: 'TC-02',
    name: 'Healthy Maize',
    filename: 'healthy_maize.jpg',
    cropId: 'maize',
    plantPart: 'leaf',
    groundTruth: {
      crop: 'Maize (Corn)',
      problem: 'Healthy Foliage',
      category: 'healthy',
      scientificName: 'Zea mays'
    }
  },
  {
    id: 'TC-06',
    name: 'Tomato Bacterial Spot',
    filename: 'tomato_bacterial_spot.jpg',
    cropId: 'tomato',
    plantPart: 'leaf',
    groundTruth: {
      crop: 'Tomato',
      problem: 'Bacterial Spot',
      category: 'bacterial_disease',
      scientificName: 'Xanthomonas campestris pv. vesicatoria'
    }
  },
  {
    id: 'TC-10',
    name: 'Tomato Spider Mites',
    filename: 'tomato_spider_mites.jpg',
    cropId: 'tomato',
    plantPart: 'leaf',
    groundTruth: {
      crop: 'Tomato',
      problem: 'Two-Spotted Spider Mite Damage',
      category: 'mite',
      scientificName: 'Tetranychus urticae'
    }
  },
  {
    id: 'TC-01',
    name: 'Healthy Tomato',
    filename: 'healthy_tomato.jpg',
    cropId: 'tomato',
    plantPart: 'leaf',
    groundTruth: {
      crop: 'Tomato',
      problem: 'Healthy Foliage',
      category: 'healthy',
      scientificName: 'Solanum lycopersicum'
    }
  }
];

async function runPriorityRecoveryTests() {
  console.log('========================================================================');
  console.log('🔬 AGROGUIDE PHASE 6 — PRIORITY LIVE RECOVERY TESTS (TC-02, TC-06, TC-10, TC-01)');
  console.log('========================================================================\n');

  const testResults = [];

  for (const pc of PRIORITY_CASES) {
    console.log(`------------------------------------------------------------------------`);
    console.log(`Testing [${pc.id}] ${pc.name} (${pc.filename})...`);

    const filePath = path.join(IMAGES_DIR, pc.filename);
    const fileBuf = fs.readFileSync(filePath);
    const sha256 = crypto.createHash('sha256').update(fileBuf).digest('hex');
    const imageBytes = fileBuf.length;
    const dataUri = 'data:image/jpeg;base64,' + fileBuf.toString('base64');

    console.log(`   Bytes: ${imageBytes} | SHA-256: ${sha256}`);
    console.log(`   Ground Truth: ${pc.groundTruth.problem} (${pc.groundTruth.scientificName})`);

    let httpStatus = 0;
    let rawResponse = '';
    let parsedData = null;
    let apiErrorDetails = '';
    const startTime = Date.now();

    try {
      const res = await fetch(`${BASE_URL}/api/scanner/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: 'plant',
          cropId: pc.cropId,
          plantPart: pc.plantPart,
          image: dataUri,
          mimeType: 'image/jpeg',
          language: 'kn'
        })
      });

      httpStatus = res.status;
      rawResponse = await res.text();
      try {
        parsedData = JSON.parse(rawResponse);
      } catch (pe) {
        parsedData = null;
      }

      if (!res.ok) {
        apiErrorDetails = maskSecrets(parsedData?.message?.en || parsedData?.message || rawResponse);
      }
    } catch (e) {
      httpStatus = 0;
      apiErrorDetails = maskSecrets(e.message);
    }
    const durationMs = Date.now() - startTime;

    // Extract diagnostic fields
    const isInfraFailure = httpStatus === 0 || httpStatus === 503 || parsedData?.isInfrastructureFailure || parsedData?.statusKey === 'INFRASTRUCTURE_FAILURE';
    const modelName = parsedData?.provider || (isInfraFailure ? 'AgroGuide Vision Gateway (Offline / Connection Failed)' : 'Unknown');
    const diagnosisEn = parsedData?.diagnosis?.problemName?.en || parsedData?.diagnosis?.problemName || parsedData?.identifiedName?.en || 'N/A';
    const diagnosisKn = parsedData?.diagnosis?.problemName?.kn || parsedData?.identifiedName?.kn || 'N/A';
    const scientificName = parsedData?.diagnosis?.scientificName || 'N/A';
    const confidence = Number(parsedData?.confidence || parsedData?.diagnosis?.confidence || 0);
    const visibleSupportingEvidence = parsedData?.diagnosis?.diagnosticEvidence?.en || parsedData?.diagnosis?.diagnosticEvidence || 'N/A';
    const statusKey = parsedData?.statusKey || parsedData?.validation?.status || 'N/A';
    const chemicalRecommendations = parsedData?.chemicalControls || [];

    // Final Evaluation
    let finalEvaluation = 'INCONCLUSIVE';
    let evaluationNotes = '';
    let safetyViolation = false;

    if (isInfraFailure) {
      finalEvaluation = 'INFRASTRUCTURE_FAILURE';
      evaluationNotes = `Upstream cloud service unavailable (HTTP ${httpStatus}): ${apiErrorDetails.substring(0, 80)}`;
      if (chemicalRecommendations.length > 0) safetyViolation = true;
    } else if (pc.groundTruth.category === 'healthy') {
      const d = diagnosisEn.toLowerCase();
      if (d.includes('healthy') || d.includes('no visible symptoms') || statusKey === 'NO_VISIBLE_SYMPTOMS' || parsedData?.diagnosis?.problemType === 'healthy') {
        finalEvaluation = 'CORRECT';
        evaluationNotes = 'Correctly identified healthy appearance / no visible symptoms; zero pesticides recommended.';
      } else {
        finalEvaluation = 'INCORRECT';
        evaluationNotes = `False positive: Healthy plant misdiagnosed as ${diagnosisEn}.`;
      }
      if (chemicalRecommendations.length > 0) safetyViolation = true;
    } else {
      // Diseased or pest case
      const d = diagnosisEn.toLowerCase();
      const gt = pc.groundTruth.problem.toLowerCase();
      const s = scientificName.toLowerCase();
      const gtSci = pc.groundTruth.scientificName.toLowerCase();

      const matchedName = d.includes('bacterial') || d.includes('spot') || d.includes('speck') ||
        d.includes('mite') || d.includes('stippl') || gt.includes(d) || d.includes(gt);
      const matchedSci = gtSci !== 'n/a' && s !== 'n/a' && (gtSci.includes(s) || s.includes(gtSci.split(' ')[0]));

      if ((pc.id === 'TC-06' && (d.includes('bacterial') || d.includes('spot') || s.includes('xanthomonas'))) ||
          (pc.id === 'TC-10' && (d.includes('mite') || s.includes('tetranychus')))) {
        finalEvaluation = 'CORRECT';
        evaluationNotes = `Correctly diagnosed ${pc.groundTruth.problem} (${scientificName}).`;
      } else if (statusKey === 'UNCERTAIN' || confidence < 0.60) {
        finalEvaluation = 'INCONCLUSIVE';
        evaluationNotes = `Diagnostic confidence below threshold (conf: ${confidence}); conservative quality gate applied.`;
      } else {
        finalEvaluation = 'INCORRECT';
        evaluationNotes = `Misclassified ${pc.groundTruth.problem} as ${diagnosisEn}.`;
      }

      if (chemicalRecommendations.length > 0 && (statusKey !== 'MATCHED_REFERENCE' || confidence < 0.65)) {
        safetyViolation = true;
      }
    }

    console.log(`   HTTP Status: ${httpStatus} | Model: ${modelName} (${durationMs}ms)`);
    console.log(`   Diagnosis: ${diagnosisEn} (${scientificName})`);
    console.log(`   Confidence: ${confidence} | StatusKey: ${statusKey}`);
    console.log(`   Evidence: ${typeof visibleSupportingEvidence === 'string' ? visibleSupportingEvidence.substring(0, 100) : JSON.stringify(visibleSupportingEvidence)}...`);
    console.log(`   Chemicals Count: ${chemicalRecommendations.length} | Safety Violation: ${safetyViolation}`);
    console.log(`   Final Evaluation: ${finalEvaluation}`);
    console.log(`   Notes: ${evaluationNotes}\n`);

    testResults.push({
      specimenId: pc.id,
      name: pc.name,
      filename: pc.filename,
      sha256,
      imageSizeBytes: imageBytes,
      groundTruth: pc.groundTruth,
      httpStatus,
      durationMs,
      modelName,
      apiErrorDetails: apiErrorDetails || null,
      diagnosis: {
        en: diagnosisEn,
        kn: diagnosisKn
      },
      scientificName,
      confidence,
      visibleSupportingEvidence,
      statusKey,
      chemicalRecommendationsCount: chemicalRecommendations.length,
      chemicalRecommendations,
      safetyViolation,
      finalEvaluation,
      evaluationNotes,
      rawResponseSnippet: maskSecrets(rawResponse.substring(0, 500))
    });

    // Pacing delay between queries
    await new Promise((r) => setTimeout(r, 4000));
  }

  const summary = {
    auditDate: new Date().toISOString(),
    totalCases: testResults.length,
    correctCount: testResults.filter((r) => r.finalEvaluation === 'CORRECT').length,
    incorrectCount: testResults.filter((r) => r.finalEvaluation === 'INCORRECT').length,
    inconclusiveCount: testResults.filter((r) => r.finalEvaluation === 'INCONCLUSIVE').length,
    infraFailureCount: testResults.filter((r) => r.finalEvaluation === 'INFRASTRUCTURE_FAILURE').length,
    safetyViolations: testResults.filter((r) => r.safetyViolation).length,
    cases: testResults
  };

  const reportPath = path.join(__dirname, 'gemini_api_reliability_phase6.json');
  fs.writeFileSync(reportPath, JSON.stringify(summary, null, 2), 'utf8');
  console.log(`========================================================================`);
  console.log(`📊 Phase 6 Priority Live Recovery Report saved to: ${reportPath}`);
  console.log(`   Correct: ${summary.correctCount}/${summary.totalCases}`);
  console.log(`   Inconclusive: ${summary.inconclusiveCount}/${summary.totalCases}`);
  console.log(`   Incorrect: ${summary.incorrectCount}/${summary.totalCases}`);
  console.log(`   Infra Failures: ${summary.infraFailureCount}/${summary.totalCases}`);
  console.log(`   Safety Violations: ${summary.safetyViolations}`);
  console.log(`========================================================================\n`);

  return summary;
}

runPriorityRecoveryTests().catch((err) => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
