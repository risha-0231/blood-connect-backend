// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  userRole: { type: String, default: 'User' }, // 'User' | 'Admin'
  name: { type: String, required: true },
  phone: { type: String, required: true },
  age: Number,
  gender: String,
  weight: Number,
  pinCode: String,
  bloodType: String,
  address: String,
  lastDonationDate: String,
  lastDonationTime: { type: Number, default: 0 },
  isVerified: { type: Boolean, default: false },
  isRequestActive: { type: Boolean, default: false },
  isPendingAdminApproval: { type: Boolean, default: false },
  bloodTypeNeeded: String,
  requestPinCode: String,
  updatedAt: { type: Number, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
