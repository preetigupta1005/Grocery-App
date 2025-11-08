import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

// Define seller schema
const sellerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
}, { timestamps: true });

const Seller = mongoose.model("Seller", sellerSchema);

const createSeller = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    // Check if seller already exists
    const existingSeller = await Seller.findOne({ email: "newseller@gmail.com" });
    
    if (existingSeller) {
      console.log("Seller already exists");
      process.exit(0);
    }

    // Create seller (in a real app, you would hash the password)
    const newSeller = new Seller({
      name: "New Seller",
      email: "newseller@gmail.com",
      password: "newseller123" // In a real app, this should be hashed
    });

    await newSeller.save();
    
    console.log("Seller created successfully!");
    console.log("Email: newseller@gmail.com");
    console.log("Password: newseller123");
    
    process.exit(0);
  } catch (error) {
    console.error("Error creating seller:", error);
    process.exit(1);
  }
};

createSeller();