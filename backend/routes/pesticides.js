const express = require('express');
const router = express.Router();
const pesticides = require('../data/pesticides');
const {
  getAdvisoryCrops,
  analyzePestAndRecommend,
  getProblemsForCrop,
  getPestsForCrop,
  getDiseasesForCrop,
  getProblemById,
  generateCropAdvisoryReport
} = require('../services/pesticideEngine');
const { evaluateSprayingAdvisory } = require('../services/sprayingAdvisoryService');

// 1. GET /api/pesticides/crops - Returns all selectable crops with categories, emojis, and known pests
router.get('/crops', (req, res) => {
  try {
    const crops = getAdvisoryCrops();
    res.json({
      success: true,
      count: crops.length,
      data: crops
    });
  } catch (err) {
    console.error('Error fetching advisory crops:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch crops list' });
  }
});

// 2. GET /api/pesticides/crops/:cropId/problems - Returns all problems for a crop (with stage, type, q, stageMode filters)
router.get('/crops/:cropId/problems', (req, res) => {
  try {
    const { cropId } = req.params;
    const { stage, type, q, stageMode } = req.query;
    const result = getProblemsForCrop(cropId, { stage, type, q, stageMode });
    if (!result) {
      return res.status(404).json({
        success: false,
        message: `Crop with ID '${cropId}' not found in protection catalog.`
      });
    }
    res.json({
      success: true,
      ...result
    });
  } catch (err) {
    console.error('Error fetching crop problems:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch crop problems: ' + err.message });
  }
});

// 3. GET /api/pesticides/crops/:cropId/pests - Returns insect pests & mites for a crop
router.get('/crops/:cropId/pests', (req, res) => {
  try {
    const { cropId } = req.params;
    const { stage, q } = req.query;
    const result = getPestsForCrop(cropId, { stage, q });
    if (!result) {
      return res.status(404).json({
        success: false,
        message: `Crop with ID '${cropId}' not found in protection catalog.`
      });
    }
    res.json({
      success: true,
      ...result
    });
  } catch (err) {
    console.error('Error fetching crop pests:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch crop pests: ' + err.message });
  }
});

// 4. GET /api/pesticides/crops/:cropId/diseases - Returns plant diseases for a crop
router.get('/crops/:cropId/diseases', (req, res) => {
  try {
    const { cropId } = req.params;
    const { stage, q } = req.query;
    const result = getDiseasesForCrop(cropId, { stage, q });
    if (!result) {
      return res.status(404).json({
        success: false,
        message: `Crop with ID '${cropId}' not found in protection catalog.`
      });
    }
    res.json({
      success: true,
      ...result
    });
  } catch (err) {
    console.error('Error fetching crop diseases:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch crop diseases: ' + err.message });
  }
});

// 5. GET /api/pesticides/problems/:problemId - Returns single problem profile by ID
router.get('/problems/:problemId', (req, res) => {
  try {
    const { problemId } = req.params;
    const problem = getProblemById(problemId);
    if (!problem) {
      return res.status(404).json({
        success: false,
        message: `Problem with ID '${problemId}' not found in protection catalog.`
      });
    }
    res.json({
      success: true,
      data: problem
    });
  } catch (err) {
    console.error('Error fetching problem details:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch problem details: ' + err.message });
  }
});

// 6. POST /api/pesticides/analyze - Main AI pest identification & intelligent advisory
router.post('/analyze', async (req, res) => {
  try {
    const { cropId } = req.body || {};
    if (!cropId) {
      return res.status(400).json({
        success: false,
        message: 'Crop selection is required before pest diagnosis.'
      });
    }

    const result = await analyzePestAndRecommend(req.body);
    res.json(result);
  } catch (err) {
    console.error('Pest analysis error:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to complete pest analysis: ' + err.message
    });
  }
});

// 7. POST /api/pesticides/advisory - Generates structured crop protection advisory report
router.post('/advisory', (req, res) => {
  try {
    const { cropId } = req.body || {};
    if (!cropId) {
      return res.status(400).json({
        success: false,
        message: 'Crop selection is required to generate advisory report.'
      });
    }

    const report = generateCropAdvisoryReport(req.body);
    res.json(report);
  } catch (err) {
    console.error('Advisory report generation error:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to generate advisory report: ' + err.message
    });
  }
});

// 7B. POST /api/pesticides/spraying-advisory - 4-step Spraying Advisory with strict PPQS/CIBRC verification
router.post('/spraying-advisory', (req, res) => {
  try {
    const result = evaluateSprayingAdvisory(req.body || {});
    res.json(result);
  } catch (err) {
    console.error('Spraying advisory error:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to evaluate spraying advisory: ' + err.message
    });
  }
});

// 8. GET /api/pesticides/:cropId - Existing backward-compatible route
router.get('/:cropId', (req, res) => {
  const cropId = req.params.cropId.toLowerCase();
  const advisory = pesticides[cropId];
  if (!advisory) {
    return res.status(404).json({
      success: false,
      message: 'No specific chemical pesticide advisory found for this crop. Always consult agricultural extension officers.'
    });
  }
  res.json({ success: true, cropId, data: advisory });
});

// 9. GET /api/pesticides - Existing backward-compatible route
router.get('/', (req, res) => {
  res.json({ success: true, data: pesticides });
});

module.exports = router;
