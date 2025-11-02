// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const usersRouter = require('./routes/users');
const requestsRouter = require('./routes/requests');
const donorsRouter = require('./routes/donors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect
(async function connect() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, { });
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('❌ MongoDB connection error', err);
    process.exit(1);
  }
})();

// Routes
app.use('/api/users', usersRouter);
app.use('/api/requests', requestsRouter);
app.use('/api/donors', donorsRouter);

// simple root
app.get('/', (req, res) => res.send('Blood Connect backend is running'));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
