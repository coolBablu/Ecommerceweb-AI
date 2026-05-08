const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

let isConnected = false;
let memoryServer = null;

async function connectToDatabase() {
  if (isConnected) return;

  const mongoUri = process.env.BACKEND_MONGODB_URI || process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error("Missing BACKEND_MONGODB_URI or MONGODB_URI for backend server.");
  }

  try {
    await mongoose.connect(mongoUri);
  } catch (error) {
    const isDev = process.env.NODE_ENV !== "production";
    if (!isDev) throw error;
    memoryServer = await MongoMemoryServer.create();
    await mongoose.connect(memoryServer.getUri());
  }
  isConnected = true;
}

module.exports = { connectToDatabase };
