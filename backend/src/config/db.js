import mongoose from 'mongoose';

export let databaseMode = 'memory';

export const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    databaseMode = 'memory';
    console.log('MONGODB_URI not set. Running in demo in-memory mode.');
    return;
  }

  try {
    await mongoose.connect(mongoUri);
    databaseMode = 'mongodb';
    console.log('MongoDB connected successfully.');
  } catch (error) {
    databaseMode = 'memory';
    console.warn('MongoDB connection failed. Falling back to demo in-memory mode.', error.message);
  }
};
