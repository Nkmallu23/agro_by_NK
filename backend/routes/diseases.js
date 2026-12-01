const express = require('express');
const router = express.Router();
const {
  getKnowledgeStats,
  getAllCropsWithCoverage,
  queryProblems,
  getProblemById,
  generateCoverageAuditReport
} = require('../services/agriculturalKnowledgeService');

// GET live database coverage statistics (never hardcoded)
router.get('/stats', (req, res) => {
  res.json({
    success: true,
    stats: getKnowledgeStats()
  });
});

// GET all 75 supported crops with per-crop problem counts
router.get('/crops', (req, res) => {
  const crops = getAllCropsWithCoverage();
  res.json({
    success: true,
    count: crops.length,
    crops
  });
});

// GET complete per-crop coverage audit
router.get('/coverage', (req, res) => {
  res.json({
    success: true,
    audit: generateCoverageAuditReport()
  });
});

// GET single problem detail by ID
router.get('/problem/:id', (req, res) => {
  const problem = getProblemById(req.params.id);
  if (!problem) {
    return res.status(404).json({
      success: false,
      message: `Crop problem record not found: ${req.params.id}`
    });
  }
  res.json({
    success: true,
    data: problem
  });
});

// GET unified crop diseases, pests & disorders with filtering & pagination
router.get('/', (req, res) => {
  const result = queryProblems(req.query || {});
  res.json({
    success: true,
    count: result.data.length,
    total: result.total,
    page: result.page,
    limit: result.limit,
    totalPages: result.totalPages,
    data: result.data
  });
});

// GET problems for a specific crop (backward-compatible)
router.get('/:crop', (req, res) => {
  const cropParam = (req.params.crop || '').toLowerCase();
  const result = queryProblems({ cropId: cropParam, limit: 100 });
  if (result.total === 0) {
    // Fallback search by crop name
    const byName = queryProblems({ q: cropParam, limit: 100 });
    return res.json({ success: true, count: byName.data.length, data: byName.data });
  }
  res.json({ success: true, count: result.data.length, data: result.data });
});

module.exports = router;
