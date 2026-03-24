const mongoose = require('mongoose');
const logger = require('./logger');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/nexgile_manufacturing', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      connectTimeoutMS: 10000,
      serverSelectionTimeoutMS: 5000,
    });
    logger.info('✓ MongoDB connected successfully');
    return mongoose.connection;
  } catch (error) {
    logger.error('✗ MongoDB connection failed:', error.message);
    throw error;
  }
};

module.exports = connectDB;
