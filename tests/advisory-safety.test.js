const assert = require('assert');
const crops = require('../backend/data/crops');
const { getAdvisoryCrops } = require('../backend/services/pesticideEngine');
const { evaluateSprayingAdvisory } = require('../backend/services/sprayingAdvisoryService');
const { invokeApp } = require('./fixtures/mockRequest');

async function run() {
  console.log('=== AgroGuide Consolidated Advisory & PPQS Safety Tests ===');

  // 1. All 75 crops present in EN & KN
  const advisoryCrops = getAdvisoryCrops();
  assert.strictEqual(advisoryCrops.length, crops.length);
  assert.strictEqual(advisoryCrops.length, 75);
  for (const c of advisoryCrops) {
    assert.ok(c.name?.en && c.name?.kn, `Missing EN/KN name for ${c.id}`);
  }
  console.log('PASS: 1. All 75 crops present in EN & KN.');

  // 2. PDF-audited exact matches across multiple crop groups
  const groupTests = [
    { cropId: 'bengal_gram', pestId: 'bengal_gram_pod_borer', label: 'Pulses (Chickpea Pod Borer)' },
    { cropId: 'rice', pestId: 'rice_stem_borer', label: 'Cereals (Rice Stem Borer)' },
    { cropId: 'cotton', pestId: 'cotton_pink_bollworm', label: 'Commercial (Cotton Pink Bollworm)' },
    { cropId: 'tomato', pestId: 'tomato_fruit_borer', label: 'Vegetables (Tomato Fruit Borer)' },
    { cropId: 'chilli', pestId: 'chilli_thrips', label: 'Spices (Chilli Thrips)' },
    { cropId: 'groundnut', pestId: 'groundnut_tikka_leaf_spot', label: 'Oilseeds (Groundnut Tikka)' }
  ];

  for (const gt of groupTests) {
    const res = evaluateSprayingAdvisory({ cropId: gt.cropId, pestId: gt.pestId, intendedUse: 'standing_crop' });
    assert.strictEqual(res.labelLookup.status, 'VERIFIED_MATCH', `Expected VERIFIED_MATCH for ${gt.label}`);
    const first = res.labelLookup.matches[0];
    assert.ok(first.sourceUrl.includes('ppqs.gov.in/sites/default/files/'));
    assert.ok(first.sourceSection.includes('Page'));
    assert.ok(first.reviewDate);
    assert.ok(first.labelDirections?.en && first.precautions?.en && first.waitingPeriod?.en);
  }
  console.log('PASS: 2. PDF-audited exact matches verified across 6 crop groups with direct PDF URL + page.');

  // 3. Exact pack comparison vs wrong formulation
  const exactPack = evaluateSprayingAdvisory({
    cropId: 'bengal_gram',
    pestId: 'bengal_gram_pod_borer',
    intendedUse: 'standing_crop',
    packDetails: { activeIngredient: 'Chlorantraniliprole', concentration: '18.50%', formulation: 'SC' }
  });
  assert.strictEqual(exactPack.labelLookup.status, 'VERIFIED_MATCH');
  assert.strictEqual(exactPack.labelLookup.matches.length, 1);

  const wrongPack = evaluateSprayingAdvisory({
    cropId: 'bengal_gram',
    pestId: 'bengal_gram_pod_borer',
    intendedUse: 'standing_crop',
    packDetails: { activeIngredient: 'Chlorantraniliprole', concentration: '18.50%', formulation: 'EC' }
  });
  assert.strictEqual(wrongPack.labelLookup.status, 'NO_VERIFIED_MATCH');
  assert.ok(wrongPack.labelLookup.message.en.includes('No verified spray option for this selection'));
  console.log('PASS: 3. Exact pack match & wrong-formulation rejection verified.');

  // 4. Unsupported target, uncertain pest, and stored-grain separation
  const unsupported = evaluateSprayingAdvisory({ cropId: 'cotton', pestId: 'cotton_bacterial_blight', intendedUse: 'standing_crop' });
  assert.strictEqual(unsupported.labelLookup.status, 'NO_VERIFIED_MATCH');

  const uncertain = evaluateSprayingAdvisory({ cropId: 'bengal_gram', pestId: 'uncertain', intendedUse: 'standing_crop' });
  assert.strictEqual(uncertain.labelLookup.status, 'UNCERTAIN_NO_LABEL');

  const stored = evaluateSprayingAdvisory({ cropId: 'bengal_gram', pestId: 'bengal_gram_pod_borer', intendedUse: 'stored_grain' });
  assert.strictEqual(stored.labelLookup.status, 'NO_VERIFIED_MATCH');
  assert.strictEqual(stored.labelLookup.matches.length, 0);
  console.log('PASS: 4. Unsupported target, uncertain pest, and stored-grain separation verified.');

  // 5. HTTP endpoint check
  const httpRes = await invokeApp('POST', '/api/pesticides/spraying-advisory', {
    cropId: 'bengal_gram',
    pestId: 'bengal_gram_pod_borer',
    intendedUse: 'standing_crop'
  });
  assert.strictEqual(httpRes.status, 200);
  assert.strictEqual(httpRes.data.labelLookup.status, 'VERIFIED_MATCH');
  console.log('PASS: 5. POST /api/pesticides/spraying-advisory HTTP 200 verified.');
}

run().catch((err) => {
  console.error('Advisory safety test failed:', err);
  process.exit(1);
});
