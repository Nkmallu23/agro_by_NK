const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'real_images');

// 1. Create dark/underexposed image by creating a minimal valid JPEG with dark luminance or dark BMP
function createDarkBmp() {
  const w = 160, h = 120;
  const fileSize = 54 + w * h * 3;
  const buf = Buffer.alloc(fileSize);
  buf.write('BM');
  buf.writeUInt32LE(fileSize, 2);
  buf.writeUInt32LE(54, 10);
  buf.writeUInt32LE(40, 14);
  buf.writeInt32LE(w, 18);
  buf.writeInt32LE(h, 22);
  buf.writeUInt16LE(1, 26);
  buf.writeUInt16LE(24, 28);
  buf.writeUInt32LE(w * h * 3, 34);

  // Near black dark pixels (4, 4, 6)
  let offset = 54;
  for (let i = 0; i < w * h; i++) {
    buf[offset++] = 6;
    buf[offset++] = 4;
    buf[offset++] = 4;
  }
  fs.writeFileSync(path.join(outDir, 'real_dark_underexposed.bmp'), buf);
  console.log('Saved real_dark_underexposed.bmp');
}

// 2. Create blurry image
function createBlurryBmp() {
  const w = 160, h = 120;
  const fileSize = 54 + w * h * 3;
  const buf = Buffer.alloc(fileSize);
  buf.write('BM');
  buf.writeUInt32LE(fileSize, 2);
  buf.writeUInt32LE(54, 10);
  buf.writeUInt32LE(40, 14);
  buf.writeInt32LE(w, 18);
  buf.writeInt32LE(h, 22);
  buf.writeUInt16LE(1, 26);
  buf.writeUInt16LE(24, 28);
  buf.writeUInt32LE(w * h * 3, 34);

  // Uniform grayish green fog/blur (no distinguishable edges)
  let offset = 54;
  for (let i = 0; i < w * h; i++) {
    buf[offset++] = 100;
    buf[offset++] = 110;
    buf[offset++] = 100;
  }
  fs.writeFileSync(path.join(outDir, 'real_blurry_unclear.bmp'), buf);
  console.log('Saved real_blurry_unclear.bmp');
}

// 3. Create distant indistinct photo
function createDistantBmp() {
  const w = 160, h = 120;
  const fileSize = 54 + w * h * 3;
  const buf = Buffer.alloc(fileSize);
  buf.write('BM');
  buf.writeUInt32LE(fileSize, 2);
  buf.writeUInt32LE(54, 10);
  buf.writeUInt32LE(40, 14);
  buf.writeInt32LE(w, 18);
  buf.writeInt32LE(h, 22);
  buf.writeUInt16LE(1, 26);
  buf.writeUInt16LE(24, 28);
  buf.writeUInt32LE(w * h * 3, 34);

  // Distant green canopy wash with sky
  let offset = 54;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (y > 70) {
        // Sky
        buf[offset++] = 200;
        buf[offset++] = 180;
        buf[offset++] = 130;
      } else {
        // Distant field
        buf[offset++] = 30 + (x % 5);
        buf[offset++] = 70 + (y % 10);
        buf[offset++] = 40;
      }
    }
  }
  fs.writeFileSync(path.join(outDir, 'real_distant_indistinct.bmp'), buf);
  console.log('Saved real_distant_indistinct.bmp');
}

createDarkBmp();
createBlurryBmp();
createDistantBmp();
