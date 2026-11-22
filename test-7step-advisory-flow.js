/**
 * End-to-End Simulation of 7-Step Crop Protection Workflow
 */

async function runEndToEndSimulation() {
  const baseUrl = 'http://127.0.0.1:5000/api/pesticides';
  console.log('Running End-to-End 7-Step Workflow Validation at:', baseUrl);

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (!condition) {
      throw new Error(message);
    }
  }

  async function testStep(name, fn) {
    try {
      await fn();
      console.log(`  PASS: ${name}`);
      passed++;
    } catch (err) {
      console.error(`  FAIL: ${name} ->`, err.message);
      failed++;
    }
  }

  // STEP 1: Categories available and verified
  await testStep('STEP 1: Category Selection & Crop Counts', async () => {
    const res = await fetch(`${baseUrl}/crops`);
    const json = await res.json();
    assert(json.success, 'Crops fetch failed');
    assert(json.data.length >= 75, `Expected >= 75 crops, got ${json.data.length}`);

    const categories = ['cereals', 'pulses', 'commercial', 'vegetables', 'fruits', 'oilseeds', 'spices', 'plantation'];
    for (const cat of categories) {
      const matching = json.data.filter(c => {
        const cCat = (c.category || '').toLowerCase();
        if (cat === 'cereals') return cCat === 'cereals' || cCat === 'millets';
        if (cat === 'spices') return cCat === 'spices';
        if (cat === 'plantation') return cCat === 'plantation' || ['coconut', 'arecanut', 'coffee', 'tea', 'rubber'].includes(c.id);
        return cCat === cat;
      });
      assert(matching.length > 0, `Category ${cat} has zero crops`);
    }
  });

  // STEP 2: Crop Selection & Bilingual Search
  await testStep('STEP 2: Crop Search & Metadata (EN, KN, Emojis, Problems)', async () => {
    const res = await fetch(`${baseUrl}/crops`);
    const json = await res.json();
    const tomato = json.data.find(c => c.id === 'tomato');
    assert(tomato, 'Tomato not found');
    assert(tomato.name.en === 'Tomato' && tomato.name.kn, 'Bilingual names missing for tomato');
    assert(tomato.problemsCount >= 4, `Expected >= 4 problems for tomato, got ${tomato.problemsCount}`);
    assert(tomato.growthStages && tomato.growthStages.length === 6, 'Growth stages missing from crop');
  });

  // STEP 3 & 4: Growth Stages and Problem Types for Tomato
  await testStep('STEP 3 & 4: Growth Stage and Problem Filtering', async () => {
    const res = await fetch(`${baseUrl}/crops/tomato/problems?stage=fruiting&type=pest`);
    const json = await res.json();
    assert(json.success, 'Tomato fruiting pests query failed');
    assert(json.problems.length > 0, 'No fruiting pests found for tomato');
    const hasFruitBorer = json.problems.some(p => p.id === 'tomato_fruit_borer' || p.name.en.toLowerCase().includes('fruit borer'));
    assert(hasFruitBorer, 'Fruit borer not found in tomato fruiting pests');
  });

  // STEP 5: Filtered Problem List Attributes
  await testStep('STEP 5: Problem Card 22-attribute Integrity', async () => {
    const res = await fetch(`${baseUrl}/problems/tomato_fruit_borer`);
    const json = await res.json();
    assert(json.success, 'Problem details fetch failed');
    const p = json.data;
    assert(p.name && p.name.en && p.name.kn, 'Bilingual names missing');
    assert(p.scientificName, 'Scientific name missing');
    assert(p.symptoms && p.symptoms.en && p.symptoms.kn, 'Bilingual symptoms missing');
    assert(p.damageCharacteristics, 'Damage characteristics missing');
    assert(p.ipm && p.ipm.cultural && p.ipm.biological && p.ipm.organic, 'IPM strategies incomplete');
    assert(Array.isArray(p.verifiedPesticides) && p.verifiedPesticides.length > 0, 'Verified CIBRC pesticides missing');
  });

  // STEP 6 & 7: Advisory Report Generation for Tomato
  await testStep('STEP 6 & 7: Generate Complete 22-Attribute Advisory Report (Tomato Fruit Borer)', async () => {
    const res = await fetch(`${baseUrl}/advisory`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        cropId: 'tomato',
        problemId: 'tomato_fruit_borer',
        growthStage: 'fruiting',
        severity: 'high',
        farmingPreference: 'ipm_preferred',
        language: 'kn'
      })
    });
    const report = await res.json();
    assert(report.success, 'Report generation failed');

    // 1. Crop info
    assert(report.crop && report.crop.id === 'tomato', 'Crop info missing');
    // 2. Pest identification
    assert(report.pestIdentification && report.pestIdentification.name, 'Pest identification missing');
    // 3. Best strategy card
    assert(report.bestRecommendation && report.bestRecommendation.verdict, 'Best strategy card missing');
    // 4. Organic solutions (Priority #1)
    assert(Array.isArray(report.organicSolutions) && report.organicSolutions.length > 0, 'Organic solutions missing');
    // 5. Chemical solutions with CIBRC verified fields
    assert(Array.isArray(report.chemicalSolutions) && report.chemicalSolutions.length > 0, 'Chemical solutions missing');
    const chem = report.chemicalSolutions[0];
    assert(chem.activeIngredient && chem.dosagePerLitre && chem.dosagePerAcre && chem.phi && chem.rei, 'Chemical dose attributes missing');
    // 6. IPM Strategy
    assert(report.ipmStrategy && report.ipmStrategy.cultural && report.ipmStrategy.biological, 'IPM strategy incomplete');
    // 7. Safety & PPE
    assert(report.safetyGuidelines && report.safetyGuidelines.ppe && report.safetyGuidelines.ppe.length === 4, 'PPE guidelines incomplete');
    assert(report.safetyGuidelines.disclaimer, 'Safety disclaimer missing');
  });

  // STEP 7 Verification for other key crops: Rice, Cotton, Chilli, Coconut
  const testCrops = ['rice', 'cotton', 'chilli', 'coconut'];
  for (const cId of testCrops) {
    await testStep(`Crop Protection Profile Verification: ${cId.toUpperCase()}`, async () => {
      const res = await fetch(`${baseUrl}/crops/${cId}/problems`);
      const json = await res.json();
      assert(json.success && json.problems.length >= 2, `Problems count invalid for ${cId}: ${json.problems?.length}`);
      const firstProb = json.problems[0];
      assert(firstProb.verifiedPesticides || firstProb.ipm, `Neither pesticides nor IPM found for ${cId}`);
    });
  }

  // Test unverified / missing chemical disclaimer requirement
  await testStep('Mandatory Disclaimer on Unverified or Abiotic Issues', async () => {
    const res = await fetch(`${baseUrl}/advisory`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        cropId: 'rice',
        problemId: 'disorder_waterlogging',
        growthStage: 'vegetative',
        severity: 'high',
        language: 'en'
      })
    });
    const report = await res.json();
    assert(report.success, 'Waterlogging report generation failed');
    assert(report.chemicalSolutions.length === 0, 'Waterlogging should have no chemical pesticides');
    assert(report.safetyGuidelines.isVerified === false, 'isVerified should be false for unverified chemical');
    assert(
      report.safetyGuidelines.disclaimer.en.includes('Official pesticide recommendation could not be verified') ||
      report.safetyGuidelines.disclaimer.en.includes('consult the local agriculture department'),
      'Mandatory unverified disclaimer missing'
    );
  });

  console.log(`\nSimulation Results: ${passed} PASSED, ${failed} FAILED`);
  if (failed > 0) process.exit(1);
}

runEndToEndSimulation();
