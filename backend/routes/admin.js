const express = require('express');
const router = express.Router();
const { verifyAdminCredentials, issueAdminToken, requireAdminAuth } = require('../middleware/adminAuth');

// Admin login (verifies server-side credentials and issues HMAC-SHA256 token)
router.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  const check = verifyAdminCredentials(username, password);

  if (!check.configured) {
    return res.status(503).json({
      success: false,
      message: 'Administrator login is disabled until ADMIN_PASSWORD is configured on the server.'
    });
  }

  if (check.ok) {
    const token = issueAdminToken(username);
    return res.json({
      success: true,
      token,
      user: {
        username,
        role: 'Agricultural Officer / System Admin',
        name: 'Karnataka Agriculture Extension Admin'
      }
    });
  }

  return res.status(401).json({
    success: false,
    message: 'Invalid administrator credentials.'
  });
});

// Verify active session token
router.get('/verify', requireAdminAuth, (req, res) => {
  res.json({
    success: true,
    user: req.adminUser
  });
});

module.exports = router;
