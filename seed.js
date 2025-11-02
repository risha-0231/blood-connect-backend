// seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

(async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to DB for seeding');

    const admin = {
      userId: 'admin-id-123',
      userRole: 'Admin',
      name: 'Local Admin',
      phone: '0000000000',
      pinCode: process.env.ADMIN_KEY || '999999',
      isVerified: true,
      updatedAt: Date.now()
    };

    const sample = [
      admin,
      { userId: require('crypto').randomUUID(), name: 'Arjun S.', phone: '9000000781', pinCode: '560078', bloodType: 'O+', age: 30, weight:70, isVerified:true, updatedAt: Date.now() },
      { userId: require('crypto').randomUUID(), name: 'Deepa D.', phone: '9000000785', pinCode: '560078', bloodType: 'O-', age: 33, weight:62, isVerified:true, lastDonationTime: Date.now() - (30*24*60*60*1000), updatedAt: Date.now() },
      { userId: require('crypto').randomUUID(), name: 'Unverified U.', phone: '9100000000', pinCode: '560041', bloodType: 'A+', age:45, weight:85, isVerified:false, updatedAt: Date.now() },
      { userId: require('crypto').randomUUID(), name: 'Nisha M.', phone: '9200000066', pinCode: '560066', bloodType: 'B+', age:25, weight:55, isVerified:true, updatedAt: Date.now() }
    ];

    await User.deleteMany({});
    await User.insertMany(sample);
    console.log('Seeded sample users');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
