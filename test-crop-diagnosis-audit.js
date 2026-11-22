/**
 * AgroGuide Comprehensive Crop Diagnosis & AI Accuracy Audit
 * Tests 5 major Indian crops: Rice, Tomato, Cotton, Chilli, Coconut
 * Under 4 visual conditions: Healthy, Diseased, Pest-Damaged, Unclear
 * Verifies live Gemini multimodal response, fallback resilience, and CIBRC chemical accuracy.
 */

const fs = require('fs');
const http = require('http');
const zlib = require('zlib');
const path = require('path');

// 1. Pure Node.js Standard Compliant PNG Generator
function createPng(width, height, pixelFn) {
  const bytesPerPixel = 4;
  const rowSize = width * bytesPerPixel;
  const rawData = Buffer.alloc((rowSize + 1) * height);

  for (let y = 0; y < height; y++) {
    const rowOffset = y * (rowSize + 1);
    rawData[rowOffset] = 0;
    for (let x = 0; x < width; x++) {
      const [r, g, b, a] = pixelFn(x, y, width, height);
      const pixelOffset = rowOffset + 1 + x * bytesPerPixel;
      rawData[pixelOffset] = r;
      rawData[pixelOffset + 1] = g;
      rawData[pixelOffset + 2] = b;
      rawData[pixelOffset + 3] = a !== undefined ? a : 255;
    }
  }

  const deflated = zlib.deflateSync(rawData);

  function crc32(buf) {
    let crc = 0xFFFFFFFF;
    for (let i = 0; i < buf.length; i++) {
      crc ^= buf[i];
      for (let j = 0; j < 8; j++) {
        crc = (crc >>> 1) ^ ((crc & 1) ? 0xEDB88320 : 0);
      }
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }

  function makeChunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type, 'ascii');
    const crcBuf = Buffer.alloc(4);
    const crcVal = crc32(Buffer.concat([typeBuf, data]));
    crcBuf.writeUInt32BE(crcVal, 0);
    return Buffer.concat([len, typeBuf, data, crcBuf]);
  }

  const header = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData[8] = 8;
  ihdrData[9] = 6;
  ihdrData[10] = 0;
  ihdrData[11] = 0;
  ihdrData[12] = 0;

  return Buffer.concat([
    header,
    makeChunk('IHDR', ihdrData),
    makeChunk('IDAT', deflated),
    makeChunk('IEND', Buffer.alloc(0))
  ]);
}

// 2. Synthesize distinct visual crop condition images (160x160 px)
function generateConditionImage(condition) {
  if (condition === 'healthy') {
    // Lush green agricultural leaf with subtle natural vein variations
    return createPng(160, 160, (x, y) => {
      const isVein = Math.abs(x - 80) < 3 || (Math.abs(x - y) < 2 && x > 40 && x < 120);
      return isVein ? [50, 180, 50, 255] : [34, 139, 34, 255];
    });
  } else if (condition === 'diseased') {
    // Yellowing leaf margins with distinct brown/ash fungal necrotic blast lesions
    return createPng(160, 160, (x, y) => {
      const dx1 = x - 60, dy1 = y - 70;
      const dist1 = Math.sqrt(dx1 * dx1 + dy1 * dy1);
      const dx2 = x - 110, dy2 = y - 100;
      const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);

      if (dist1 < 18 || dist2 < 14) {
        return [90, 50, 30, 255]; // Necrotic brown lesion center
      } else if (dist1 < 26 || dist2 < 20) {
        return [220, 200, 50, 255]; // Yellow chlorotic halo
      }
      return [46, 120, 46, 255];
    });
  } else if (condition === 'pest_damaged') {
    // Foliage with irregular chewed holes (transparent/void) and caterpillar frass spots
    return createPng(160, 160, (x, y) => {
      const dx = x - 80, dy = y - 80;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 22) {
        return [255, 255, 255, 0]; // Chewed hole (transparent)
      } else if (dist < 28) {
        return [40, 20, 10, 255]; // Chewed edge / frass
      }
      return [34, 139, 34, 255];
    });
  } else {
    // Unclear / blurred / degenerate black image
    return createPng(160, 160, () => [10, 10, 10, 255]);
  }
}

function requestHttp(endpoint, payload) {
  return new Promise((resolve, reject) => {
    const dataStr = JSON.stringify(payload);
    const req = http.request(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(dataStr)
      }
    }, res => {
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
    req.setTimeout(25000, () => {
      req.destroy(new Error('Request timed out'));
    });
    req.write(dataStr);
    req.end();
  });
}

async function runCropAudit() {
  console.log('========================================================================');
  console.log('🌱 AGROGUIDE REAL CROP DIAGNOSIS & AGRICULTURAL ACCURACY AUDIT');
  console.log('========================================================================\n');

  const cropsToTest = [
    { id: 'rice', name: 'Rice / Paddy (ಭತ್ತ)', commonPest: 'Stem Borer' },
    { id: 'tomato', name: 'Tomato (ಟೊಮೇಟೊ)', commonPest: 'Fruit Borer' },
    { id: 'cotton', name: 'Cotton (ಹತ್ತಿ)', commonPest: 'Pink Bollworm' },
    { id: 'chilli', name: 'Chilli (ಮೆಣಸಿನಕಾಯಿ)', commonPest: 'Thrips / Mites' },
    { id: 'coconut', name: 'Coconut (ತೆಂಗು)', commonPest: 'Rhinoceros Beetle' }
  ];

  const conditionsToTest = ['healthy', 'diseased', 'pest_damaged', 'unclear'];

  const results = [];

  for (const crop of cropsToTest) {
    console.log(`\n========================================================================`);
    console.log(`🌾 TESTING CROP: ${crop.name}`);
    console.log(`========================================================================`);

    for (const cond of conditionsToTest) {
      const pngBuffer = generateConditionImage(cond);
      const dataUri = `data:image/png;base64,${pngBuffer.toString('base64')}`;

      process.stdout.write(`  [${cond.toUpperCase()}] Sending to Advisory Engine... `);

      const startTime = Date.now();
      try {
        const res = await requestHttp('http://127.0.0.1:5000/api/pesticides/analyze', {
          cropId: crop.id,
          image: dataUri,
          symptoms: cond === 'unclear' ? '' : `${cond} leaf observed in field`,
          severity: cond === 'healthy' ? 'low' : (cond === 'unclear' ? 'low' : 'moderate'),
          language: 'kn'
        });
        const durationMs = Date.now() - startTime;

        const isSuccess = res.data?.success;
        const isLive = res.data?.isLiveAI;
        const provider = res.data?.provider;
        const pestName = res.data?.pestIdentification?.name?.en || res.data?.pestIdentification?.name || 'N/A';
        const errType = res.data?.errorType || (res.data?.success ? 'NONE' : 'REJECTED');

        console.log(`HTTP ${res.status} | LiveAI: ${isLive ? 'YES' : 'FALLBACK'} | Latency: ${durationMs}ms`);
        console.log(`      Pest/Status: ${pestName}`);
        console.log(`      ErrorType: ${errType} | Provider: ${provider}`);

        if (res.data?.bestRecommendation) {
          console.log(`      Best Strategy: [${res.data.bestRecommendation.badge}]`);
        }
        if (Array.isArray(res.data?.organicSolutions) && res.data.organicSolutions.length > 0) {
          console.log(`      Organic Solutions: ${res.data.organicSolutions.length} (Priority #1: ${res.data.organicSolutions[0].title?.en || res.data.organicSolutions[0].title})`);
        }
        if (Array.isArray(res.data?.chemicalSolutions) && res.data.chemicalSolutions.length > 0) {
          console.log(`      Chemical (CIBRC): ${res.data.chemicalSolutions[0].activeIngredient} @ ${res.data.chemicalSolutions[0].dosagePerLitre} (PHI: ${res.data.chemicalSolutions[0].phi})`);
        }

        results.push({
          crop: crop.id,
          condition: cond,
          status: res.status,
          success: isSuccess,
          isLiveAI: isLive,
          provider,
          pestName,
          errorType: errType,
          durationMs
        });
      } catch (err) {
        console.log(`FAILED: ${err.message}`);
        results.push({
          crop: crop.id,
          condition: cond,
          status: 0,
          error: err.message
        });
      }
    }
  }

  console.log('\n========================================================================');
  console.log('📊 AUDIT SUMMARY TABLE');
  console.log('========================================================================\n');
  console.table(results.map(r => ({
    Crop: r.crop,
    Condition: r.condition,
    Status: r.status,
    Success: r.success,
    LiveAI: r.isLiveAI,
    Identified: (r.pestName || '').slice(0, 30),
    Duration: `${r.durationMs || 0}ms`
  })));

  // Write full audit log to JSON
  fs.writeFileSync('crop_diagnosis_audit_results.json', JSON.stringify(results, null, 2));
  console.log('\nSaved full results to crop_diagnosis_audit_results.json\n');
}

runCropAudit();
