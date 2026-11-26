const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const IMAGES_DIR = path.join(__dirname, 'real_images');
const files = [
  'healthy_maize.jpg',
  'tomato_bacterial_spot.jpg',
  'tomato_spider_mites.jpg',
  'healthy_tomato.jpg'
];

for (const f of files) {
  const p = path.join(IMAGES_DIR, f);
  if (fs.existsSync(p)) {
    const buf = fs.readFileSync(p);
    const hash = crypto.createHash('sha256').update(buf).digest('hex');
    console.log(`${f}: ${buf.length} bytes, SHA-256: ${hash}`);
  } else {
    console.log(`NOT FOUND: ${f}`);
  }
}
