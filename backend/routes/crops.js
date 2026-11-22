const express = require('express');
const router = express.Router();
const crops = require('../data/crops');
const https = require('https');

const DEFAULT_GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.8-flash';

// Canonical Categories List
const CATEGORIES_LIST = [
  { id: 'all', name: { en: 'All Crops', kn: 'ಎಲ್ಲಾ ಬೆಳೆಗಳು' }, emoji: '🌱' },
  { id: 'cereals', name: { en: 'Cereals', kn: 'ಧಾನ್ಯಗಳು' }, emoji: '🌾' },
  { id: 'millets', name: { en: 'Millets', kn: 'ಸಿರಿಧಾನ್ಯಗಳು' }, emoji: '🌾' },
  { id: 'pulses', name: { en: 'Pulses', kn: 'ಬೇಳೆಕಾಳುಗಳು' }, emoji: '🌱' },
  { id: 'oilseeds', name: { en: 'Oilseeds', kn: 'ಎಣ್ಣೆಕಾಳುಗಳು' }, emoji: '🥜' },
  { id: 'commercial', name: { en: 'Commercial Crops', kn: 'ವಾಣಿಜ್ಯ ಬೆಳೆಗಳು' }, emoji: '🏵️' },
  { id: 'vegetables', name: { en: 'Vegetables', kn: 'ತರಕಾರಿಗಳು' }, emoji: '🍅' },
  { id: 'fruits', name: { en: 'Fruits', kn: 'ಹಣ್ಣುಗಳು' }, emoji: '🥭' },
  { id: 'spices', name: { en: 'Spices', kn: 'ಸಾಂಬಾರ ಬೆಳೆಗಳು' }, emoji: '🟡' },
  { id: 'plantation', name: { en: 'Plantation Crops', kn: 'ತೋಟಗಾರಿಕಾ ಬೆಳೆಗಳು' }, emoji: '🌴' }
];

/**
 * Safely get Gemini API key
 */
function getGeminiApiKey() {
  let key = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();
  if (!key) {
    const fs = require('fs');
    const path = require('path');
    const envPaths = [path.join(__dirname, '..', '.env'), path.join(__dirname, '..', '..', '.env')];
    for (const p of envPaths) {
      if (fs.existsSync(p)) {
        try {
          const match = fs.readFileSync(p, 'utf8').match(/GEMINI_API_KEY\s*=\s*([^\r\n]+)/);
          if (match && match[1]) {
            key = match[1].trim().replace(/^["']|["']$/g, '');
            process.env.GEMINI_API_KEY = key;
            break;
          }
        } catch (e) {
          // ignore error
        }
      }
    }
  }
  if (!key || key.includes('your_actual') || key.includes('PASTE_') || key.length < 20) {
    return null;
  }
  return key;
}

/**
 * Helper to match query term against crop fields
 */
function matchCrop(crop, query) {
  if (!query) return true;
  const q = query.toLowerCase().trim().normalize('NFC');
  if (!q) return true;

  // 1. Direct ID match
  if (crop.id.toLowerCase().includes(q)) return true;

  // 2. English & Kannada Names
  if (crop.name.en && crop.name.en.toLowerCase().includes(q)) return true;
  if (crop.name.kn && crop.name.kn.normalize('NFC').includes(q)) return true;

  // 3. Scientific Name
  if (crop.scientificName && crop.scientificName.toLowerCase().includes(q)) return true;

  // 4. Synonyms & Regional Names
  if (crop.synonyms) {
    if (crop.synonyms.en && crop.synonyms.en.some(s => s.toLowerCase().includes(q))) return true;
    if (crop.synonyms.kn && crop.synonyms.kn.some(s => s.normalize('NFC').includes(q))) return true;
  }

  // 5. Category & Tags
  if (crop.category && crop.category.toLowerCase().includes(q)) return true;
  if (crop.categoryName) {
    if (crop.categoryName.en && crop.categoryName.en.toLowerCase().includes(q)) return true;
    if (crop.categoryName.kn && crop.categoryName.kn.normalize('NFC').includes(q)) return true;
  }
  if (crop.tags && crop.tags.some(t => t.toLowerCase().includes(q))) return true;

  // 6. Suitable soil types
  if (crop.soil) {
    if (crop.soil.en && crop.soil.en.toLowerCase().includes(q)) return true;
    if (crop.soil.kn && crop.soil.kn.normalize('NFC').includes(q)) return true;
  }

  // 7. Suitable districts
  if (crop.suitableDistricts) {
    if (crop.suitableDistricts.en && crop.suitableDistricts.en.some(d => d.toLowerCase().includes(q))) return true;
    if (crop.suitableDistricts.kn && crop.suitableDistricts.kn.some(d => d.normalize('NFC').includes(q))) return true;
  }

  // 8. Overview / Description
  if (crop.desc) {
    if (crop.desc.en && crop.desc.en.toLowerCase().includes(q)) return true;
    if (crop.desc.kn && crop.desc.kn.normalize('NFC').includes(q)) return true;
  }

  return false;
}

/**
 * Filter crops by category (with alias support for plantation & commercial)
 */
function filterByCategory(crop, category) {
  if (!category || category === 'all') return true;
  const cat = category.toLowerCase().trim();
  if (crop.category && crop.category.toLowerCase() === cat) return true;
  if (crop.tags && crop.tags.map(t => t.toLowerCase()).includes(cat)) return true;
  return false;
}

/**
 * Filter crops by season
 */
function filterBySeason(crop, season) {
  if (!season || season === 'all') return true;
  const s = season.toLowerCase().trim();
  const enSeason = (crop.season?.en || '').toLowerCase();
  const knSeason = (crop.season?.kn || '').toLowerCase();

  if (s === 'kharif') return enSeason.includes('kharif') || knSeason.includes('ಖಾರಿಫ್');
  if (s === 'rabi') return enSeason.includes('rabi') || knSeason.includes('ರಬಿ');
  if (s === 'summer') return enSeason.includes('summer') || knSeason.includes('ಬೇಸಿಗೆ');
  if (s === 'yearround') return enSeason.includes('year-round') || enSeason.includes('annual') || knSeason.includes('ವರ್ಷಪೂರ್ತಿ');
  if (s === 'perennial') return enSeason.includes('perennial') || knSeason.includes('ಬಹುವಾರ್ಷಿಕ');

  return enSeason.includes(s) || knSeason.includes(s);
}

// ==========================================
// ROUTES
// ==========================================

/**
 * GET /api/crops/categories
 * Returns list of all categories with localized names and count of crops
 */
router.get('/categories', (req, res) => {
  const result = CATEGORIES_LIST.map(cat => {
    let count = 0;
    if (cat.id === 'all') {
      count = crops.length;
    } else {
      count = crops.filter(c => filterByCategory(c, cat.id)).length;
    }
    return {
      id: cat.id,
      name: cat.name,
      emoji: cat.emoji,
      count
    };
  });

  res.json({ success: true, count: result.length, data: result });
});

/**
 * GET /api/crops/search
 * Fast instant search and autocomplete suggestions
 * Query params: ?q=query&limit=8
 */
router.get('/search', (req, res) => {
  const query = (req.query.q || '').trim();
  const limit = parseInt(req.query.limit, 10) || 8;

  if (!query) {
    return res.json({ success: true, count: 0, data: [], suggestions: [] });
  }

  const matchingCrops = crops.filter(crop => matchCrop(crop, query));
  const limitedResults = matchingCrops.slice(0, limit);

  // Generate clean autocomplete suggestions
  const suggestions = limitedResults.map(c => ({
    id: c.id,
    nameEn: c.name.en,
    nameKn: c.name.kn,
    scientificName: c.scientificName,
    category: c.category,
    categoryName: c.categoryName,
    emoji: c.emoji,
    display: `${c.name.en} – ${c.name.kn}`
  }));

  res.json({
    success: true,
    count: matchingCrops.length,
    query,
    data: limitedResults,
    suggestions
  });
});

/**
 * GET /api/crops/category/:category
 * Filter crops by category (e.g. vegetables, pulses, cereals, plantation)
 */
router.get('/category/:category', (req, res) => {
  const category = req.params.category.toLowerCase().trim();
  const filtered = crops.filter(c => filterByCategory(c, category));

  res.json({
    success: true,
    category,
    count: filtered.length,
    data: filtered
  });
});

/**
 * POST /api/crops/discover
 * Smart Agricultural Discovery Assistant
 * Suggests crops based on soil type, season, water availability, district, or farmer question
 */
router.post('/discover', async (req, res) => {
  const { soil, season, water, district, question, language = 'kn' } = req.body || {};

  // 1. Deterministic Rule-Based Agronomic Matching
  let matched = [...crops];

  if (soil) {
    const sTerm = soil.toLowerCase().trim();
    matched = matched.filter(c => {
      const enSoil = (c.soil?.en || '').toLowerCase();
      const knSoil = (c.soil?.kn || '').toLowerCase();
      if (sTerm.includes('red') || sTerm.includes('ಕೆಂಪು')) {
        return enSoil.includes('red') || knSoil.includes('ಕೆಂಪು') || enSoil.includes('laterite');
      }
      if (sTerm.includes('black') || sTerm.includes('ಕಪ್ಪು')) {
        return enSoil.includes('black') || knSoil.includes('ಕಪ್ಪು') || enSoil.includes('vertisol');
      }
      if (sTerm.includes('sandy') || sTerm.includes('ಮರಳು')) {
        return enSoil.includes('sandy') || knSoil.includes('ಮರಳು') || enSoil.includes('loam');
      }
      if (sTerm.includes('clay') || sTerm.includes('ಜೇಡಿ')) {
        return enSoil.includes('clay') || knSoil.includes('ಜೇಡಿ') || enSoil.includes('alluvial');
      }
      return enSoil.includes(sTerm) || knSoil.includes(sTerm);
    });
  }

  if (season && season !== 'all') {
    matched = matched.filter(c => filterBySeason(c, season));
  }

  if (water) {
    const wTerm = water.toLowerCase().trim();
    matched = matched.filter(c => {
      const enWater = (c.water?.en || '').toLowerCase();
      const knWater = (c.water?.kn || '').toLowerCase();
      if (wTerm.includes('low') || wTerm.includes('ಕಡಿಮೆ') || wTerm.includes('dry')) {
        return enWater.includes('low') || knWater.includes('ಕಡಿಮೆ') || enWater.includes('drought') || enWater.includes('rainfed');
      }
      if (wTerm.includes('high') || wTerm.includes('ಹೆಚ್ಚು')) {
        return enWater.includes('high') || knWater.includes('ಹೆಚ್ಚು') || enWater.includes('continuous');
      }
      return true;
    });
  }

  if (district) {
    const dTerm = district.toLowerCase().trim();
    const districtMatches = matched.filter(c => {
      const enDist = (c.suitableDistricts?.en || []).map(d => d.toLowerCase());
      const knDist = (c.suitableDistricts?.kn || []).map(d => d.toLowerCase());
      return enDist.some(d => d.includes(dTerm)) || knDist.some(d => d.includes(dTerm));
    });
    if (districtMatches.length > 0) {
      matched = districtMatches;
    }
  }

  // Fallback if filters were overly restrictive
  if (matched.length === 0) {
    matched = crops.slice(0, 6);
  }

  const topCrops = matched.slice(0, 8);

  // Default localized summary message
  let summary = {
    en: `Based on your farming conditions (Soil: ${soil || 'Any'}, Season: ${season || 'All'}, Water: ${water || 'Standard'}), we recommend ${topCrops.length} high-yielding, regionally suitable crops for Karnataka.`,
    kn: `ನಿಮ್ಮ ಜಮೀನಿನ ವಾತಾವರಣಕ್ಕೆ (ಮಣ್ಣು: ${soil || 'ಎಲ್ಲಾ'}, ಹಂಗಾಮು: ${season || 'ಎಲ್ಲಾ'}, ನೀರು: ${water || 'ಸಾಮಾನ್ಯ'}) ಅನುಗುಣವಾಗಿ ಕರ್ನಾಟಕಕ್ಕೆ ಸೂಕ್ತವಾದ ${topCrops.length} ಪ್ರಮುಖ ಬೆಳೆಗಳನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ.`
  };

  // Optional AI Enrichment if farmer asked a specific question and Gemini is configured
  const apiKey = getGeminiApiKey();
  let aiExplanation = null;

  if (apiKey && question && question.trim().length > 3) {
    try {
      const prompt = `You are a Senior Agronomist at UAS Bangalore / UAS Dharwad for Karnataka, India.
A farmer has requested advice: "${question}".
Parameters: Soil: ${soil || 'Not specified'}, Season: ${season || 'Not specified'}, Water: ${water || 'Not specified'}, District: ${district || 'Karnataka'}.
Matching crops from verified dataset: ${topCrops.map(c => c.name.en + ' (' + c.name.kn + ')').join(', ')}.

Provide a helpful, practical 2-paragraph agricultural advisory in ${language === 'kn' ? 'Kannada' : 'English'}.
Emphasize soil testing, moisture conservation, and package of practices. Keep recommendations realistic and regionally authentic.`;

      const postData = JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.3, maxOutputTokens: 600 }
      });

      const aiResponse = await new Promise((resolve) => {
        const req = https.request({
          hostname: 'generativelanguage.googleapis.com',
          path: `/v1beta/models/${DEFAULT_GEMINI_MODEL}:generateContent?key=${apiKey}`,
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(postData)
          },
          timeout: 7000
        }, (res) => {
          let data = '';
          res.on('data', chunk => data += chunk);
          res.on('end', () => {
            if (res.statusCode === 200) {
              try {
                const parsed = JSON.parse(data);
                const txt = parsed.candidates?.[0]?.content?.parts?.[0]?.text;
                resolve(txt || null);
              } catch (e) {
                resolve(null);
              }
            } else {
              resolve(null);
            }
          });
        });

        req.on('error', () => resolve(null));
        req.on('timeout', () => { req.destroy(); resolve(null); });
        req.write(postData);
        req.end();
      });

      if (aiResponse) {
        aiExplanation = aiResponse;
      }
    } catch (e) {
      // Gracefully continue with deterministic rules
    }
  }

  res.json({
    success: true,
    count: topCrops.length,
    summary: language === 'kn' ? summary.kn : summary.en,
    aiExplanation,
    isLiveAI: !!aiExplanation,
    data: topCrops
  });
});

/**
 * GET /api/crops
 * GET all crops with optional search, category, season, and pagination
 * Query params: ?q=term&category=cat&season=season&page=1&limit=12
 */
router.get('/', (req, res) => {
  const { q, category, season, page, limit } = req.query;

  // Filter pipeline
  let filtered = crops;

  if (q) {
    filtered = filtered.filter(c => matchCrop(c, q));
  }

  if (category && category !== 'all') {
    filtered = filtered.filter(c => filterByCategory(c, category));
  }

  if (season && season !== 'all') {
    filtered = filtered.filter(c => filterBySeason(c, season));
  }

  const totalCount = filtered.length;

  // Pagination support if explicitly requested
  if (page || limit) {
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 12));
    const startIndex = (pageNum - 1) * limitNum;
    const paginatedData = filtered.slice(startIndex, startIndex + limitNum);

    return res.json({
      success: true,
      count: paginatedData.length,
      totalCount,
      page: pageNum,
      totalPages: Math.ceil(totalCount / limitNum),
      hasMore: startIndex + limitNum < totalCount,
      data: paginatedData
    });
  }

  // If no pagination parameters, return full result array (100% backward compatible with original route)
  res.json({
    success: true,
    count: filtered.length,
    data: filtered
  });
});

/**
 * GET /api/crops/:id
 * GET single crop details by ID (case-insensitive)
 */
router.get('/:id', (req, res) => {
  const reqId = req.params.id.toLowerCase().trim();
  const crop = crops.find(c => c.id.toLowerCase() === reqId);

  if (!crop) {
    return res.status(404).json({ success: false, message: 'Crop not found' });
  }

  res.json({ success: true, data: crop });
});

module.exports = router;
