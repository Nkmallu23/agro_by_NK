const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, 'seed_images');
fs.mkdirSync(OUT_DIR, { recursive: true });

const TARGETS = [
  { id: 'chickpea', expectedCrop: 'bengal_gram', query: 'Cicer arietinum seeds' },
  { id: 'green_gram', expectedCrop: 'green_gram', query: 'Vigna radiata mung beans' },
  { id: 'black_gram', expectedCrop: 'black_gram', query: 'Vigna mungo black gram' },
  { id: 'rice', expectedCrop: 'rice', query: 'Oryza sativa paddy rice grains' },
  { id: 'wheat', expectedCrop: 'wheat', query: 'Triticum aestivum wheat grains' },
  { id: 'maize', expectedCrop: 'maize', query: 'Zea mays corn kernels' },
  { id: 'ragi', expectedCrop: 'ragi', query: 'finger millet seeds Eleusine' },
  { id: 'groundnut', expectedCrop: 'groundnut', query: 'Arachis hypogaea peanut' },
  { id: 'soybean', expectedCrop: 'soybean', query: 'Glycine max soybeans' },
  { id: 'sunflower', expectedCrop: 'sunflower', query: 'Helianthus annuus sunflower seeds' },
  { id: 'vegetable_tomato', expectedCrop: 'tomato', query: 'tomato seeds' },
  { id: 'spice_coriander', expectedCrop: 'coriander', query: 'coriander seeds' },
  { id: 'damaged_seeds', expectedCrop: null, query: 'Aspergillus flavus corn' },
  { id: 'mixed_seeds', expectedCrop: null, query: 'beans assortment' }
];

async function searchAndDownload(target) {
  const outPath = path.join(OUT_DIR, `${target.id}.jpg`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 5000) {
    return { id: target.id, status: 'cached', file: outPath, bytes: fs.statSync(outPath).size };
  }

  const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(target.query)}&gsrlimit=8&prop=imageinfo&iiprop=url|mime|size|extmetadata&iiurlwidth=800&format=json`;
  const res = await fetch(apiUrl, {
    headers: { 'User-Agent': 'AgroGuideSeedValidator/1.0 (https://github.com/agroguide)' }
  });
  const json = await res.json();
  const pages = Object.values(json?.query?.pages || {});

  for (const p of pages) {
    const info = p.imageinfo?.[0];
    if (!info) continue;
    const mime = info.mime || '';
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(mime)) continue;
    const dlUrl = info.thumburl || info.url;
    if (!dlUrl) continue;

    const imgRes = await fetch(dlUrl, {
      headers: { 'User-Agent': 'AgroGuideSeedValidator/1.0 (https://github.com/agroguide)' }
    });
    if (!imgRes.ok) continue;
    const buf = Buffer.from(await imgRes.arrayBuffer());
    if (buf.length < 5000) continue;

    fs.writeFileSync(outPath, buf);
    const license = info.extmetadata?.LicenseShortName?.value || 'Wikimedia Commons';
    return {
      id: target.id,
      expectedCrop: target.expectedCrop,
      status: 'downloaded',
      file: outPath,
      title: p.title,
      license,
      bytes: buf.length,
      sourceUrl: info.descriptionurl || dlUrl
    };
  }
  return { id: target.id, status: 'not_found' };
}

(async () => {
  const manifest = [];
  for (const t of TARGETS) {
    try {
      const r = await searchAndDownload(t);
      manifest.push(r);
      console.log(r.id, '->', r.status, r.bytes || 0, r.title || '');
    } catch (e) {
      console.error(t.id, 'ERROR:', e.message);
      manifest.push({ id: t.id, status: 'error', error: e.message });
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2));
  console.log('Done! Saved manifest.json');
})();
