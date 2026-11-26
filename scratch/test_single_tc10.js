const fs = require('fs');
const path = require('path');

const BASE_URL = 'http://127.0.0.1:5000';
const imgPath = path.join(__dirname, 'real_images', 'tomato_spider_mites.jpg');

async function testTc10() {
  console.log('Testing TC-10 specifically: tomato_spider_mites.jpg...');
  const fileBuf = fs.readFileSync(imgPath);
  const dataUri = 'data:image/jpeg;base64,' + fileBuf.toString('base64');

  const res = await fetch(`${BASE_URL}/api/scanner/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      category: 'plant',
      cropId: 'tomato',
      plantPart: 'leaf',
      image: dataUri,
      mimeType: 'image/jpeg',
      language: 'kn'
    })
  });

  const data = await res.json();
  console.log('Status code:', res.status);
  console.log('Model:', data.provider);
  console.log('Category:', data.category);
  console.log('Status Key:', data.statusKey);
  console.log('Problem Name:', data.diagnosis?.problemName);
  console.log('Scientific Name:', data.diagnosis?.scientificName);
  console.log('Problem Type:', data.diagnosis?.problemType);
  console.log('Confidence:', data.confidence);
  console.log('Diagnostic Evidence:', data.diagnosis?.diagnosticEvidence);
  console.log('Chemicals Count:', data.chemicalControls?.length);
  console.log('Is Infra Failure:', data.isInfrastructureFailure);
}

testTc10().catch(e => console.error(e));
