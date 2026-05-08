import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

type MongooseCache = {
  conn: mongoose.Mongoose | null;
  promise: Promise<mongoose.Mongoose> | null;
};

const globalWithMongoose = globalThis as typeof globalThis & {
  mongoose?: MongooseCache;
};

const cached: MongooseCache = globalWithMongoose.mongoose ?? { conn: null, promise: null };
globalWithMongoose.mongoose = cached;
let memoryServerPromise: Promise<MongoMemoryServer> | null = null;

async function connectWithFallback(mongoUri: string) {
  const options = {
    bufferCommands: false,
    serverSelectionTimeoutMS: 10000,
  };

  try {
    return await mongoose.connect(mongoUri, options);
  } catch (error) {
    const canUseInMemoryFallback =
      process.env.NODE_ENV !== "production" &&
      /localhost|127\.0\.0\.1/.test(mongoUri);

    if (!canUseInMemoryFallback) {
      throw error;
    }

    if (!memoryServerPromise) {
      memoryServerPromise = MongoMemoryServer.create({
        instance: { dbName: "kiddo-mart" },
      });
    }

    const memoryServer = await memoryServerPromise;
    return mongoose.connect(memoryServer.getUri(), options);
  }
}

export async function connectToDatabase() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error("Please define MONGODB_URI in your environment.");
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    mongoose.set("strictQuery", true);
    cached.promise = connectWithFallback(mongoUri);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
