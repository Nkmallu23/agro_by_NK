const fs = require('fs');
const path = require('path');

const targetDirs = [
  { folder: 'Tomato___healthy', id: 'healthy_tomato' },
  { folder: 'Corn_(maize)___healthy', id: 'healthy_maize' },
  { folder: 'Tomato___Early_blight', id: 'tomato_early_blight' },
  { folder: 'Potato___Late_blight', id: 'potato_late_blight' },
  { folder: 'Corn_(maize)___Common_rust_', id: 'corn_common_rust' },
  { folder: 'Tomato___Bacterial_spot', id: 'tomato_bacterial_spot' },
  { folder: 'Pepper,_bell___Bacterial_spot', id: 'pepper_bacterial_spot' },
  { folder: 'Tomato___Tomato_Yellow_Leaf_Curl_Virus', id: 'tomato_leaf_curl' },
  { folder: 'Tomato___Tomato_mosaic_virus', id: 'tomato_mosaic' },
  { folder: 'Tomato___Spider_mites Two-spotted_spider_mite', id: 'tomato_spider_mites' }
];

async function fetchRealImages() {
  const outDir = path.join(__dirname, 'real_images');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  console.log('Querying GitHub API for real PlantVillage images...');

  for (const item of targetDirs) {
    try {
      const url = `https://api.github.com/repos/spMohanty/PlantVillage-Dataset/contents/raw/color/${encodeURIComponent(item.folder)}`;
      const res = await fetch(url, {
        headers: { 'User-Agent': 'AgroGuide-Research-Client' }
      });
      if (res.ok) {
        const files = await res.json();
        if (Array.isArray(files) && files.length > 0) {
          const first = files[0];
          console.log(`Downloading ${item.id} from ${first.name}...`);
          const imgRes = await fetch(first.download_url);
          const buf = await imgRes.arrayBuffer();
          const filePath = path.join(outDir, `${item.id}.jpg`);
          fs.writeFileSync(filePath, Buffer.from(buf));
          console.log(`  Saved ${item.id}.jpg (${buf.byteLength} bytes)`);
        }
      } else {
        console.warn(`Failed to list ${item.folder}: status ${res.status}`);
      }
    } catch (e) {
      console.error(`Error for ${item.folder}:`, e.message);
    }
  }
}

fetchRealImages();
