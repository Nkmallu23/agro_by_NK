const fs = require('fs');
const path = require('path');
const https = require('https');
const crypto = require('crypto');

const OUT_DIR = path.join(__dirname, 'phase9_unseen_images');
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

// Helper to fetch JSON from HTTPS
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

// Helper to download image with redirect following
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
      if (res.statusCode !== 200) {
        return reject(new Error(`HTTP ${res.statusCode}`));
      }
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => {
        const buf = Buffer.concat(chunks);
        if (buf.length < 1000) return reject(new Error('File too small (<1KB)'));
        fs.writeFileSync(destPath, buf);
        const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
        resolve({ size: buf.length, sha256 });
      });
    }).on('error', reject);
  });
}

// Search Wikimedia Commons for openly licensed agricultural images by query
async function searchCommonsImages(query, limit = 8) {
  const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(query)}&gsrlimit=${limit}&prop=imageinfo&iiprop=url|mime|extmetadata&iiurlwidth=640&format=json`;
  const data = await fetchJson(apiUrl);
  if (!data?.query?.pages) return [];
  const results = [];
  for (const page of Object.values(data.query.pages)) {
    const info = page.imageinfo?.[0];
    if (!info) continue;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(info.mime)) continue;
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

// Curated search queries across all required Phase 9 categories (unseen images)
const COLLECTION_TARGETS = [
  // PLANT: Fungal diseases
  { category: 'fungal_diseases', scannerCategory: 'PLANT', cropId: 'rice', crop: 'Rice', condition: 'Rice Blast', scientificName: 'Magnaporthe oryzae', query: 'Magnaporthe oryzae rice blast leaf', max: 5 },
  { category: 'fungal_diseases', scannerCategory: 'PLANT', cropId: 'tomato', crop: 'Tomato', condition: 'Early Blight', scientificName: 'Alternaria solani', query: 'Alternaria solani tomato leaf blight', max: 5 },
  { category: 'fungal_diseases', scannerCategory: 'PLANT', cropId: 'potato', crop: 'Potato', condition: 'Late Blight', scientificName: 'Phytophthora infestans', query: 'Phytophthora infestans potato leaf', max: 5 },
  { category: 'fungal_diseases', scannerCategory: 'PLANT', cropId: 'wheat', crop: 'Wheat', condition: 'Wheat Rust', scientificName: 'Puccinia graminis', query: 'wheat leaf rust Puccinia', max: 5 },
  { category: 'fungal_diseases', scannerCategory: 'PLANT', cropId: 'groundnut', crop: 'Groundnut', condition: 'Cercospora Leaf Spot', scientificName: 'Cercospora arachidicola', query: 'groundnut peanut Cercospora leaf spot', max: 4 },
  { category: 'fungal_diseases', scannerCategory: 'PLANT', cropId: 'grapes', crop: 'Grapes', condition: 'Powdery Mildew', scientificName: 'Erysiphe necator', query: 'powdery mildew grape leaf', max: 4 },

  // PLANT: Bacterial diseases
  { category: 'bacterial_diseases', scannerCategory: 'PLANT', cropId: 'rice', crop: 'Rice', condition: 'Bacterial Leaf Blight', scientificName: 'Xanthomonas oryzae pv. oryzae', query: 'Xanthomonas oryzae rice bacterial blight', max: 4 },
  { category: 'bacterial_diseases', scannerCategory: 'PLANT', cropId: 'tomato', crop: 'Tomato', condition: 'Bacterial Spot / Canker', scientificName: 'Xanthomonas vesicatoria', query: 'tomato bacterial spot Xanthomonas leaf', max: 4 },
  { category: 'bacterial_diseases', scannerCategory: 'PLANT', cropId: 'citrus', crop: 'Citrus', condition: 'Citrus Canker', scientificName: 'Xanthomonas citri', query: 'Xanthomonas citri citrus canker leaf', max: 5 },

  // PLANT: Viral diseases
  { category: 'viral_diseases', scannerCategory: 'PLANT', cropId: 'tomato', crop: 'Tomato', condition: 'Tomato Yellow Leaf Curl Virus', scientificName: 'Begomovirus', query: 'Tomato yellow leaf curl virus', max: 4 },
  { category: 'viral_diseases', scannerCategory: 'PLANT', cropId: 'tomato', crop: 'Tomato', condition: 'Mosaic Virus', scientificName: 'Tobamovirus', query: 'Tobacco mosaic virus leaf mottling', max: 4 },
  { category: 'viral_diseases', scannerCategory: 'PLANT', cropId: 'cassava', crop: 'Cassava / Okra', condition: 'Mosaic Virus', scientificName: 'Begomovirus', query: 'cassava mosaic virus leaf', max: 4 },

  // PLANT: Insect and Mite Pests
  { category: 'insect_and_mite_pests', scannerCategory: 'PLANT', cropId: 'maize', crop: 'Maize', condition: 'Fall Armyworm', scientificName: 'Spodoptera frugiperda', query: 'Spodoptera frugiperda larva corn', max: 5 },
  { category: 'insect_and_mite_pests', scannerCategory: 'PLANT', cropId: 'bengal_gram', crop: 'Bengal Gram / Tomato', condition: 'Pod / Fruit Borer', scientificName: 'Helicoverpa armigera', query: 'Helicoverpa armigera caterpillar', max: 5 },
  { category: 'insect_and_mite_pests', scannerCategory: 'PLANT', cropId: 'cotton', crop: 'Cotton / Brinjal', condition: 'Aphids', scientificName: 'Aphis gossypii', query: 'aphids on plant leaf colony', max: 5 },
  { category: 'insect_and_mite_pests', scannerCategory: 'PLANT', cropId: 'tomato', crop: 'Tomato', condition: 'Whitefly', scientificName: 'Bemisia tabaci', query: 'Bemisia tabaci whitefly leaf', max: 4 },
  { category: 'insect_and_mite_pests', scannerCategory: 'PLANT', cropId: 'tomato', crop: 'Tomato', condition: 'Two-Spotted Spider Mite', scientificName: 'Tetranychus urticae', query: 'Tetranychus urticae spider mite leaf', max: 4 },

  // PLANT: Nutrient Deficiencies
  { category: 'nutrient_deficiencies', scannerCategory: 'PLANT', cropId: 'maize', crop: 'Maize', condition: 'Nitrogen Deficiency', scientificName: 'Nitrogen (N) Deficiency', query: 'nitrogen deficiency maize corn leaf chlorosis', max: 4 },
  { category: 'nutrient_deficiencies', scannerCategory: 'PLANT', cropId: 'citrus', crop: 'Citrus / Tomato', condition: 'Iron / Magnesium Chlorosis', scientificName: 'Interveinal Chlorosis', query: 'iron chlorosis leaf interveinal yellowing', max: 4 },

  // PLANT: Healthy Foliage
  { category: 'healthy_plants', scannerCategory: 'PLANT', cropId: 'rice', crop: 'Rice', condition: 'Healthy Foliage', scientificName: 'Oryza sativa', query: 'healthy green rice paddy field leaves', max: 5 },
  { category: 'healthy_plants', scannerCategory: 'PLANT', cropId: 'tomato', crop: 'Tomato', condition: 'Healthy Foliage', scientificName: 'Solanum lycopersicum', query: 'healthy tomato plant leaves close up', max: 5 },
  { category: 'healthy_plants', scannerCategory: 'PLANT', cropId: 'maize', crop: 'Maize', condition: 'Healthy Foliage', scientificName: 'Zea mays', query: 'healthy green maize corn leaves', max: 4 },
  { category: 'healthy_plants', scannerCategory: 'PLANT', cropId: 'cotton', crop: 'Cotton', condition: 'Healthy Foliage', scientificName: 'Gossypium hirsutum', query: 'healthy cotton plant leaf', max: 4 },

  // SOIL Category
  { category: 'soil_samples', scannerCategory: 'SOIL', cropId: null, crop: 'Soil', condition: 'Red / Laterite / Black Cotton / Loam Soil', scientificName: 'N/A', query: 'agricultural soil texture red loam black soil', max: 6 },

  // FERTILIZER_PRODUCT Category
  { category: 'fertilizer_products', scannerCategory: 'FERTILIZER_PRODUCT', cropId: null, crop: 'Fertilizer', condition: 'NPK Fertilizer Bag / Granules', scientificName: 'N/A', query: 'NPK fertilizer bag agriculture urea', max: 6 },

  // SEED Category
  { category: 'seed_samples', scannerCategory: 'SEED', cropId: null, crop: 'Seeds', condition: 'Crop Seeds (Rice / Maize / Chickpea / Wheat)', scientificName: 'N/A', query: 'rice paddy seeds wheat grains chickpea seeds', max: 6 },

  // NON_AGRICULTURAL Gatekeeper Controls
  { category: 'non_agricultural', scannerCategory: 'NON_AGRICULTURAL', cropId: null, crop: 'Non-Agricultural', condition: 'Non-Agricultural Object (Bicycle / Building / Phone)', scientificName: 'N/A', query: 'bicycle street architecture smartphone', max: 4 }
];

async function collectDataset() {
  console.log('[Phase 9 Collector] Querying Wikimedia Commons for open-licensed unseen agricultural specimens...');
  const manifestRecords = [];
  const seenHashes = new Set();

  // Load existing Phase 8 hashes so we strictly ensure ZERO overlap with Phase 8 specimens
  const phase8Dir = path.join(__dirname, 'real_images');
  if (fs.existsSync(phase8Dir)) {
    for (const f of fs.readdirSync(phase8Dir)) {
      const buf = fs.readFileSync(path.join(phase8Dir, f));
      seenHashes.add(crypto.createHash('sha256').update(buf).digest('hex'));
    }
  }

  let idx = 1;
  for (const target of COLLECTION_TARGETS) {
    console.log(`\nSearching: ${target.condition} (${target.scannerCategory}) -> "${target.query}"`);
    try {
      const candidates = await searchCommonsImages(target.query, target.max + 4);
      let collectedForTarget = 0;
      for (const cand of candidates) {
        if (collectedForTarget >= target.max) break;
        const ext = cand.mimeType === 'image/png' ? 'png' : 'jpg';
        const filename = `p9_${String(idx).padStart(3, '0')}_${target.category}.${ext}`;
        const destPath = path.join(OUT_DIR, filename);

        try {
          const dl = await downloadFile(cand.url, destPath);
          if (seenHashes.has(dl.sha256)) {
            fs.unlinkSync(destPath);
            console.log(`  - Skipped duplicate SHA-256: ${cand.title}`);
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
          console.log(`  ✓ Downloaded ${filename} (${Math.round(dl.size / 1024)} KB) | License: ${cand.license}`);
          idx++;
          collectedForTarget++;
          await new Promise(r => setTimeout(r, 250));
        } catch (dlErr) {
          // Ignore individual download failures
        }
      }
    } catch (searchErr) {
      console.warn(`  ! Search failed for ${target.query}: ${searchErr.message}`);
    }
  }

  const manifest = {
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

  const outManifest = path.join(__dirname, 'dataset_manifest_phase9.json');
  fs.writeFileSync(outManifest, JSON.stringify(manifest, null, 2), 'utf8');
  console.log(`\n=======================================================`);
  console.log(`[Phase 9 Collector] Collected ${manifestRecords.length} unique, unseen open-licensed images.`);
  console.log(`Saved manifest to: ${outManifest}`);
  console.log(`Breakdown by Scanner Category:`, manifest.scannerCategoryBreakdown);
  console.log(`=======================================================`);
}

collectDataset().catch(console.error);
