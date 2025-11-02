// routes/donors.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');

const BANGALORE_PROXIMITY_MAP = {
  '560078': ['560078','560076','560041','560083'],
  '560066': ['560066','560037','560048','560087'],
  '560001': ['560001','560002','560005','560008'],
  '560037': ['560037','560066','560048'],
  '560041': ['560041','560076','560078'],
  '560076': ['560076','560078','560041'],
};

const canDonateTo = {
  'O-': ['O-','O+','A-','A+','B-','B+','AB-','AB+'],
  'O+': ['O+','A+','B+','AB+'],
  'A-': ['A-','A+','AB-','AB+'],
  'A+': ['A+','AB+'],
  'B-': ['B-','B+','AB-','AB+'],
  'B+': ['B+','AB+'],
  'AB-': ['AB-','AB+'],
  'AB+': ['AB+']
};

function isCompatible(donorType, neededType) {
  return canDonateTo[donorType] && canDonateTo[donorType].includes(neededType);
}

// GET /api/donors?pinCode=560078&bloodTypeNeeded=A+
router.get('/', async (req, res) => {
  try {
    const { pinCode, bloodTypeNeeded } = req.query;
    const nearby = BANGALORE_PROXIMITY_MAP[pinCode] || [pinCode];

    const DONATION_COOLDOWN_MS = 90 * 24 * 60 * 60 * 1000;
    const now = Date.now();

    // Find verified users in nearby pins with basic age/weight filters
    const candidates = await User.find({
      userRole: { $ne: 'Admin' },
      isVerified: true,
      pinCode: { $in: nearby },
      weight: { $gte: 50 },
      age: { $gte: 18, $lte: 65 }
    });

    const matching = candidates.filter(d => {
      if (!d.bloodType) return false;
      if (!isCompatible(d.bloodType, bloodTypeNeeded)) return false;
      if (!d.lastDonationTime) return true;
      return (d.lastDonationTime + DONATION_COOLDOWN_MS) < now;
    });

    res.json({ success: true, donors: matching });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
