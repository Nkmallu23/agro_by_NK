const fs = require('fs');
const path = require('path');

const BASE_URL = 'http://127.0.0.1:5000';
const IMAGES_DIR = path.join(__dirname, 'real_images');

const testCases = [
  {
    id: 'TC-10',
    name: 'Spider Mites',
    cropId: 'tomato',
    part: 'leaf',
    filename: 'tomato_spider_mites.jpg'
  },
  {
    id: 'TC-02',
    name: 'Healthy Maize',
    cropId: 'maize',
    part: 'leaf',
    filename: 'healthy_maize.jpg'
  },
  {
    id: 'TC-06',
    name: 'Tomato Bacterial Spot',
    cropId: 'tomato',
    part: 'leaf',
    filename: 'tomato_bacterial_spot.jpg'
  }
];

async function runTest() {
  console.log('Testing targeted cases via live backend API...');

  for (const tc of testCases) {
    console.log(`\n==================================================`);
    console.log(`Evaluating ${tc.id}: ${tc.name} (${tc.filename})`);

    const fileBuf = fs.readFileSync(path.join(IMAGES_DIR, tc.filename));
    const dataUri = 'data:image/jpeg;base64,' + fileBuf.toString('base64');

    try {
      const res = await fetch(`${BASE_URL}/api/scanner/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: 'plant',
          cropId: tc.cropId,
          plantPart: tc.part,
          image: dataUri,
          mimeType: 'image/jpeg',
          language: 'kn'
        })
      });

      const data = await res.json();
      console.log(`HTTP Status:`, res.status);
      console.log(`Provider:`, data.provider);
      console.log(`Category:`, data.category);
      console.log(`Status Key:`, data.statusKey);
      console.log(`Diagnostic Label (EN):`, data.diagnosticLabel?.en);
      console.log(`Problem Name (EN):`, data.diagnosis?.problemName?.en || data.diagnosis?.problemName);
      console.log(`Problem Name (KN):`, data.diagnosis?.problemName?.kn);
      console.log(`Scientific Name:`, data.diagnosis?.scientificName);
      console.log(`Problem Type:`, data.diagnosis?.problemType);
      console.log(`Confidence:`, data.confidence || data.diagnosis?.confidence);
      console.log(`Diagnostic Evidence:`, data.diagnosis?.diagnosticEvidence?.en || data.diagnosis?.diagnosticEvidence);
      console.log(`Chemicals Recommended:`, data.chemicalControls?.length);
      console.log(`Is Infra Failure:`, data.isInfrastructureFailure || false);
    } catch (e) {
      console.error(`Error:`, e.message);
    }

    await new Promise(r => setTimeout(r, 4500));
  }
}

runTest();
