const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

const connectDB = require('./config/db');
const User = require('./models/Users'); // ✅ Corrected path
const Prescription = require('./models/Prescription'); // ✅ Added model

dotenv.config();

const app = express();

app.use(express.json());

// Connect to MongoDB
connectDB();

// Test route to add a user
app.get('/test-db', async (req, res) => {
  try {
    const user = new User({ name: 'Hello', email: 'test@example.com' });
    await user.save();
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ NEW: Get all prescriptions
app.get('/prescriptions', async (req, res) => {
  try {
    const prescriptions = await Prescription.find();
    res.json(prescriptions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
