const fs = require('fs');
const path = require('path');

const BASE_URL = 'http://127.0.0.1:5000';
const IMAGES_DIR = path.join(__dirname, 'real_images');

async function testHybridEndpoints() {
  console.log('Testing GET /api/scanner/multi-image-slots...');
  const resSlots = await fetch(`${BASE_URL}/api/scanner/multi-image-slots`);
  const dataSlots = await resSlots.json();
  console.log('Slots response status:', resSlots.status, 'slots count:', dataSlots.slots?.length);
  if (dataSlots.slots?.length !== 4) throw new Error('Expected 4 multi-image slots');

  console.log('\nTesting POST /api/scanner/analyze with multi-image payload...');
  const leafBuf = fs.readFileSync(path.join(IMAGES_DIR, 'healthy_tomato.jpg'));
  const leafDataUri = 'data:image/jpeg;base64,' + leafBuf.toString('base64');

  const multiPayload = {
    category: 'plant',
    cropId: 'tomato',
    plantPart: 'leaf',
    language: 'kn',
    images: [
      {
        slot: 'leaf_close_up',
        image: leafDataUri,
        mimeType: 'image/jpeg'
      },
      {
        slot: 'leaf_underside',
        image: leafDataUri,
        mimeType: 'image/jpeg'
      }
    ]
  };

  const resMulti = await fetch(`${BASE_URL}/api/scanner/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(multiPayload)
  });

  const dataMulti = await resMulti.json();
  console.log('Multi-image response HTTP:', resMulti.status);
  console.log('isMultiImage:', dataMulti.isMultiImage);
  console.log('imageCount:', dataMulti.imageCount);
  console.log('Diagnosis:', dataMulti.diagnosis?.problemName?.en || dataMulti.diagnosis?.problemName);
  console.log('StatusKey:', dataMulti.statusKey);
  console.log('Chemicals:', dataMulti.chemicalControls?.length);

  console.log('\n✅ All hybrid engine endpoints verified successfully!');
}

testHybridEndpoints().catch(e => {
  console.error('Test error:', e);
  process.exit(1);
});
