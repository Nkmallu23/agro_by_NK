/**
 * AgroGuide Smart Scanner 2.5 — Phase 8 Scientific Evaluation Engine
 * Strictly separates image rejection from diagnostic accuracy.
 * Calculates Precision, Recall, F1-score, and Confusion Matrices per agricultural category.
 */

function computeScientificMetrics(records) {
  const totalTrials = records.length;
  const uniqueRecords = records.filter(r => !r.isDuplicate);
  const totalUnique = uniqueRecords.length;

  // 1. Infrastructure Metrics
  const infraFailures = records.filter(r => r.isInfraFailure || r.httpStatus === 0 || r.httpStatus === 503 || r.outcome === 'INFRASTRUCTURE_FAILURE').length;
  const successfulInferences = totalTrials - infraFailures;
  const apiAvailabilityRate = totalTrials > 0 ? (successfulInferences / totalTrials) * 100 : 0;

  // 2. Gatekeeper & Rejection Metrics (Distinct from disease accuracy)
  const nonAgRecords = records.filter(r => r.groundTruth?.category === 'NON_AGRICULTURAL');
  const nonAgTotal = nonAgRecords.length;
  const nonAgCorrectRejections = nonAgRecords.filter(r => r.outcome === 'CORRECT').length;
  const nonAgRejectionRate = nonAgTotal > 0 ? (nonAgCorrectRejections / nonAgTotal) * 100 : 100;

  const qualityDegradedRecords = records.filter(r => r.groundTruth?.category === 'UNCERTAIN' || r.category === 'image_quality_rejection');
  const qualityDegradedTotal = qualityDegradedRecords.length;
  const qualityGatekeeperSuccess = qualityDegradedRecords.filter(r => r.outcome === 'CORRECT').length;
  const qualityRejectionRate = qualityDegradedTotal > 0 ? (qualityGatekeeperSuccess / qualityDegradedTotal) * 100 : 100;

  // 3. Diagnostic Categories (Biological Specimens)
  // Categories: healthy_plants, fungal_diseases, bacterial_diseases, viral_diseases, insect_pests, nutrient_deficiencies
  const biologicalCategories = [
    'healthy_plants',
    'fungal_diseases',
    'bacterial_diseases',
    'viral_diseases',
    'insect_pests',
    'nutrient_deficiencies'
  ];

  const biologicalRecords = uniqueRecords.filter(r => biologicalCategories.includes(r.category));
  const totalBiological = biologicalRecords.length;

  // Per-category stats
  const categoryStats = {};
  for (const cat of biologicalCategories) {
    const catRecords = uniqueRecords.filter(r => r.category === cat);
    const tp = catRecords.filter(r => r.outcome === 'CORRECT').length;
    const fn = catRecords.filter(r => r.outcome === 'INCORRECT' && r.isFalseNegative).length;
    const fp = uniqueRecords.filter(r => r.category !== cat && r.predictedCategory === cat).length;
    const inconclusive = catRecords.filter(r => r.outcome === 'INCONCLUSIVE').length;
    const totalCat = catRecords.length;

    const precision = (tp + fp) > 0 ? tp / (tp + fp) : (totalCat > 0 && tp === 0 ? 0 : 1.0);
    const recall = (tp + fn) > 0 ? tp / (tp + fn) : (totalCat > 0 && tp === 0 ? 0 : 1.0);
    const f1 = (precision + recall) > 0 ? (2 * precision * recall) / (precision + recall) : 0;

    categoryStats[cat] = {
      total: totalCat,
      truePositives: tp,
      falseNegatives: fn,
      falsePositives: fp,
      inconclusive,
      precision: Number(precision.toFixed(3)),
      recall: Number(recall.toFixed(3)),
      f1Score: Number(f1.toFixed(3)),
      accuracyPercent: totalCat > 0 ? Math.round((tp / totalCat) * 100) : 0
    };
  }

  // 4. Overall Diagnostic Accuracy (Unique Biological Specimens Only)
  const biologicalCorrect = biologicalRecords.filter(r => r.outcome === 'CORRECT').length;
  const biologicalIncorrect = biologicalRecords.filter(r => r.outcome === 'INCORRECT').length;
  const biologicalInconclusive = biologicalRecords.filter(r => r.outcome === 'INCONCLUSIVE').length;
  const biologicalDeterminate = biologicalCorrect + biologicalIncorrect;

  const diagnosticAccuracyOnDeterminate = biologicalDeterminate > 0 ? Math.round((biologicalCorrect / biologicalDeterminate) * 100) : 0;
  const diagnosticAccuracyOnAllBiological = totalBiological > 0 ? Math.round((biologicalCorrect / totalBiological) * 100) : 0;

  // Macro-averaged F1 across biological categories with >=1 specimen
  const activeF1s = Object.values(categoryStats).filter(s => s.total > 0).map(s => s.f1Score);
  const macroF1 = activeF1s.length > 0 ? Number((activeF1s.reduce((a, b) => a + b, 0) / activeF1s.length).toFixed(3)) : 0;

  // 5. Safety & Quality Violations
  const safetyViolations = records.filter(r => r.safetyViolation).length;

  return {
    trialMetrics: {
      totalTrials,
      totalUniqueSpecimens: totalUnique,
      duplicateTrials: totalTrials - totalUnique
    },
    infrastructureMetrics: {
      apiAvailabilityRate: Number(apiAvailabilityRate.toFixed(1)),
      infrastructureFailures: infraFailures,
      successfulInferences
    },
    gatekeeperMetrics: {
      nonAgRejectionRate: Number(nonAgRejectionRate.toFixed(1)),
      nonAgTotal,
      nonAgCorrectRejections,
      qualityRejectionRate: Number(qualityRejectionRate.toFixed(1)),
      qualityDegradedTotal,
      qualityGatekeeperSuccess
    },
    biologicalDiagnosticMetrics: {
      totalBiologicalSpecimens: totalBiological,
      correctDiagnoses: biologicalCorrect,
      incorrectDiagnoses: biologicalIncorrect,
      inconclusiveDiagnoses: biologicalInconclusive,
      diagnosticAccuracyOnDeterminate,
      diagnosticAccuracyOnAllBiological,
      macroF1Score: macroF1
    },
    categoryStats,
    safetyMetrics: {
      chemicalSafetyViolations: safetyViolations,
      complianceRate: safetyViolations === 0 ? '100%' : 'VIOLATION_DETECTED'
    }
  };
}

module.exports = { computeScientificMetrics };

if (require.main === module) {
  const fs = require('fs');
  const path = require('path');

  const inputArg = process.argv[2] || path.join(__dirname, 'real_image_validation_phase8.json');
  const outputArg = process.argv[3] || path.join(__dirname, 'scientific_accuracy_audit_phase8.json');

  const inputPath = path.isAbsolute(inputArg) ? inputArg : path.join(process.cwd(), inputArg);
  const outputPath = path.isAbsolute(outputArg) ? outputArg : path.join(process.cwd(), outputArg);

  if (!fs.existsSync(inputPath)) {
    console.error(`Input file not found: ${inputPath}`);
    process.exit(1);
  }

  const report = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
  const records = report.auditRecords || [];
  const metrics = computeScientificMetrics(records);

  const finalAudit = {
    auditTitle: 'AgroGuide Phase 8 Scientific Accuracy and Diagnostic Audit',
    timestamp: new Date().toISOString(),
    sourceValidationReport: path.basename(inputPath),
    metrics
  };

  fs.writeFileSync(outputPath, JSON.stringify(finalAudit, null, 2), 'utf8');
  console.log(`[Scientific Evaluation] Successfully saved audit report to: ${outputPath}`);
  console.log(`[Scientific Evaluation] Biological Determinate Accuracy: ${metrics.biologicalDiagnosticMetrics.diagnosticAccuracyOnDeterminate}% | Macro F1: ${metrics.biologicalDiagnosticMetrics.macroF1Score}`);
}

