import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/agrotrade";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);

    // Test the connection
    await mongoose.connection.db.admin().ping();
    console.log('MongoDB ping successful');

    return conn;
  } catch (error) {
    console.error("MongoDB connection error:", error);
    console.error("MongoDB URI:", MONGODB_URI);
    // Don't exit in development, just log the error
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    }
  }
};

export const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    console.log("MongoDB Disconnected");
  } catch (error) {
    console.error("MongoDB disconnection error:", error);
  }
};
