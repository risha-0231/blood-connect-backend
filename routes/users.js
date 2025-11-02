// routes/users.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const crypto = require('crypto');

// Signup / Register
router.post('/signup', async (req, res) => {
  try {
    const body = req.body;
    if (!body.userId) body.userId = crypto.randomUUID();
    const exists = await User.findOne({ phone: body.phone });
    // allow duplicate phone? we treat phone unique here:
    if (exists) {
      // Update existing profile if same phone+name?
      return res.status(400).json({ success: false, message: 'Phone already registered' });
    }
    const user = new User({ ...body, updatedAt: Date.now() });
    await user.save();
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Login by name + phone
router.post('/login', async (req, res) => {
  try {
    const { name, phone } = req.body;
    const user = await User.findOne({ phone, name: { $regex: `^${name}$`, $options: 'i' } });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get all users (admin)
router.get('/', async (req, res) => {
  try {
    const users = await User.find().sort({ updatedAt: -1 });
    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get single user by userId
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findOne({ userId: req.params.id });
    if (!user) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Update user
router.put('/:id', async (req, res) => {
  try {
    const updated = await User.findOneAndUpdate({ userId: req.params.id }, req.body, { new: true });
    res.json({ success: true, user: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Delete user
router.delete('/:id', async (req, res) => {
  try {
    await User.deleteOne({ userId: req.params.id });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
