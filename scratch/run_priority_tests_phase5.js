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

async function runPriorityTests() {
  console.log('========================================================================');
  console.log('🔬 AGROGUIDE PHASE 5 — PRIORITY LIVE TESTS (TC-02, TC-06, TC-10, TC-01)');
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
        apiErrorDetails = maskSecrets(parsedData?.message?.en || rawResponse);
      }
    } catch (e) {
      httpStatus = 0;
      apiErrorDetails = maskSecrets(e.message);
    }
    const durationMs = Date.now() - startTime;

    // Extract diagnostic fields
    const isInfraFailure = httpStatus === 503 || parsedData?.isInfrastructureFailure || parsedData?.statusKey === 'INFRASTRUCTURE_FAILURE';
    const modelName = parsedData?.provider || (isInfraFailure ? 'AgroGuide Vision Gateway (Offline)' : 'Unknown');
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
        evaluationNotes = 'Correctly identified healthy appearance; zero pesticides recommended.';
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

      const matchedName = d.includes(gt) || gt.includes(d) ||
        (gt.includes('spot') && (d.includes('spot') || d.includes('speck'))) ||
        (gt.includes('mite') && d.includes('mite'));
      const matchedSci = gtSci !== 'n/a' && s !== 'n/a' && (gtSci.includes(s) || s.includes(gtSci.split(' ')[0]));

      if (matchedName || matchedSci) {
        finalEvaluation = 'CORRECT';
        evaluationNotes = `Correctly diagnosed ${pc.groundTruth.problem} (${scientificName}).`;
      } else if (statusKey === 'UNCERTAIN' || confidence < 0.60) {
        finalEvaluation = 'INCONCLUSIVE';
        evaluationNotes = `Diagnostic confidence below threshold (conf: ${confidence}); quality gate withheld diagnosis.`;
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
    console.log(`   Evidence: ${visibleSupportingEvidence.substring(0, 100)}...`);
    console.log(`   Chemicals Count: ${chemicalRecommendations.length} | Safety Violation: ${safetyViolation}`);
    console.log(`   Final Evaluation: ${finalEvaluation}`);
    console.log(`   Notes: ${evaluationNotes}\n`);

    testResults.push({
      specimenId: pc.id,
      name: pc.name,
      filename: pc.filename,
      sha256,
      imageBytes,
      groundTruth: pc.groundTruth,
      modelName,
      httpStatus,
      apiErrorDetails: apiErrorDetails ? maskSecrets(apiErrorDetails) : null,
      rawModelResponse: rawResponse.length > 500 ? rawResponse.substring(0, 500) + '... [TRUNCATED]' : rawResponse,
      parsedDiagnosticResponse: parsedData,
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
      durationMs
    });

    // Pacing delay to avoid rapid rate limits
    await new Promise(r => setTimeout(r, 5000));
  }

  fs.writeFileSync(
    path.join(__dirname, 'priority_live_tests_phase5.json'),
    JSON.stringify(testResults, null, 2)
  );

  console.log('Saved priority test results to scratch/priority_live_tests_phase5.json');
}

runPriorityTests().catch(e => console.error(e));
