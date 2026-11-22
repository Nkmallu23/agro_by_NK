const express = require('express');
const router = express.Router();

// In-memory farmer store with local persistence
const farmers = new Map();

// POST or update farmer profile
router.post('/', (req, res) => {
  const { id, name, village, district, preferredLanguage, crops } = req.body;
  if (!name || !village) {
    return res.status(400).json({ success: false, message: 'Name and village are required fields' });
  }

  const farmerId = id || `farmer_${Date.now()}`;
  const farmerData = {
    id: farmerId,
    name,
    village,
    district: district || 'Bengaluru Rural',
    preferredLanguage: preferredLanguage || 'kn',
    crops: crops || [],
    updatedAt: new Date().toISOString()
  };

  farmers.set(farmerId, farmerData);
  res.json({ success: true, message: 'Farmer profile saved successfully', data: farmerData });
});

// GET farmer profile by ID
router.get('/:id', (req, res) => {
  const farmer = farmers.get(req.params.id);
  if (!farmer) {
    return res.status(404).json({ success: false, message: 'Farmer profile not found' });
  }
  res.json({ success: true, data: farmer });
});

module.exports = router;

