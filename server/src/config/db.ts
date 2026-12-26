import mongoose from 'mongoose';

let isMongoConnected = false;

export async function connectMongoDB(): Promise<boolean> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.info('[mongo] MONGODB_URI not set — running without MongoDB persistence.');
    return false;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 4000,
    });
    isMongoConnected = true;
    console.info('[mongo] Connected to MongoDB.');
    return true;
  } catch (err) {
    isMongoConnected = false;
    console.warn('[mongo] Connection failed, continuing gracefully:', (err as Error).message);
    return false;
  }
}

export function getMongoStatus(): boolean {
  return isMongoConnected && mongoose.connection.readyState === 1;
}
