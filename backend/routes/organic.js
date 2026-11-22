const express = require('express');
const router = express.Router();
const organicData = require('../data/organic');

router.get('/', (req, res) => {
  res.json({ success: true, data: organicData });
});

module.exports = router;

