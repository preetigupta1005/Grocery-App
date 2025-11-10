import LoyaltyPoints from "../models/loyaltypoints.model.js";
import User from "../models/user.model.js";

// Get user's loyalty points balance
export const getLoyaltyPoints = async (req, res, next) => {
  try {
    const userId = req.user._id;
    
    let loyaltyPoints = await LoyaltyPoints.findOne({ userId });
    
    // If user doesn't have a loyalty points record, create one
    if (!loyaltyPoints) {
      loyaltyPoints = new LoyaltyPoints({ userId });
      await loyaltyPoints.save();
    }
    
    res.status(200).json({
      success: true,
      loyaltyPoints
    });
  } catch (error) {
    console.error("Error in getLoyaltyPoints:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Add loyalty points (for admins or system)
export const addLoyaltyPoints = async (req, res, next) => {
  try {
    const { userId, points, description } = req.body;
    
    // Validate input
    if (!userId || !points || !description) {
      return res.status(400).json({ message: "User ID, points, and description are required", success: false });
    }
    
    // Check if user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found", success: false });
    }
    
    // Find or create loyalty points record
    let loyaltyPoints = await LoyaltyPoints.findOne({ userId });
    if (!loyaltyPoints) {
      loyaltyPoints = new LoyaltyPoints({ userId });
    }
    
    // Add points
    await loyaltyPoints.addPoints(points, description);
    
    res.status(200).json({
      success: true,
      message: `${points} points added successfully`,
      loyaltyPoints
    });
  } catch (error) {
    console.error("Error in addLoyaltyPoints:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Spend loyalty points
export const spendLoyaltyPoints = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { points, description } = req.body;
    
    // Validate input
    if (!points || !description) {
      return res.status(400).json({ message: "Points and description are required", success: false });
    }
    
    // Find loyalty points record
    const loyaltyPoints = await LoyaltyPoints.findOne({ userId });
    if (!loyaltyPoints) {
      return res.status(404).json({ message: "Loyalty points record not found", success: false });
    }
    
    // Check if user has enough points
    if (loyaltyPoints.points < points) {
      return res.status(400).json({ message: "Insufficient loyalty points", success: false });
    }
    
    // Spend points
    await loyaltyPoints.spendPoints(points, description);
    
    res.status(200).json({
      success: true,
      message: `${points} points spent successfully`,
      loyaltyPoints
    });
  } catch (error) {
    console.error("Error in spendLoyaltyPoints:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get loyalty points transaction history
export const getTransactionHistory = async (req, res, next) => {
  try {
    const userId = req.user._id;
    
    const loyaltyPoints = await LoyaltyPoints.findOne({ userId });
    if (!loyaltyPoints) {
      return res.status(404).json({ message: "Loyalty points record not found", success: false });
    }
    
    res.status(200).json({
      success: true,
      transactions: loyaltyPoints.transactions
    });
  } catch (error) {
    console.error("Error in getTransactionHistory:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Award points for purchase
export const awardPointsForPurchase = async (userId, amount) => {
  try {
    // Calculate points (1 point per $1 spent)
    const points = Math.floor(amount);
    
    if (points <= 0) return;
    
    // Find or create loyalty points record
    let loyaltyPoints = await LoyaltyPoints.findOne({ userId });
    if (!loyaltyPoints) {
      loyaltyPoints = new LoyaltyPoints({ userId });
    }
    
    // Add points for purchase
    await loyaltyPoints.addPoints(points, `Points earned for $${amount.toFixed(2)} purchase`);
  } catch (error) {
    console.error("Error awarding points for purchase:", error);
  }
};