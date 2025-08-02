const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    console.log('Please check:');
    console.log('1. Your MongoDB URI is correct');
    console.log('2. Your IP is whitelisted in MongoDB Atlas');
    console.log('3. Your network connection is stable');
    // Don't exit the process, let it continue running
    // process.exit(1);
  }
};

module.exports = connectDB;