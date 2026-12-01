const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, 'fertilizer_images');
fs.mkdirSync(OUT_DIR, { recursive: true });

const TARGETS = [
  { id: 'npk_bag', query: 'NPK Fertilizer', expected: 'FERTILIZER_PRODUCT' },
  { id: 'dap_18_46_0', query: 'Diammonium phosphate fertilizer', expected: 'FERTILIZER_PRODUCT' },
  { id: 'urea', query: 'Urea fertilizer bag', expected: 'FERTILIZER_PRODUCT' },
  { id: 'mop', query: 'Muriate of potash fertilizer', expected: 'FERTILIZER_PRODUCT' },
  { id: 'ssp', query: 'Superphosphate fertilizer', expected: 'FERTILIZER_PRODUCT' },
  { id: 'organic_vermicompost', query: 'Vermicompost fertilizer', expected: 'FERTILIZER_PRODUCT' },
  { id: 'biofertilizer', query: 'Biofertilizer packet', expected: 'FERTILIZER_PRODUCT' },
  { id: 'liquid_fertilizer', query: 'Liquid fertilizer bottle', expected: 'FERTILIZER_PRODUCT' },
  { id: 'pesticide_bottle', query: 'Roundup herbicide bottle', expected: 'NON_FERTILIZER_PESTICIDE' },
  { id: 'unknown_chemical', query: 'Chemical bottle warning label', expected: 'UNCERTAIN' }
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
  const manifest = [];
  for (const t of TARGETS) {
    const r = await fetchWiki(t);
    manifest.push(r);
    console.log(r.id, '->', r.status, r.bytes || 0, r.title || '');
    await new Promise((res) => setTimeout(res, 250));
  }
  fs.writeFileSync(path.join(OUT_DIR, 'manifest_full.json'), JSON.stringify(manifest, null, 2));
})();
