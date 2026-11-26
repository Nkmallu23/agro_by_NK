/**
 * Comprehensive Verification Script for AgroGuide Crop Insect Pest Analysis & Advisory System
 * Tests:
 * 1. Bengal Gram vegetative stage fix
 * 2. All 75 crops pest database completeness
 * 3. Growth stage filtering and stageMode ('current' vs 'all')
 * 4. Pests across all categories (cereals, millets, pulses, oilseeds, commercial, vegetables, fruits, spices)
 * 5. Scientific names, CIBRC chemical active ingredients, IPM strategies, bilingual names
 * 6. 22-attribute Advisory report generation
 * 7. Live HTTP API endpoints on port 5000
 */

const { ALL_CROP_PESTS, getCropPests } = require('../backend/data/pests');
const { getAdvisoryCrops, getProblemsForCrop, getProblemById, generateCropAdvisoryReport } = require('../backend/services/pesticideEngine');
const crops = require('../backend/data/crops');

async function runAudit() {
  console.log('====================================================');
  console.log('🌾 AGROGUIDE PEST & DISEASE DATABASE COMPREHENSIVE AUDIT');
  console.log('====================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`✅ PASS: ${message}`);
      passed++;
    } else {
      console.error(`❌ FAIL: ${message}`);
      failed++;
    }
  }

  // 1. Bengal Gram Vegetative Stage Fix Verification
  console.log('--- 1. Testing Bengal Gram Vegetative Stage ---');
  const bgVeg = getProblemsForCrop('bengal_gram', { stage: 'vegetative' });
  assert(bgVeg !== null, 'Bengal Gram crop is found');
  assert(bgVeg.problems.length >= 6, `Bengal Gram vegetative stage returns ${bgVeg.problems.length} problems (expected >= 6)`);

  const bgFlowering = getProblemsForCrop('bengal_gram', { stage: 'flowering' });
  const podBorer = bgFlowering.problems.find(p => p.id === 'bengal_gram_pod_borer');
  assert(podBorer !== undefined, 'Gram Pod Borer is present in reproductive flowering & fruiting stages');
  assert(podBorer && podBorer.scientificName === 'Helicoverpa armigera', 'Gram Pod Borer has scientific name Helicoverpa armigera');
  assert(podBorer && podBorer.growthStages.includes('flowering'), 'Gram Pod Borer lists flowering in growthStages');
  assert(podBorer && podBorer.name.kn === 'ಕಡಲೆ ಕಾಯಿ ಕೊರಕ ಹುಳು', 'Gram Pod Borer has correct Kannada name');

  // Verify vegetative stage excludes pod borer
  const vegPodBorer = bgVeg.problems.find(p => p.id === 'bengal_gram_pod_borer');
  assert(vegPodBorer === undefined, 'Gram Pod Borer excluded from vegetative stage without flower/pod feeding cues');

  const bgSeedling = getProblemsForCrop('bengal_gram', { stage: 'seedling' });
  const cutworm = bgSeedling.problems.find(p => p.id === 'bengal_gram_cutworm');
  assert(cutworm !== undefined, 'Cutworm is present in seedling stage (strictly seedling damage)');

  const aphids = bgVeg.problems.find(p => p.id === 'bengal_gram_aphid');
  assert(aphids !== undefined, 'Aphids are present in vegetative stage');

  const termites = bgVeg.problems.find(p => p.id === 'bengal_gram_termite');
  assert(termites !== undefined, 'Termites are present in vegetative stage');

  // Check stageMode: 'all'
  const bgAll = getProblemsForCrop('bengal_gram', { stageMode: 'all' });
  assert(bgAll.problems.length >= 9, `All stages return ${bgAll.problems.length} problems`);

  // 2. All 75 Crops Verification
  console.log('\n--- 2. Testing All 75 Crops Coverage ---');
  assert(crops.length === 75, `Total crops in database is exactly 75 (got ${crops.length})`);
  assert(Object.keys(ALL_CROP_PESTS).length === 75, `ALL_CROP_PESTS covers exactly 75 crops (got ${Object.keys(ALL_CROP_PESTS).length})`);

  let cropsWithPests = 0;
  crops.forEach(c => {
    const p = getProblemsForCrop(c.id);
    if (p && p.problems.length >= 3) {
      cropsWithPests++;
    } else {
      console.warn(`Crop ${c.id} has only ${p ? p.problems.length : 0} problems`);
    }
  });
  assert(cropsWithPests === 75, `All 75 crops have at least 3 verified pest/disease entries (got ${cropsWithPests}/75)`);

  // 3. Category Distribution Verification
  console.log('\n--- 3. Testing Category Representation ---');
  const categories = ['cereals', 'millets', 'pulses', 'oilseeds', 'commercial', 'vegetables', 'fruits', 'spices'];
  categories.forEach(cat => {
    const catCrops = crops.filter(c => c.category === cat);
    assert(catCrops.length > 0, `Category '${cat}' has ${catCrops.length} crops`);
  });

  // 4. Detailed Scientific Attributes Verification
  console.log('\n--- 4. Testing 18-22 Attribute Scientific Profiles ---');
  const testPests = [
    { crop: 'rice', id: 'rice_stem_borer', sci: 'Scirpophaga incertulas' },
    { crop: 'cotton', id: 'cotton_pink_bollworm', sci: 'Pectinophora gossypiella' },
    { crop: 'tomato', id: 'tomato_early_blight', sci: 'Alternaria solani' },
    { crop: 'groundnut', id: 'groundnut_tobacco_caterpillar', sci: 'Spodoptera litura' },
    { crop: 'mango', id: 'mango_hopper', sci: 'Idioscopus clypealis / I. nitidulus' },
    { crop: 'turmeric', id: 'turmeric_rhizome_rot', sci: 'Pythium aphanidermatum' }
  ];

  testPests.forEach(t => {
    const prob = getProblemById(t.id);
    assert(prob !== null, `Problem ${t.id} found via getProblemById`);
    assert(prob && prob.scientificName === t.sci, `Problem ${t.id} scientific name matches ${t.sci}`);
    assert(prob && prob.name && prob.name.en && prob.name.kn, `Problem ${t.id} has English and Kannada names`);
    assert(prob && prob.symptoms && prob.symptoms.en && prob.symptoms.kn, `Problem ${t.id} has bilingual symptoms`);
    assert(prob && (prob.verifiedPesticides?.length > 0 || prob.chemicalControl?.length > 0), `Problem ${t.id} has verified chemical recommendations`);
  });

  // 5. Advisory Report Generation Verification
  console.log('\n--- 5. Testing Advisory Report Synthesis ---');
  const report = generateCropAdvisoryReport({
    cropId: 'bengal_gram',
    problemId: 'bengal_gram_pod_borer',
    growthStage: 'vegetative',
    severity: 'severe',
    farmingPreference: 'ipm_preferred',
    language: 'kn'
  });

  assert(report.success === true, 'Advisory report generated successfully');
  assert(report.crop.id === 'bengal_gram', 'Report crop is bengal_gram');
  assert(report.pestIdentification.id === 'bengal_gram_pod_borer', 'Report pest is bengal_gram_pod_borer');
  assert(report.bestRecommendation !== undefined, 'Report has bestRecommendation');
  assert(report.bestRecommendation.badge === 'IPM_EMERGENCY', `High severity triggers IPM_EMERGENCY badge (got ${report.bestRecommendation.badge})`);
  assert(report.organicSolutions.length > 0, 'Report includes organic solutions priority');
  assert(report.chemicalSolutions.length > 0, 'Report includes CIBRC verified chemical solution');

  // 6. Live HTTP API Verification
  console.log('\n--- 6. Testing Live Backend HTTP Endpoints ---');
  try {
    const httpCrops = await fetch('http://127.0.0.1:5000/api/pesticides/crops').then(r => r.json());
    assert(httpCrops.success === true && httpCrops.count === 75, `GET /api/pesticides/crops returns 75 crops (got ${httpCrops.count})`);

    const httpBgVeg = await fetch('http://127.0.0.1:5000/api/pesticides/crops/bengal_gram/problems?stage=vegetative').then(r => r.json());
    assert(httpBgVeg.success === true, 'GET /api/pesticides/crops/bengal_gram/problems?stage=vegetative returns success: true');
    assert(httpBgVeg.count >= 6, `HTTP Bengal Gram vegetative returned ${httpBgVeg.count} problems`);

    const httpBgAll = await fetch('http://127.0.0.1:5000/api/pesticides/crops/bengal_gram/problems?stageMode=all').then(r => r.json());
    assert(httpBgAll.success === true, 'GET /api/pesticides/crops/bengal_gram/problems?stageMode=all returns success: true');
    assert(httpBgAll.count >= 9, `HTTP Bengal Gram stageMode=all returned ${httpBgAll.count} problems`);

    const httpProb = await fetch('http://127.0.0.1:5000/api/pesticides/problems/bengal_gram_pod_borer').then(r => r.json());
    assert(httpProb.success === true && httpProb.data.id === 'bengal_gram_pod_borer', 'GET /api/pesticides/problems/bengal_gram_pod_borer returns single problem profile');

    const httpReport = await fetch('http://127.0.0.1:5000/api/pesticides/advisory', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        cropId: 'bengal_gram',
        problemId: 'bengal_gram_pod_borer',
        growthStage: 'vegetative',
        severity: 'severe',
        farmingPreference: 'ipm_preferred',
        language: 'en'
      })
    }).then(r => r.json());
    assert(httpReport.success === true, 'POST /api/pesticides/advisory returns success: true');
    assert(httpReport.pestIdentification.scientificName === 'Helicoverpa armigera', 'POST advisory confirms Helicoverpa armigera');
  } catch (err) {
    assert(false, `HTTP request failed: ${err.message}`);
  }

  console.log('\n====================================================');
  console.log(`TOTAL AUDIT RESULTS: ${passed} PASSED, ${failed} FAILED`);
  console.log('====================================================');

  if (failed > 0) {
    process.exit(1);
  }
}

runAudit();
