const fs = require('fs');
const path = require('path');
const { computeScientificMetrics } = require('./scientific_evaluation_engine');

function recalculate() {
  const p6Path = path.join(__dirname, 'real_image_validation_phase6.json');
  const p7Path = path.join(__dirname, 'real_image_validation_phase7.json');

  const p6Data = JSON.parse(fs.readFileSync(p6Path, 'utf8'));
  const p7Data = JSON.parse(fs.readFileSync(p7Path, 'utf8'));

  // Normalize category names if needed
  const normalizeRecords = (records) => {
    return records.map(r => {
      let cat = r.category;
      if (cat === 'Healthy plants') cat = 'healthy_plants';
      else if (cat === 'Fungal diseases') cat = 'fungal_diseases';
      else if (cat === 'Bacterial and viral diseases') {
        if (r.groundTruth?.category === 'bacterial_disease') cat = 'bacterial_diseases';
        else if (r.groundTruth?.category === 'viral_disease') cat = 'viral_diseases';
      } else if (cat === 'Insect pests') cat = 'insect_pests';
      else if (cat === 'Nutrient deficiencies') cat = 'nutrient_deficiencies';
      else if (cat === 'Multiple visible problems') cat = 'bacterial_diseases';
      else if (cat === 'Blurry, dark, distant and unclear photographs') cat = 'image_quality_rejection';
      else if (cat === 'Non-agricultural images') cat = 'non_agricultural_rejection';

      const isDup = r.id === 'TC-14' || r.isDuplicate === true;
      return {
        ...r,
        category: cat,
        isDuplicate: isDup
      };
    });
  };

  const p6Normalized = normalizeRecords(p6Data.auditRecords || []);
  const p7Normalized = normalizeRecords(p7Data.auditRecords || []);

  const p6Metrics = computeScientificMetrics(p6Normalized);
  const p7Metrics = computeScientificMetrics(p7Normalized);

  const report = {
    recalculationDate: new Date().toISOString(),
    methodology: 'Standardized Phase 8 Scientific Evaluation Engine with strict biological separation',
    phase6: p6Metrics,
    phase7: p7Metrics
  };

  fs.writeFileSync(path.join(__dirname, 'historical_metrics_recalculated.json'), JSON.stringify(report, null, 2));
  console.log('Historical metrics recalculated and saved to scratch/historical_metrics_recalculated.json');
  console.log('Phase 6 Biological Accuracy (determinate):', p6Metrics.biologicalDiagnosticMetrics.diagnosticAccuracyOnDeterminate + '%');
  console.log('Phase 7 Biological Accuracy (determinate):', p7Metrics.biologicalDiagnosticMetrics.diagnosticAccuracyOnDeterminate + '%');
  console.log('Phase 6 Macro F1:', p6Metrics.biologicalDiagnosticMetrics.macroF1Score);
  console.log('Phase 7 Macro F1:', p7Metrics.biologicalDiagnosticMetrics.macroF1Score);
}

recalculate();
