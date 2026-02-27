const mongoose = require('mongoose');

const resolveMongoUri = () => process.env.MONGO_URI || process.env.MONGODB_URI;

const connectDB = async () => {
  const mongoUri = resolveMongoUri();

  if (!mongoUri) {
    console.error(
      'MongoDB connection failed: Missing MONGO_URI (or MONGODB_URI). ' +
        'Create backend/.env from backend/.env.example and set your MongoDB connection string.'
    );
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
