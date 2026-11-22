/**
 * Test Crop Protection & Pest Management API Endpoints
 */

async function runTests() {
  const baseUrl = 'http://127.0.0.1:5000/api/pesticides';
  console.log('Testing Crop Protection API Endpoints at:', baseUrl);

  let passed = 0;
  let failed = 0;

  async function test(name, fn) {
    try {
      await fn();
      console.log(`  PASS: ${name}`);
      passed++;
    } catch (err) {
      console.error(`  FAIL: ${name} ->`, err.message);
      failed++;
    }
  }

  // 1. GET /crops
  await test('GET /api/pesticides/crops returns all 75+ crops with problemsCount', async () => {
    const res = await fetch(`${baseUrl}/crops`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data.success) throw new Error('success is false');
    if (!Array.isArray(data.data) || data.data.length < 75) {
      throw new Error(`Expected at least 75 crops, got ${data.data?.length}`);
    }
    const sample = data.data.find(c => c.id === 'rice');
    if (!sample || !sample.problemsCount || sample.problemsCount < 3) {
      throw new Error(`Rice problemsCount invalid: ${sample?.problemsCount}`);
    }
  });

  // 2. GET /crops/:cropId/problems
  await test('GET /api/pesticides/crops/rice/problems returns rice problems', async () => {
    const res = await fetch(`${baseUrl}/crops/rice/problems`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data.success) throw new Error('success is false');
    if (!Array.isArray(data.problems) || data.problems.length === 0) {
      throw new Error('No problems returned for rice');
    }
    const hasStemBorer = data.problems.some(p => p.id === 'rice_stem_borer');
    if (!hasStemBorer) throw new Error('rice_stem_borer not found in rice problems');
  });

  // 3. GET /crops/:cropId/problems with stage and type filters
  await test('GET /api/pesticides/crops/rice/problems?stage=vegetative&type=pest works', async () => {
    const res = await fetch(`${baseUrl}/crops/rice/problems?stage=vegetative&type=pest`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data.success) throw new Error('success is false');
    for (const p of data.problems) {
      if (p.type !== 'pest') throw new Error(`Expected type pest, got ${p.type}`);
      if (p.growthStages && !p.growthStages.includes('vegetative')) {
        throw new Error(`Problem ${p.id} does not contain vegetative stage`);
      }
    }
  });

  // 4. GET /crops/:cropId/pests
  await test('GET /api/pesticides/crops/tomato/pests returns insect pests & mites', async () => {
    const res = await fetch(`${baseUrl}/crops/tomato/pests`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data.success) throw new Error('success is false');
    if (data.problems.length === 0) throw new Error('No tomato pests returned');
    for (const p of data.problems) {
      if (p.type !== 'pest' && p.type !== 'mite') {
        throw new Error(`Invalid type in pests: ${p.type}`);
      }
    }
  });

  // 5. GET /crops/:cropId/diseases
  await test('GET /api/pesticides/crops/tomato/diseases returns plant diseases', async () => {
    const res = await fetch(`${baseUrl}/crops/tomato/diseases`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data.success) throw new Error('success is false');
    if (data.problems.length === 0) throw new Error('No tomato diseases returned');
    for (const p of data.problems) {
      if (p.type !== 'disease') throw new Error(`Invalid type in diseases: ${p.type}`);
    }
  });

  // 6. GET /problems/:problemId
  await test('GET /api/pesticides/problems/rice_stem_borer returns full profile', async () => {
    const res = await fetch(`${baseUrl}/problems/rice_stem_borer`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data.success || !data.data) throw new Error('problem data missing');
    if (!data.data.verifiedPesticides || data.data.verifiedPesticides.length === 0) {
      throw new Error('verifiedPesticides missing for rice_stem_borer');
    }
    if (!data.data.ipm) throw new Error('ipm data missing for rice_stem_borer');
  });

  // 7. POST /advisory generates full 22-attribute report
  await test('POST /api/pesticides/advisory generates verified 22-attribute report', async () => {
    const res = await fetch(`${baseUrl}/advisory`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        cropId: 'rice',
        problemId: 'rice_stem_borer',
        growthStage: 'vegetative',
        severity: 'high',
        farmingPreference: 'ipm_preferred',
        language: 'kn'
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const report = await res.json();
    if (!report.success) throw new Error('report success is false');
    if (!report.bestRecommendation) throw new Error('bestRecommendation missing');
    if (!report.organicSolutions || report.organicSolutions.length === 0) {
      throw new Error('organicSolutions missing');
    }
    if (!report.chemicalSolutions || report.chemicalSolutions.length === 0) {
      throw new Error('chemicalSolutions missing');
    }
    if (!report.ipmStrategy) throw new Error('ipmStrategy missing');
    if (!report.safetyGuidelines || !report.safetyGuidelines.ppe) {
      throw new Error('safetyGuidelines PPE missing');
    }
    if (!report.safetyGuidelines.disclaimer) {
      throw new Error('disclaimer missing');
    }
  });

  // 8. Backward compatibility: GET /api/pesticides/:cropId
  await test('GET /api/pesticides/rice returns legacy data', async () => {
    const res = await fetch(`${baseUrl}/rice`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data.success) throw new Error('success is false');
  });

  // 9. Backward compatibility: GET /api/pesticides
  await test('GET /api/pesticides returns legacy all pesticides data', async () => {
    const res = await fetch(`${baseUrl}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data.success) throw new Error('success is false');
  });

  console.log(`\nResults: ${passed} PASSED, ${failed} FAILED`);
  if (failed > 0) process.exit(1);
}

runTests();
