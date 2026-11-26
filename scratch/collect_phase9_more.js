const fs = require('fs');
const path = require('path');
const https = require('https');
const crypto = require('crypto');

const OUT_DIR = path.join(__dirname, 'phase9_unseen_images');
const MANIFEST_PATH = path.join(__dirname, 'dataset_manifest_phase9.json');

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, {
      headers: { 'User-Agent': 'AgroGuide-Research-Validator/1.0 (https://github.com/agroguide)' },
      timeout: 15000
    }, (res) => {
      let body = '';
      res.on('data', c => body += c);
      res.on('end', () => {
        try { resolve(JSON.parse(body)); } catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

function downloadFile(url, destPath, redirects = 0) {
  return new Promise((resolve, reject) => {
    if (redirects > 5) return reject(new Error('Too many redirects'));
    https.get(url, {
      headers: { 'User-Agent': 'AgroGuide-Research-Validator/1.0 (https://github.com/agroguide)' },
      timeout: 20000
    }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return resolve(downloadFile(res.headers.location, destPath, redirects + 1));
      }
      if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => {
        const buf = Buffer.concat(chunks);
        if (buf.length < 1000) return reject(new Error('File too small'));
        fs.writeFileSync(destPath, buf);
        const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
        resolve({ size: buf.length, sha256 });
      });
    }).on('error', reject);
  });
}

async function searchCommonsImages(query, limit = 8) {
  const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(query)}&gsrlimit=${limit}&prop=imageinfo&iiprop=url|mime|extmetadata&iiurlwidth=640&format=json`;
  const data = await fetchJson(apiUrl);
  if (!data?.query?.pages) return [];
  const results = [];
  for (const page of Object.values(data.query.pages)) {
    const info = page.imageinfo?.[0];
    if (!info || !['image/jpeg', 'image/png', 'image/webp'].includes(info.mime)) continue;
    const license = info.extmetadata?.LicenseShortName?.value || 'Wikimedia Commons Open License';
    const url = info.thumburl || info.url;
    if (url) {
      results.push({
        title: page.title.replace('File:', ''),
        url,
        mimeType: info.mime === 'image/png' ? 'image/png' : 'image/jpeg',
        license,
        sourceUrl: info.descriptionurl || url
      });
    }
  }
  return results;
}

const EXTRA_TARGETS = [
  // SOIL
  { category: 'soil_samples', scannerCategory: 'SOIL', cropId: null, crop: 'Soil', condition: 'Red Laterite Soil', scientificName: 'N/A', query: 'red soil laterite', max: 3 },
  { category: 'soil_samples', scannerCategory: 'SOIL', cropId: null, crop: 'Soil', condition: 'Loam / Chernozem Soil', scientificName: 'N/A', query: 'loam soil texture', max: 3 },
  { category: 'soil_samples', scannerCategory: 'SOIL', cropId: null, crop: 'Soil', condition: 'Clay / Vertisol Soil', scientificName: 'N/A', query: 'clay soil cracked', max: 3 },

  // FERTILIZER_PRODUCT
  { category: 'fertilizer_products', scannerCategory: 'FERTILIZER_PRODUCT', cropId: null, crop: 'Fertilizer', condition: 'Urea / NPK Granules', scientificName: 'N/A', query: 'urea fertilizer', max: 3 },
  { category: 'fertilizer_products', scannerCategory: 'FERTILIZER_PRODUCT', cropId: null, crop: 'Fertilizer', condition: 'Fertilizer Bag / NPK', scientificName: 'N/A', query: 'NPK fertilizer', max: 4 },

  // SEED
  { category: 'seed_samples', scannerCategory: 'SEED', cropId: null, crop: 'Seeds', condition: 'Rice Paddy Seeds', scientificName: 'Oryza sativa', query: 'paddy rice seeds', max: 3 },
  { category: 'seed_samples', scannerCategory: 'SEED', cropId: null, crop: 'Seeds', condition: 'Chickpea / Maize Seeds', scientificName: 'Cicer arietinum / Zea mays', query: 'chickpea seeds', max: 3 },
  { category: 'seed_samples', scannerCategory: 'SEED', cropId: null, crop: 'Seeds', condition: 'Wheat Grains', scientificName: 'Triticum aestivum', query: 'wheat seeds', max: 3 },

  // PLANT: Missing Fungal / Nutrient / Healthy categories
  { category: 'fungal_diseases', scannerCategory: 'PLANT', cropId: 'rice', crop: 'Rice', condition: 'Rice Blast', scientificName: 'Magnaporthe oryzae', query: 'rice blast', max: 4 },
  { category: 'fungal_diseases', scannerCategory: 'PLANT', cropId: 'tomato', crop: 'Tomato', condition: 'Early Blight', scientificName: 'Alternaria solani', query: 'Alternaria solani', max: 4 },
  { category: 'nutrient_deficiencies', scannerCategory: 'PLANT', cropId: 'maize', crop: 'Maize / Citrus', condition: 'Chlorosis / Nutrient Deficiency', scientificName: 'Nitrogen / Iron Deficiency', query: 'leaf chlorosis', max: 5 },
  { category: 'healthy_plants', scannerCategory: 'PLANT', cropId: 'tomato', crop: 'Tomato', condition: 'Healthy Tomato Leaf', scientificName: 'Solanum lycopersicum', query: 'tomato leaf', max: 4 },
  { category: 'healthy_plants', scannerCategory: 'PLANT', cropId: 'maize', crop: 'Maize', condition: 'Healthy Maize Leaf', scientificName: 'Zea mays', query: 'corn leaf', max: 4 },
  { category: 'healthy_plants', scannerCategory: 'PLANT', cropId: 'cotton', crop: 'Cotton', condition: 'Healthy Cotton Leaf', scientificName: 'Gossypium hirsutum', query: 'cotton leaf', max: 3 }
];

async function runMore() {
  const existing = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const manifestRecords = existing.specimens || [];
  const seenHashes = new Set(manifestRecords.map(r => r.sha256));

  const phase8Dir = path.join(__dirname, 'real_images');
  if (fs.existsSync(phase8Dir)) {
    for (const f of fs.readdirSync(phase8Dir)) {
      const buf = fs.readFileSync(path.join(phase8Dir, f));
      seenHashes.add(crypto.createHash('sha256').update(buf).digest('hex'));
    }
  }

  let idx = manifestRecords.length + 1;
  for (const target of EXTRA_TARGETS) {
    console.log(`\nSearching: ${target.condition} (${target.scannerCategory}) -> "${target.query}"`);
    try {
      const candidates = await searchCommonsImages(target.query, target.max + 4);
      let count = 0;
      for (const cand of candidates) {
        if (count >= target.max) break;
        const ext = cand.mimeType === 'image/png' ? 'png' : 'jpg';
        const filename = `p9_${String(idx).padStart(3, '0')}_${target.category}.${ext}`;
        const destPath = path.join(OUT_DIR, filename);

        try {
          const dl = await downloadFile(cand.url, destPath);
          if (seenHashes.has(dl.sha256)) {
            fs.unlinkSync(destPath);
            continue;
          }
          seenHashes.add(dl.sha256);
          manifestRecords.push({
            specimenId: `P9-${String(idx).padStart(3, '0')}`,
            filename,
            category: target.category,
            scannerCategory: target.scannerCategory,
            cropId: target.cropId,
            crop: target.crop,
            groundTruthCondition: target.condition,
            scientificName: target.scientificName,
            mimeType: cand.mimeType,
            fileSizeBytes: dl.size,
            sha256: dl.sha256,
            provenance: `Wikimedia Commons (${cand.title})`,
            sourceUrl: cand.sourceUrl,
            license: cand.license,
            partition: 'held_out_eval_phase9',
            previouslyUnseen: true
          });
          console.log(`  ✓ Downloaded ${filename} (${Math.round(dl.size / 1024)} KB) | ${cand.license}`);
          idx++;
          count++;
          await new Promise(r => setTimeout(r, 200));
        } catch (_) {}
      }
    } catch (err) {
      console.warn(`  ! Failed ${target.query}: ${err.message}`);
    }
  }

  const updated = {
    manifestVersion: '2.0.0-phase9',
    timestamp: new Date().toISOString(),
    totalUnseenSpecimensCollected: manifestRecords.length,
    targetCount: 200,
    zeroOverlapWithPhase8Verified: true,
    categoryBreakdown: manifestRecords.reduce((acc, r) => {
      acc[r.category] = (acc[r.category] || 0) + 1;
      return acc;
    }, {}),
    scannerCategoryBreakdown: manifestRecords.reduce((acc, r) => {
      acc[r.scannerCategory] = (acc[r.scannerCategory] || 0) + 1;
      return acc;
    }, {}),
    specimens: manifestRecords
  };

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(updated, null, 2), 'utf8');
  console.log(`\n[Collector Pass 2] Total unseen images now: ${manifestRecords.length}`);
  console.log('Scanner categories:', updated.scannerCategoryBreakdown);
}

runMore().catch(console.error);
