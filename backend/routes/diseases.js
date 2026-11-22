const express = require('express');
const router = express.Router();
const diseases = require('../data/diseases');

router.get('/', (req, res) => {
  res.json({ success: true, count: diseases.length, data: diseases });
});

router.get('/:crop', (req, res) => {
  const cropDiseases = diseases.filter(d => d.crop.toLowerCase() === req.params.crop.toLowerCase());
  res.json({ success: true, count: cropDiseases.length, data: cropDiseases });
});

module.exports = router;

