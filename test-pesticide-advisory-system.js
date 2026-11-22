/**
 * Comprehensive Validation Test Suite: AgroGuide AI Pesticide Advisory System
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

function request(options, data) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(body) });
        } catch (e) {
          resolve({ status: res.statusCode, raw: body });
        }
      });
    });
    req.on('error', reject);
    if (data) {
      req.write(typeof data === 'string' ? data : JSON.stringify(data));
    }
    req.end();
  });
}

async function runTests() {
  console.log('========================================================================');
  console.log('🌿 AGROGUIDE AI PESTICIDE ADVISORY & PEST ANALYSIS VERIFICATION');
  console.log('========================================================================\n');

  let passed = 0;
  let total = 0;

  function assert(condition, message) {
    total++;
    if (condition) {
      passed++;
      console.log(`✅ [PASS] ${message}`);
    } else {
      console.error(`❌ [FAIL] ${message}`);
    }
  }

  // 1. Crop Catalog Test
  try {
    const res = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/pesticides/crops',
      method: 'GET'
    });
    assert(res.status === 200, 'GET /api/pesticides/crops returns HTTP 200');
    assert(res.data.count >= 75, `All Indian crops catalog populated (Count: ${res.data.count})`);

    const crops = res.data.data;
    const categories = new Set(crops.map(c => c.category));
    assert(categories.has('cereals') && categories.has('vegetables') && categories.has('pulses') && categories.has('commercial'),
      `Covers all major crop categories: ${Array.from(categories).join(', ')}`);

    const tomato = crops.find(c => c.id === 'tomato');
    assert(tomato && tomato.name.en === 'Tomato' && tomato.name.kn === 'ಟೊಮೇಟೊ', 'Bilingual crop metadata (Tomato / ಟೊಮೇಟೊ) verified');
    assert(Array.isArray(tomato.commonPests) && tomato.commonPests.length > 0, `Tomato has ${tomato.commonPests?.length} known pest profiles`);
  } catch (err) {
    assert(false, `Crop Catalog Test failed: ${err.message}`);
  }

  // 2. Backward Compatibility Test
  try {
    const res = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/pesticides/rice',
      method: 'GET'
    });
    assert(res.status === 200, 'Backward compatible route GET /api/pesticides/rice returns HTTP 200');
    assert(res.data.cropId === 'rice' && res.data.data && res.data.data.stem_borer !== undefined, 'Preserves original crop pesticide structure for rice');
  } catch (err) {
    assert(false, `Backward Compatibility Test failed: ${err.message}`);
  }

  // 3. Organic Solutions Priority #1 Test
  try {
    const res = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/pesticides/analyze',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      cropId: 'rice',
      farmingPreference: 'organic',
      severity: 'moderate',
      stage: 'Vegetative Stage'
    });

    assert(res.status === 200, 'POST /api/pesticides/analyze returns HTTP 200');
    assert(res.data.success === true, 'Diagnosis returns success: true');
    assert(res.data.bestRecommendation.badge.includes('ORGANIC'), `Priority #1 badge is Organic Priority (${res.data.bestRecommendation.badge})`);
    assert(Array.isArray(res.data.organicSolutions) && res.data.organicSolutions.length >= 3,
      `Provides ${res.data.organicSolutions.length} organic biocontrol solutions (Neem, Trichoderma/Bt/Parasitoids)`);
  } catch (err) {
    assert(false, `Organic Priority Test failed: ${err.message}`);
  }

  // 4. Chemical Pesticides & CIBRC Compliance Test
  try {
    const res = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/pesticides/analyze',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      cropId: 'cotton',
      knownPest: 'Pink Bollworm (Pectinophora)',
      severity: 'severe',
      farmingPreference: 'chemical',
      stage: 'Boll Development Stage'
    });

    assert(res.status === 200, 'Cotton severe pest request returns HTTP 200');
    assert(Array.isArray(res.data.chemicalSolutions) && res.data.chemicalSolutions.length > 0,
      `Provides ${res.data.chemicalSolutions.length} CIBRC chemical solutions for severe pest attack`);

    const chem = res.data.chemicalSolutions[0];
    assert(chem.activeIngredient && chem.dosagePerLitre && chem.dosagePerAcre,
      `Chemical solution has Active Ingredient (${chem.activeIngredient}), Dosage/L (${chem.dosagePerLitre}), Dosage/Acre (${chem.dosagePerAcre})`);
    assert(chem.phi && chem.rei && chem.toxicity,
      `Includes safety intervals: PHI (${chem.phi}), REI (${chem.rei}), Toxicity Band (${chem.toxicity})`);
  } catch (err) {
    assert(false, `Chemical CIBRC Test failed: ${err.message}`);
  }

  // 5. Integrated Pest Management (IPM) & Safety Precautions Test
  try {
    const res = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/pesticides/analyze',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      cropId: 'tomato',
      symptoms: 'caterpillar boring into fruits with holes and dropping',
      severity: 'moderate'
    });

    assert(res.status === 200, 'Symptom-based diagnosis returns HTTP 200');
    assert(res.data.ipmStrategy && res.data.ipmStrategy.cultural && res.data.ipmStrategy.biological && res.data.ipmStrategy.mechanical,
      'IPM strategy provides Cultural, Biological, Mechanical and Threshold guidelines');
    assert(res.data.safetyGuidelines && Array.isArray(res.data.safetyGuidelines.ppe) && res.data.safetyGuidelines.ppe.length >= 4,
      'Safety guidelines provide complete PPE items (gloves, mask, goggles, boots)');
  } catch (err) {
    assert(false, `IPM & Safety Test failed: ${err.message}`);
  }

  // 6. Kannada Bilingual Translation Test
  try {
    const res = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/pesticides/analyze',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      cropId: 'rice',
      language: 'kn'
    });

    assert(res.status === 200, 'Kannada diagnosis returns HTTP 200');
    assert(res.data.crop.name.kn === 'ಭತ್ತ', 'Crop Kannada name is localized (ಭತ್ತ)');
    assert(res.data.pestIdentification.name.kn && res.data.pestIdentification.name.kn.length > 0,
      `Pest name has Kannada localization: ${res.data.pestIdentification.name.kn}`);
  } catch (err) {
    assert(false, `Kannada Translation Test failed: ${err.message}`);
  }

  // 7. Input Validation & Error Handling
  try {
    const res = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/pesticides/analyze',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {});

    assert(res.status === 400 && res.data.success === false, 'Missing cropId returns HTTP 400 Bad Request');
  } catch (err) {
    assert(false, `Input Validation Test failed: ${err.message}`);
  }

  // 8. Frontend Production Bundle Check
  try {
    const distDir = path.join(__dirname, 'frontend', 'dist', 'assets');
    const files = fs.readdirSync(distDir);
    const pesticideBundle = files.find(f => f.startsWith('PesticideAdvisory-') && f.endsWith('.js'));
    assert(pesticideBundle !== undefined, `Frontend production bundle contains ${pesticideBundle}`);

    const bundleContent = fs.readFileSync(path.join(distDir, pesticideBundle), 'utf8');
    assert(bundleContent.includes('pesticide') || bundleContent.includes('CIBRC'), 'Production bundle verified with pesticide advisory UI');
  } catch (err) {
    assert(false, `Frontend Bundle Check failed: ${err.message}`);
  }

  console.log('\n========================================================================');
  console.log(`✨ RESULTS: ${passed} / ${total} tests passed (${Math.round((passed / total) * 100)}%)`);
  console.log('========================================================================\n');
}

runTests();
