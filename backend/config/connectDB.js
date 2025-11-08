import mongoose from "mongoose";

let connectionAttempts = 0;
const maxAttempts = 5;

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log("MongoDB connected successfully");
    connectionAttempts = 0; // Reset on successful connection
  } catch (error) {
    connectionAttempts++;
    console.error(`Attempt ${connectionAttempts} - Error connecting to MongoDB:`, error.message);
    
    if (connectionAttempts < maxAttempts) {
      console.log(`Retrying connection in 5 seconds... (${maxAttempts - connectionAttempts} attempts left)`);
      setTimeout(connectDB, 5000);
    } else {
      console.log("Max connection attempts reached. Database connection failed.");
      console.log("Please ensure MongoDB is installed and running, or check your connection string.");
      console.log("The application will continue running without database access.");
    }
  }
};

// Export a function to check connection status
export const isDBConnected = () => {
  return mongoose.connection.readyState === 1;
};