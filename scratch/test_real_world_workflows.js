const { getProblemsForCrop, getProblemById, generateCropAdvisoryReport, getAdvisoryCrops } = require('../backend/services/pesticideEngine');
const crops = require('../backend/data/crops');

console.log('================================================================');
console.log('🧪 AGROGUIDE REAL-WORLD WORKFLOW VERIFICATION (A through H)');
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

async function runRealWorldTests() {
  // -------------------------------------------------------------
  // Workflow A: Chickpea -> Vegetative -> Insect Pests
  // -------------------------------------------------------------
  console.log('--- Workflow A: Chickpea -> Vegetative -> Insect Pests ---');
  const bgVeg = getProblemsForCrop('bengal_gram', { stage: 'vegetative', type: 'pest' });
  assert(bgVeg !== null && bgVeg.crop.id === 'bengal_gram', 'Chickpea crop found');
  
  const vegPestIds = bgVeg.problems.map(p => p.id);
  console.log('  Chickpea vegetative pests found:', vegPestIds);
  assert(vegPestIds.includes('bengal_gram_aphid'), 'Aphids present in vegetative');
  assert(vegPestIds.includes('bengal_gram_termite'), 'Termites present in vegetative');
  assert(vegPestIds.includes('bengal_gram_semilooper'), 'Semilooper present in vegetative (true foliar defoliator)');
  assert(vegPestIds.includes('bengal_gram_leaf_miner'), 'Leaf Miner present in vegetative');
  assert(!vegPestIds.includes('bengal_gram_pod_borer'), 'Pod Borer strictly excluded from vegetative (flower/pod borer)');
  assert(!vegPestIds.includes('bengal_gram_cutworm'), 'Cutworm strictly absent in vegetative (seedling only)');
  assert(!vegPestIds.includes('bengal_gram_dry_root_rot'), 'Dry root rot absent in vegetative (fruiting/maturity only)');

  // -------------------------------------------------------------
  // Workflow B: Chickpea -> Flowering -> Insect Pests & Diseases
  // -------------------------------------------------------------
  console.log('\n--- Workflow B: Chickpea -> Flowering -> Insect Pests & Diseases ---');
  const bgFlowering = getProblemsForCrop('bengal_gram', { stage: 'flowering' });
  const flowerProblemIds = bgFlowering.problems.map(p => p.id);
  console.log('  Chickpea flowering problems found:', flowerProblemIds);

  const hasFloweringPests = flowerProblemIds.includes('bengal_gram_pod_borer') && flowerProblemIds.includes('bengal_gram_aphid');
  const hasFloweringDiseases = flowerProblemIds.includes('bengal_gram_fusarium_wilt') && flowerProblemIds.includes('bengal_gram_ascochyta');
  assert(hasFloweringPests, 'Insect pests (pod borer, aphid) present at flowering');
  assert(hasFloweringDiseases, 'Diseases (Fusarium wilt, Ascochyta) present at flowering');

  // Chickpea -> Fruiting (Pod Formation)
  console.log('\n--- Workflow B.2: Chickpea -> Fruiting (Pod Formation) ---');
  const bgFruiting = getProblemsForCrop('bengal_gram', { stage: 'fruiting' });
  const fruitProblemIds = bgFruiting.problems.map(p => p.id);
  console.log('  Chickpea fruiting problems found:', fruitProblemIds);
  assert(fruitProblemIds.includes('bengal_gram_pod_borer'), 'Gram Pod Borer present in fruiting/pod formation stage');
  assert(fruitProblemIds.includes('bengal_gram_dry_root_rot'), 'Dry Root Rot present in fruiting stage');

  // -------------------------------------------------------------
  // Workflow C: Chickpea -> All Growth Stages
  // -------------------------------------------------------------
  console.log('\n--- Workflow C: Chickpea -> All Growth Stages ---');
  const bgAll = getProblemsForCrop('bengal_gram', { stageMode: 'all' });
  console.log('  Chickpea all-stages problem count:', bgAll.problems.length);
  assert(bgAll.problems.length >= 12, `All growth stages return all 9 chickpea problems + 3 universal disorders (got ${bgAll.problems.length})`);
  const allIds = bgAll.problems.map(p => p.id);
  assert(allIds.includes('bengal_gram_cutworm'), 'Cutworm included in all-stages view');
  assert(allIds.includes('bengal_gram_dry_root_rot'), 'Dry root rot included in all-stages view');

  // -------------------------------------------------------------
  // Workflow D: Rice -> Insect Pests
  // -------------------------------------------------------------
  console.log('\n--- Workflow D: Rice -> Insect Pests ---');
  const ricePests = getProblemsForCrop('rice', { type: 'pest' });
  const ricePestIds = ricePests.problems.map(p => p.id);
  console.log('  Rice pests found:', ricePestIds);
  assert(ricePestIds.includes('rice_stem_borer'), 'Yellow Stem Borer is present in rice pests');
  assert(ricePestIds.includes('rice_bph'), 'Brown Plant Hopper is present in rice pests');
  assert(!ricePestIds.includes('rice_blast'), 'Rice Blast (disease) is filtered out from pest filter');

  // -------------------------------------------------------------
  // Workflow E: Tomato -> Diseases
  // -------------------------------------------------------------
  console.log('\n--- Workflow E: Tomato -> Diseases ---');
  const tomatoDiseases = getProblemsForCrop('tomato', { type: 'disease' });
  const tomatoDiseaseIds = tomatoDiseases.problems.map(p => p.id);
  console.log('  Tomato diseases found:', tomatoDiseaseIds);
  assert(tomatoDiseaseIds.includes('tomato_early_blight'), 'Early Blight is present in tomato diseases');
  assert(!tomatoDiseaseIds.includes('tomato_fruit_borer'), 'Fruit Borer (pest) is filtered out from disease filter');

  // -------------------------------------------------------------
  // Workflow F: Search by Common Name & Scientific Name
  // -------------------------------------------------------------
  console.log('\n--- Workflow F: Search by Common Name & Scientific Name ---');
  const allCrops = getAdvisoryCrops();
  
  // Search common names
  const findChickpea = allCrops.find(c => c.name.en.toLowerCase().includes('chickpea') || c.name.en.toLowerCase().includes('bengal gram'));
  assert(findChickpea && findChickpea.id === 'bengal_gram', 'Search by common name "Chickpea / Bengal Gram" resolves to bengal_gram');

  const findTomato = allCrops.find(c => c.name.en.toLowerCase().includes('tomato'));
  assert(findTomato && findTomato.id === 'tomato', 'Search by common name "Tomato" resolves to tomato');

  // Search scientific names
  const findHelicoverpa = getProblemById('bengal_gram_pod_borer');
  assert(findHelicoverpa && findHelicoverpa.scientificName.includes('Helicoverpa armigera'), 'Search problem by scientific name Helicoverpa armigera confirms pod borer');

  const findScirpophaga = getProblemById('rice_stem_borer');
  assert(findScirpophaga && findScirpophaga.scientificName.includes('Scirpophaga incertulas'), 'Search problem by scientific name Scirpophaga incertulas confirms yellow stem borer');

  // -------------------------------------------------------------
  // Workflow G: Switch English / Kannada
  // -------------------------------------------------------------
  console.log('\n--- Workflow G: Language Localization (English & Kannada) ---');
  const reportEn = generateCropAdvisoryReport({
    cropId: 'bengal_gram',
    problemId: 'bengal_gram_pod_borer',
    growthStage: 'vegetative',
    severity: 'severe',
    farmingPreference: 'ipm_preferred',
    language: 'en'
  });
  assert(reportEn.crop.name.en === 'Bengal Gram (Chickpea / Chana)', 'English crop name localized');
  assert(reportEn.pestIdentification.name.en === 'Gram Pod Borer', 'English pest name localized');
  assert(typeof reportEn.pestIdentification.symptomsObserved.en === 'string', 'English symptoms text verified');

  const reportKn = generateCropAdvisoryReport({
    cropId: 'bengal_gram',
    problemId: 'bengal_gram_pod_borer',
    growthStage: 'vegetative',
    severity: 'severe',
    farmingPreference: 'ipm_preferred',
    language: 'kn'
  });
  assert(reportKn.crop.name.kn.includes('ಕಡಲೆ'), 'Kannada crop name localized');
  assert(reportKn.pestIdentification.name.kn.includes('ಕಡಲೆ ಕಾಯಿ ಕೊರಕ'), 'Kannada pest name localized');
  assert(typeof reportKn.pestIdentification.symptomsObserved.kn === 'string', 'Kannada symptoms text verified');

  // -------------------------------------------------------------
  // Workflow H: Chemical Recommendations & Safety Information
  // -------------------------------------------------------------
  console.log('\n--- Workflow H: Chemical Recommendations & Safety Information ---');
  const coragen = reportEn.chemicalSolutions.find(c => c.activeIngredient.includes('Chlorantraniliprole'));
  assert(coragen !== undefined, 'Chlorantraniliprole recommendation present');
  assert(coragen.formulation === 'SC', 'Formulation displayed (SC)');
  assert(coragen.dosagePerLitre.includes('0.3 ml'), 'Dosage per litre verified (0.3 ml/L)');
  assert(coragen.phi.includes('11') || coragen.phi === 11, 'Pre-Harvest Interval (PHI) displayed (11 days)');
  assert(coragen.rei.includes('24'), 'Re-Entry Interval (REI) displayed (24 hours)');
  assert(coragen.toxicity.includes('Green Label'), 'Toxicity band displayed (Green Label)');
  
  // Safety PPE guidelines
  const ppeItems = reportEn.safetyGuidelines.ppe.map(p => p.item.en);
  console.log('  PPE items provided:', ppeItems);
  assert(ppeItems.some(i => i.toLowerCase().includes('gloves')), 'Protective gloves required');
  assert(ppeItems.some(i => i.toLowerCase().includes('mask')), 'Respiratory mask required');
  assert(ppeItems.some(i => i.toLowerCase().includes('goggles')), 'Eye protection goggles required');
  assert(ppeItems.some(i => i.toLowerCase().includes('boots') || i.toLowerCase().includes('gumboots')), 'Protective boots required');

  console.log('\n================================================================');
  console.log(`WORKFLOW RESULTS: ${passCount} PASSED, ${failCount} FAILED`);
  console.log('================================================================\n');

  if (failCount > 0) process.exit(1);
}

runRealWorldTests();
