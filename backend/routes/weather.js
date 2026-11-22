const express = require('express');
const router = express.Router();
const weatherData = require('../data/weather');

router.get('/', (req, res) => {
  res.json({ success: true, data: weatherData });
});

module.exports = router;

