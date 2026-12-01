const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, 'fertilizer_images');
fs.mkdirSync(OUT_DIR, { recursive: true });

const WIKI_TARGETS = [
  { id: 'npk_bag', query: 'NPK fertilizer bag', expectedCategory: 'FERTILIZER_PRODUCT' },
  { id: 'urea_prills', query: 'Urea fertilizer granules', expectedCategory: 'UNCERTAIN_OR_FERTILIZER' },
  { id: 'pesticide_bottle', query: 'insecticide bottle pesticide', expectedCategory: 'NON_FERTILIZER_PESTICIDE' }
];

async function fetchWiki(item) {
  const outPath = path.join(OUT_DIR, `${item.id}.jpg`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 5000) {
    return { ...item, file: outPath, status: 'cached', bytes: fs.statSync(outPath).size };
  }
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(item.query)}&gsrlimit=6&prop=imageinfo&iiprop=url|mime|extmetadata&iiurlwidth=800&format=json`;
  try {
    const j = await (await fetch(url, { headers: { 'User-Agent': 'AgroGuideFertilizerValidator/1.0' } })).json();
    for (const p of Object.values(j?.query?.pages || {})) {
      const info = p.imageinfo?.[0];
      if (!info || !['image/jpeg', 'image/png'].includes(info.mime)) continue;
      const buf = Buffer.from(await (await fetch(info.thumburl || info.url, { headers: { 'User-Agent': 'AgroGuideFertilizerValidator/1.0' } })).arrayBuffer());
      if (buf.length < 5000) continue;
      fs.writeFileSync(outPath, buf);
      return {
        ...item,
        file: outPath,
        status: 'downloaded',
        title: p.title,
        license: info.extmetadata?.LicenseShortName?.value || 'Wikimedia Commons',
        bytes: buf.length
      };
    }
  } catch (e) {
    return { ...item, status: 'error', error: e.message };
  }
  return { ...item, status: 'not_found' };
}

(async () => {
  console.log('================================================================');
  console.log('🧪 AgroGuide Live Fertilizer Scanner Validation');
  console.log('================================================================');

  const manifest = [];
  for (const t of WIKI_TARGETS) {
    const r = await fetchWiki(t);
    manifest.push(r);
    console.log('Image:', r.id, '->', r.status, r.bytes || 0, r.title || '');
  }

  const testCases = [
    ...manifest.filter((m) => m.file).map((m) => ({ id: m.id, file: m.file, mime: 'image/jpeg', expected: m.expectedCategory })),
    { id: 'blurry_label', file: path.join(__dirname, 'real_images', 'real_blurry_unclear.bmp'), mime: 'image/bmp', expected: 'UNCERTAIN' },
    { id: 'non_ag_laptop', file: path.join(__dirname, 'real_images', 'real_laptop.jpg'), mime: 'image/jpeg', expected: 'NON_AGRICULTURAL' }
  ];

  const liveResults = [];
  for (const tc of testCases) {
    const b64 = `data:${tc.mime};base64,${fs.readFileSync(tc.file).toString('base64')}`;
    const res = await fetch('http://localhost:5000/api/scanner/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ category: 'fertilizer', image: b64, mimeType: tc.mime, language: 'en' })
    });
    const json = await res.json();
    const row = {
      id: tc.id,
      expected: tc.expected,
      httpStatus: res.status,
      success: json.success,
      category: json.category,
      detectedCategory: json.validation?.detectedCategory || null,
      identifiedName: json.identifiedName?.en || null,
      fertilizerId: json.fertilizerAnalysis?.productIdentification?.fertilizerId || null,
      chemicalControlsCount: json.chemicalControls?.length || 0,
      supervisedDemoMode: json.databaseVerification?.supervisedDemoMode ?? null
    };
    liveResults.push(row);
    console.log(`[${tc.id}] HTTP ${res.status} | Cat: ${row.category} (${row.detectedCategory}) | Name: ${row.identifiedName} | Chems: ${row.chemicalControlsCount}`);
    await new Promise((r) => setTimeout(r, 2500));
  }

  fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2));
  fs.writeFileSync(path.join(__dirname, 'fertilizer_live_validation_results.json'), JSON.stringify({ timestamp: new Date().toISOString(), liveResults }, null, 2));
  console.log('Saved fertilizer_live_validation_results.json');
})();
