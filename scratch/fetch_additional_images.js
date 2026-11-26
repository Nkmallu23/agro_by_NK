const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'real_images');

async function downloadAdditionalImages() {
  // 1. Download real vehicle (Wikipedia / Wikimedia public domain)
  try {
    const carRes = await fetch('https://raw.githubusercontent.com/EliSchwartz/imagenet-sample-images/master/n04285008_sports_car.JPEG');
    if (carRes.ok) {
      const carBuf = await carRes.arrayBuffer();
      fs.writeFileSync(path.join(outDir, 'real_sports_car.jpg'), Buffer.from(carBuf));
      console.log('Saved real_sports_car.jpg:', carBuf.byteLength, 'bytes');
    }
  } catch (e) {
    console.log('Car download error:', e.message);
  }

  // 2. Download real laptop
  try {
    const laptopRes = await fetch('https://raw.githubusercontent.com/EliSchwartz/imagenet-sample-images/master/n03642806_laptop.JPEG');
    if (laptopRes.ok) {
      const lapBuf = await laptopRes.arrayBuffer();
      fs.writeFileSync(path.join(outDir, 'real_laptop.jpg'), Buffer.from(lapBuf));
      console.log('Saved real_laptop.jpg:', lapBuf.byteLength, 'bytes');
    }
  } catch (e) {
    console.log('Laptop download error:', e.message);
  }
}

downloadAdditionalImages();
