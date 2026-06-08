import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDb() {
  if (!env.mongoUri) {
    console.warn("MONGODB_URI missing. Server will use in-memory repositories.");
    return false;
  }

  try {
    await mongoose.connect(env.mongoUri);
    console.log("MongoDB connected");
    return true;
  } catch (error) {
    console.warn("MongoDB unavailable. Falling back to in-memory repositories.");
    console.warn(error.message);
    return false;
  }
}
