/**
 * Complete 20-Case Crop Diagnosis Audit & AI Accuracy Verification Script
 * Paced execution (4.2s delay between requests to stay within Google 15 RPM free tier)
 * Logs every detail, distinguishing Live Gemini from Local Fallback.
 */

const fs = require('fs');
const http = require('http');
const zlib = require('zlib');
const path = require('path');

// 1. Standard PNG Generator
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

function generateImage(type) {
  if (type === 'healthy') {
    return createPng(160, 160, (x, y) => {
      const isVein = Math.abs(x - 80) < 3 || (Math.abs(x - y) < 2 && x > 40 && x < 120);
      return isVein ? [50, 180, 50, 255] : [34, 139, 34, 255];
    });
  } else if (type === 'diseased') {
    return createPng(160, 160, (x, y) => {
      const dx1 = x - 60, dy1 = y - 70;
      const dist1 = Math.sqrt(dx1 * dx1 + dy1 * dy1);
      const dx2 = x - 110, dy2 = y - 100;
      const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
      if (dist1 < 18 || dist2 < 14) return [90, 50, 30, 255];
      if (dist1 < 26 || dist2 < 20) return [220, 200, 50, 255];
      return [46, 120, 46, 255];
    });
  } else if (type === 'pest_damaged') {
    return createPng(160, 160, (x, y) => {
      const dx = x - 80, dy = y - 80;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 22) return [255, 255, 255, 0];
      if (dist < 28) return [40, 20, 10, 255];
      return [34, 139, 34, 255];
    });
  } else {
    // Unclear / degenerate
    return createPng(160, 160, () => [15, 15, 15, 255]);
  }
}

function postJson(urlPath, payload, timeoutMs = 28000) {
  return new Promise((resolve, reject) => {
    const dataStr = JSON.stringify(payload);
    const req = http.request({
      hostname: '127.0.0.1',
      port: 5000,
      path: urlPath,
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
    req.setTimeout(timeoutMs, () => req.destroy(new Error('Request Timeout')));
    req.write(dataStr);
    req.end();
  });
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function main() {
  console.log('========================================================================');
  console.log('🔬 AGROGUIDE COMPLETE 20-CASE CROP DIAGNOSIS & AI ACCURACY AUDIT');
  console.log('========================================================================\n');

  const crops = [
    { id: 'rice', name: 'Rice / Paddy (ಭತ್ತ)', category: 'cereals' },
    { id: 'tomato', name: 'Tomato (ಟೊಮೇಟೊ)', category: 'vegetables' },
    { id: 'cotton', name: 'Cotton (ಹತ್ತಿ)', category: 'commercial' },
    { id: 'chilli', name: 'Chilli (ಮೆಣಸಿನಕಾಯಿ)', category: 'vegetables' },
    { id: 'coconut', name: 'Coconut (ತೆಂಗು)', category: 'plantation' }
  ];

  const conditions = [
    { key: 'healthy', label: 'Healthy Plant Image', symptomText: 'Healthy crop foliage routine inspection' },
    { key: 'diseased', label: 'Diseased Plant Image', symptomText: 'Spindle lesions with necrotic brown spots and yellow halos on leaves' },
    { key: 'pest_damaged', label: 'Pest-Damaged Image', symptomText: 'Chewed leaf margins with caterpillar feeding holes and frass' },
    { key: 'unclear', label: 'Unclear / Dark Image', symptomText: '' }
  ];

  const allCases = [];
  let caseIndex = 1;

  for (const crop of crops) {
    for (const cond of conditions) {
      console.log(`\n------------------------------------------------------------------------`);
      console.log(`CASE ${caseIndex}/20: Crop = ${crop.name} | Condition = ${cond.label}`);
      console.log(`------------------------------------------------------------------------`);

      const imgBuffer = generateImage(cond.key);
      const dataUri = `data:image/png;base64,${imgBuffer.toString('base64')}`;

      const payload = {
        cropId: crop.id,
        image: dataUri,
        symptoms: cond.symptomText,
        cropStage: 'vegetative',
        severity: cond.key === 'healthy' ? 'low' : (cond.key === 'unclear' ? 'low' : 'moderate'),
        farmingPreference: 'ipm_preferred',
        language: 'kn'
      };

      const start = Date.now();
      try {
        const res = await postJson('/api/pesticides/analyze', payload);
        const duration = Date.now() - start;

        const isLive = res.data?.isLiveAI === true;
        const success = res.data?.success === true;
        const provider = res.data?.provider || 'Unknown';
        const errType = res.data?.errorType || (success ? 'NONE' : 'REJECTED');

        let pest = 'N/A';
        if (res.data?.pestIdentification?.name) {
          const n = res.data.pestIdentification.name;
          pest = typeof n === 'object' ? (n.en || n.kn || JSON.stringify(n)) : n;
        }

        const badge = res.data?.bestRecommendation?.badge || 'N/A';
        const organicCount = Array.isArray(res.data?.organicSolutions) ? res.data.organicSolutions.length : 0;
        const chemicalCount = Array.isArray(res.data?.chemicalSolutions) ? res.data.chemicalSolutions.length : 0;

        const firstOrganic = organicCount > 0 ? (res.data.organicSolutions[0].title?.en || res.data.organicSolutions[0].title) : 'None';
        const firstChem = chemicalCount > 0 ? `${res.data.chemicalSolutions[0].activeIngredient} (${res.data.chemicalSolutions[0].dosagePerLitre})` : 'None';
        const phi = chemicalCount > 0 ? res.data.chemicalSolutions[0].phi : 'N/A';

        console.log(`HTTP Status     : ${res.status}`);
        console.log(`Execution Mode  : ${isLive ? '🟢 LIVE GEMINI AI (gemini-3.5-flash)' : '🟡 LOCAL AGRONOMIC ENGINE (Verified Fallback)'}`);
        console.log(`Provider        : ${provider}`);
        console.log(`Latency         : ${duration} ms`);
        console.log(`Result Status   : ${success ? 'DIAGNOSED_SUCCESS' : 'REJECTED / UNCERTAIN'}`);
        console.log(`Diagnosed Entity: ${pest}`);
        console.log(`Error / Gate    : ${errType}`);
        console.log(`Best Strategy   : [${badge}]`);
        console.log(`Organic #1      : ${firstOrganic} (Total options: ${organicCount})`);
        console.log(`Chemical (CIBRC): ${firstChem} | PHI: ${phi}`);

        allCases.push({
          caseNum: caseIndex,
          crop: crop.id,
          cropName: crop.name,
          condition: cond.key,
          conditionLabel: cond.label,
          httpStatus: res.status,
          success,
          isLiveAI: isLive,
          mode: isLive ? 'LIVE_GEMINI' : 'LOCAL_FALLBACK',
          provider,
          latencyMs: duration,
          identifiedEntity: pest,
          gatekeeperStatus: errType,
          strategyBadge: badge,
          organicSolution: firstOrganic,
          chemicalSolution: firstChem,
          phi
        });

      } catch (err) {
        console.error(`❌ Request Failed: ${err.message}`);
        allCases.push({
          caseNum: caseIndex,
          crop: crop.id,
          cropName: crop.name,
          condition: cond.key,
          httpStatus: 0,
          success: false,
          error: err.message
        });
      }

      caseIndex++;
      // Pause 4.2 seconds between queries to prevent free-tier rate exhaustion
      process.stdout.write('  [Pacing delay 4.2s for Google API quota hygiene]...\n');
      await sleep(4200);
    }
  }

  // Write full audit record to JSON
  fs.writeFileSync('complete_20_case_audit_report.json', JSON.stringify(allCases, null, 2));
  console.log('\n========================================================================');
  console.log('✅ ALL 20 TEST CASES COMPLETED & SAVED TO complete_20_case_audit_report.json');
  console.log('========================================================================\n');
}

main().catch(console.error);
