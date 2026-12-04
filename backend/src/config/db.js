
import mongoose from 'mongoose';
import { env } from './env.js';

let connectionPromise = null;

export async function connectDb() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 12000,
    });
  }

  try {
    await connectionPromise;
    return mongoose.connection;
  } finally {
    connectionPromise = null;
  }
}
