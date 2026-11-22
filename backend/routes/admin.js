const express = require('express');
const router = express.Router();

// Admin login
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'admin123') {
    return res.json({
      success: true,
      token: 'agroguide-admin-token-secure-jwt',
      user: {
        username: 'admin',
        role: 'Agricultural Officer / System Admin',
        name: 'Karnataka Agriculture Extension Admin'
      }
    });
  }
  return res.status(401).json({
    success: false,
    message: 'Invalid credentials. Default prototype login: admin / admin123'
  });
});

module.exports = router;

