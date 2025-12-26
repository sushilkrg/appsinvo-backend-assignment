import mongoose from "mongoose";
import { config } from "./env.config.js";

export const connectDB = async () => {
  try {
    const dbConnection = await mongoose.connect(config.mongodb.uri);
    console.log(`MongoDB Connected: ${dbConnection?.connection.host}`);

    // Connection event handlers
    mongoose.connection.on("error", (err) => {
      console.error(`MongoDB Error: ${err}`);
    });

    mongoose.connection.on("disconnected", () => {
      console.log("MongoDB Disconnected");
    });
  } catch (error) {
    console.error(`Database Connection Failed: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
