const { ALL_CROP_PESTS } = require('../backend/data/pests');
const { UNIVERSAL_DISORDERS, PROBLEM_TYPES } = require('../backend/data/cropProtectionBase');
const { getProblemsForCrop, getProblemById, generateCropAdvisoryReport } = require('../backend/services/pesticideEngine');
const crops = require('../backend/data/crops');

console.log('================================================================');
console.log('🔬 AGROGUIDE SCIENTIFIC ACCURACY & PEST DATABASE AUDIT RUNNER');
console.log('================================================================\n');

let passCount = 0;
let failCount = 0;

function assert(cond, msg) {
  if (cond) {
    console.log(`✅ PASS: ${msg}`);
    passCount++;
  } else {
    console.error(`❌ FAIL: ${msg}`);
    failCount++;
  }
}

// 1. Audit Check: 75 crops coverage
console.log('--- 1. Scope and Crop Inventory Verification ---');
assert(crops.length === 75, `Crop catalog contains 75 crops (got ${crops.length})`);
const allCropKeys = Object.keys(ALL_CROP_PESTS);
assert(allCropKeys.length === 75, `ALL_CROP_PESTS contains entries for all 75 crops (got ${allCropKeys.length})`);

// 2. Problem Categorization and Schema Audit
console.log('\n--- 2. Scientific Problem Classification Audit ---');
const validProblemTypes = [
  'insect_pest', 'mite', 'nematode',
  'fungal_disease', 'oomycete_disease', 'bacterial_disease', 'phytoplasma_disease', 'viral_disease',
  'nutrient_deficiency', 'physiological_disorder'
];

const stats = {
  totalRecords: 0,
  byProblemType: {},
  byVerificationStatus: {},
  totalReferences: 0,
  uniqueInstitutions: new Set()
};

for (const [cropId, pestList] of Object.entries(ALL_CROP_PESTS)) {
  for (const pest of pestList) {
    stats.totalRecords++;
    stats.byProblemType[pest.problemType] = (stats.byProblemType[pest.problemType] || 0) + 1;
    stats.byVerificationStatus[pest.verificationStatus] = (stats.byVerificationStatus[pest.verificationStatus] || 0) + 1;

    // Schema assertions
    if (!validProblemTypes.includes(pest.problemType)) {
      assert(false, `Pest ${pest.id} has invalid problemType: ${pest.problemType}`);
    }
    if (!pest.scientificName || pest.scientificName.trim() === '') {
      assert(false, `Pest ${pest.id} missing scientificName`);
    }
    if (!pest.name?.en || !pest.name?.kn) {
      assert(false, `Pest ${pest.id} missing bilingual names`);
    }
    if (!pest.symptoms?.en || !pest.symptoms?.kn) {
      assert(false, `Pest ${pest.id} missing bilingual symptoms`);
    }
    if (!Array.isArray(pest.susceptibleGrowthStages) || pest.susceptibleGrowthStages.length === 0) {
      assert(false, `Pest ${pest.id} missing susceptibleGrowthStages`);
    }

    // Source references
    if (Array.isArray(pest.sourceReferences)) {
      for (const ref of pest.sourceReferences) {
        stats.totalReferences++;
        if (ref.institution) stats.uniqueInstitutions.add(ref.institution);
      }
    }
  }
}

// Add universal disorders to stats
for (const disorder of UNIVERSAL_DISORDERS) {
  stats.totalRecords++;
  stats.byProblemType[disorder.problemType] = (stats.byProblemType[disorder.problemType] || 0) + 1;
  stats.byVerificationStatus[disorder.verificationStatus] = (stats.byVerificationStatus[disorder.verificationStatus] || 0) + 1;
  if (Array.isArray(disorder.sourceReferences)) {
    for (const ref of disorder.sourceReferences) {
      stats.totalReferences++;
      if (ref.institution) stats.uniqueInstitutions.add(ref.institution);
    }
  }
}

assert(stats.totalRecords >= 114, `Total audited records >= 114 (actual: ${stats.totalRecords})`);
assert(stats.byProblemType['insect_pest'] > 50, `Insect pests audited: ${stats.byProblemType['insect_pest']}`);
assert(stats.byProblemType['fungal_disease'] > 20, `Fungal diseases audited: ${stats.byProblemType['fungal_disease']}`);
assert(stats.byProblemType['bacterial_disease'] >= 2, `Bacterial diseases audited: ${stats.byProblemType['bacterial_disease']}`);
assert(stats.byProblemType['phytoplasma_disease'] >= 1, `Phytoplasma diseases audited: ${stats.byProblemType['phytoplasma_disease']}`);
assert(stats.byProblemType['viral_disease'] >= 3, `Viral diseases audited: ${stats.byProblemType['viral_disease']}`);
assert(stats.byProblemType['mite'] >= 1, `Mites audited: ${stats.byProblemType['mite']}`);
assert(stats.byProblemType['nutrient_deficiency'] >= 2, `Nutrient deficiencies audited: ${stats.byProblemType['nutrient_deficiency']}`);
assert(stats.byProblemType['physiological_disorder'] >= 1, `Physiological disorders audited: ${stats.byProblemType['physiological_disorder']}`);

// 3. Strict Bengal Gram (Chickpea) Scientific Audit
console.log('\n--- 3. Bengal Gram (Chickpea) Strict Accuracy Audit ---');
const bgPests = ALL_CROP_PESTS['bengal_gram'];
assert(bgPests && bgPests.length === 9, `Bengal gram has exactly 9 comprehensive pest/disease profiles (got ${bgPests ? bgPests.length : 0})`);

const cutworm = bgPests.find(p => p.id === 'bengal_gram_cutworm');
assert(cutworm.problemType === 'insect_pest', 'Cutworm is insect_pest');
assert(cutworm.susceptibleGrowthStages.length === 1 && cutworm.susceptibleGrowthStages[0] === 'seedling', 'Cutworm is strictly seedling stage');

const termite = bgPests.find(p => p.id === 'bengal_gram_termite');
assert(termite.susceptibleGrowthStages.includes('seedling') && termite.susceptibleGrowthStages.includes('vegetative') && !termite.susceptibleGrowthStages.includes('maturity'), 'Termite is seedling & vegetative');

const podBorer = bgPests.find(p => p.id === 'bengal_gram_pod_borer');
assert(podBorer.scientificName === 'Helicoverpa armigera', 'Pod borer scientific name is Helicoverpa armigera');
assert(podBorer.susceptibleGrowthStages.join(',') === 'flowering,fruiting', 'Pod borer strictly spans reproductive stages: flowering, fruiting');

const semilooper = bgPests.find(p => p.id === 'bengal_gram_semilooper');
assert(semilooper.susceptibleGrowthStages.join(',') === 'vegetative', 'Semilooper strictly vegetative defoliator');

const fusarium = bgPests.find(p => p.id === 'bengal_gram_fusarium_wilt');
assert(fusarium.problemType === 'fungal_disease', 'Fusarium wilt is fungal_disease (NOT insect pest)');
assert(fusarium.susceptibleGrowthStages.join(',') === 'seedling,flowering,fruiting', 'Fusarium wilt is biphasic: seedling, flowering, fruiting');

const dryRootRot = bgPests.find(p => p.id === 'bengal_gram_dry_root_rot');
assert(dryRootRot.problemType === 'fungal_disease', 'Dry root rot is fungal_disease (NOT insect pest)');
assert(dryRootRot.susceptibleGrowthStages.join(',') === 'fruiting,maturity', 'Dry root rot manifests in fruiting, maturity (terminal drought/heat stress)');

const ascochyta = bgPests.find(p => p.id === 'bengal_gram_ascochyta');
assert(ascochyta.problemType === 'fungal_disease', 'Ascochyta blight is fungal_disease (NOT insect pest)');

// 4. Minor Millets Disentanglement Audit
console.log('\n--- 4. Minor Millets Disentanglement & Host Specificity Audit ---');
const foxtail = ALL_CROP_PESTS['foxtail_millet'][0];
const little = ALL_CROP_PESTS['little_millet'][0];
const barnyard = ALL_CROP_PESTS['barnyard_millet'][0];
const kodo = ALL_CROP_PESTS['kodo_millet'][0];

assert(foxtail.id === 'foxtail_millet_rust' && foxtail.scientificName === 'Uromyces setariae-italicae', 'Foxtail millet rust has distinct ID and scientific name');
assert(little.id === 'little_millet_shoot_fly' && little.scientificName === 'Atherigona pulla', 'Little millet shoot fly has distinct ID and scientific name (Atherigona pulla)');
assert(barnyard.id === 'barnyard_millet_shoot_fly' && barnyard.scientificName === 'Atherigona biseta', 'Barnyard millet shoot fly has distinct ID and scientific name (Atherigona biseta)');
assert(kodo.id === 'kodo_millet_head_smut' && kodo.scientificName === 'Sorosporium paspali-scrobiculati', 'Kodo millet head smut has distinct ID and scientific name (Sorosporium paspali-scrobiculati)');

const milletIds = new Set([foxtail.id, little.id, barnyard.id, kodo.id]);
assert(milletIds.size === 4, 'All four minor millets have unique, distinct problem IDs without aliasing');

// 5. CIBRC Pesticide Safety Verification
console.log('\n--- 5. Chemical Pesticide Safety Audit (CIBRC Standard) ---');
const coragen = podBorer.chemicalControl.find(c => c.activeIngredient.includes('Chlorantraniliprole'));
assert(coragen !== undefined, 'Chlorantraniliprole is present for chickpea pod borer');
assert(coragen.phi === 11, `Chlorantraniliprole chickpea PHI is 11 days (got ${coragen.phi})`);
assert(coragen.cibrcApproved === true, 'Chlorantraniliprole is CIBRC approved');

const emamectin = podBorer.chemicalControl.find(c => c.activeIngredient.includes('Emamectin'));
assert(emamectin !== undefined, 'Emamectin Benzoate is present for chickpea pod borer');
assert(emamectin.phi === 14, `Emamectin Benzoate chickpea PHI is 14 days (got ${emamectin.phi})`);

// 6. Advisory Engine & Bilingual Output Verification
console.log('\n--- 6. Advisory Engine & Bilingual Output Verification ---');
const advisoryEn = generateCropAdvisoryReport({
  cropId: 'bengal_gram',
  problemId: 'bengal_gram_pod_borer',
  growthStage: 'vegetative',
  severity: 'severe',
  farmingPreference: 'ipm_preferred',
  language: 'en'
});
assert(advisoryEn.success === true, 'Advisory report (EN) generated');
assert(advisoryEn.pestIdentification.problemType === 'insect_pest', 'Advisory reports problemType: insect_pest');

const advisoryKn = generateCropAdvisoryReport({
  cropId: 'bengal_gram',
  problemId: 'bengal_gram_fusarium_wilt',
  growthStage: 'seedling',
  severity: 'high',
  farmingPreference: 'organic_only',
  language: 'kn'
});
assert(advisoryKn.success === true, 'Advisory report (KN) generated for wilt');
assert(advisoryKn.pestIdentification.name.kn.includes('ಕಡಲೆ ಸೊರಗು ರೋಗ'), 'Kannada name for Fusarium wilt accurate');

console.log('\n================================================================');
console.log(`AUDIT SUMMARY: ${passCount} PASSED, ${failCount} FAILED`);
console.log('STATISTICS:');
console.log(`  Total Audited Problems: ${stats.totalRecords}`);
console.log('  Breakdown by Problem Type:');
for (const [k, v] of Object.entries(stats.byProblemType)) {
  console.log(`    - ${k}: ${v}`);
}
console.log('  Breakdown by Verification Status:');
for (const [k, v] of Object.entries(stats.byVerificationStatus)) {
  console.log(`    - ${k}: ${v}`);
}
console.log(`  Total Scientific Citations: ${stats.totalReferences}`);
console.log(`  Unique Reference Institutions: ${stats.uniqueInstitutions.size} (${Array.from(stats.uniqueInstitutions).join(', ')})`);
console.log('================================================================\n');

if (failCount > 0) process.exit(1);
