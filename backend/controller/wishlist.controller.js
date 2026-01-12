import Wishlist from "../models/wishlist.model.js";
import Product from "../models/product.model.js";

// Add product to wishlist
export const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user._id;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    // Find or create wishlist for user
    let wishlist = await Wishlist.findOne({ userId });
    if (!wishlist) {
      wishlist = new Wishlist({ userId, products: [] });
    }

    // Check if product is already in wishlist
    if (wishlist.products.includes(productId)) {
      return res.status(400).json({ success: false, message: "Product already in wishlist" });
    }

    // Add product to wishlist
    wishlist.products.push(productId);
    await wishlist.save();

    res.status(200).json({ 
      success: true, 
      message: "Product added to wishlist",
      wishlist 
    });
  } catch (error) {
    console.error("Error in addToWishlist:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Remove product from wishlist
export const removeFromWishlist = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user._id;

    const wishlist = await Wishlist.findOne({ userId });
    if (!wishlist) {
      return res.status(404).json({ success: false, message: "Wishlist not found" });
    }

    // Remove product from wishlist
    wishlist.products = wishlist.products.filter(
      (id) => id.toString() !== productId
    );
    await wishlist.save();

    res.status(200).json({ 
      success: true, 
      message: "Product removed from wishlist",
      wishlist 
    });
  } catch (error) {
    console.error("Error in removeFromWishlist:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get user's wishlist
export const getWishlist = async (req, res) => {
  try {
    const userId = req.user._id;

    const wishlist = await Wishlist.findOne({ userId }).populate("products");
    if (!wishlist) {
      return res.status(200).json({ success: true, wishlist: { products: [] } });
    }

    res.status(200).json({ success: true, wishlist });
  } catch (error) {
    console.error("Error in getWishlist:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};