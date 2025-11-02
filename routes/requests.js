// routes/requests.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Create/update a user's urgent request (user side)
router.post('/', async (req, res) => {
  try {
    const { userId, bloodTypeNeeded, requestPinCode } = req.body;
    const updated = await User.findOneAndUpdate(
      { userId },
      {
        isRequestActive: true,
        isPendingAdminApproval: true,
        bloodTypeNeeded,
        requestPinCode,
        updatedAt: Date.now()
      },
      { new: true }
    );
    res.json({ success: true, user: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get pending requests (admin)
router.get('/pending', async (req, res) => {
  try {
    const pending = await User.find({ isRequestActive: true, isPendingAdminApproval: true });
    res.json({ success: true, requests: pending });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Approve a request (admin) — require admin key in body or header
router.put('/:userId/approve', async (req, res) => {
  try {
    const adminKey = req.headers['x-admin-key'] || req.body.adminKey;
    if (adminKey !== process.env.ADMIN_KEY) {
      return res.status(401).json({ success: false, message: 'Invalid admin key' });
    }
    const updated = await User.findOneAndUpdate({ userId: req.params.userId }, { isPendingAdminApproval: false }, { new: true });
    res.json({ success: true, user: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
