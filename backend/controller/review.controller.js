import Review from "../models/review.model.js";
import Product from "../models/product.model.js";

// Add a review
export const addReview = async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;
    const userId = req.user._id;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    // Check if user has already reviewed this product
    const existingReview = await Review.findOne({ product: productId, user: userId });
    if (existingReview) {
      return res.status(400).json({ success: false, message: "You have already reviewed this product" });
    }

    // Create new review
    const review = new Review({
      product: productId,
      user: userId,
      rating,
      comment
    });

    const savedReview = await review.save();

    // Populate user info for response
    await savedReview.populate("user", "name");

    res.status(201).json({ 
      success: true, 
      message: "Review added successfully",
      review: savedReview
    });
  } catch (error) {
    console.error("Error in addReview:", error);
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: "You have already reviewed this product" });
    }
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get reviews for a product
export const getProductReviews = async (req, res) => {
  try {
    const { productId } = req.params;
    
    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const reviews = await Review.find({ product: productId })
      .populate("user", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, reviews });
  } catch (error) {
    console.error("Error in getProductReviews:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get average rating for a product
export const getProductRating = async (req, res) => {
  try {
    const { productId } = req.params;
    
    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const result = await Review.aggregate([
      { $match: { product: mongoose.Types.ObjectId(productId) } },
      {
        $group: {
          _id: null,
          averageRating: { $avg: "$rating" },
          totalReviews: { $sum: 1 }
        }
      }
    ]);

    const ratingData = result.length > 0 
      ? { averageRating: result[0].averageRating, totalReviews: result[0].totalReviews }
      : { averageRating: 0, totalReviews: 0 };

    res.status(200).json({ success: true, ...ratingData });
  } catch (error) {
    console.error("Error in getProductRating:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Mark review as helpful
export const markReviewHelpful = async (req, res) => {
  try {
    const { reviewId } = req.body;
    const userId = req.user._id;

    const review = await Review.findById(reviewId);
    if (!review) {
      return res.status(404).json({ success: false, message: "Review not found" });
    }

    // Remove from not helpful if previously marked
    review.notHelpful = review.notHelpful.filter(
      (id) => id.toString() !== userId.toString()
    );

    // Add to helpful if not already there
    if (!review.helpful.includes(userId)) {
      review.helpful.push(userId);
      await review.save();
    }

    res.status(200).json({ 
      success: true, 
      message: "Review marked as helpful",
      helpfulCount: review.helpful.length,
      notHelpfulCount: review.notHelpful.length
    });
  } catch (error) {
    console.error("Error in markReviewHelpful:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Mark review as not helpful
export const markReviewNotHelpful = async (req, res) => {
  try {
    const { reviewId } = req.body;
    const userId = req.user._id;

    const review = await Review.findById(reviewId);
    if (!review) {
      return res.status(404).json({ success: false, message: "Review not found" });
    }

    // Remove from helpful if previously marked
    review.helpful = review.helpful.filter(
      (id) => id.toString() !== userId.toString()
    );

    // Add to not helpful if not already there
    if (!review.notHelpful.includes(userId)) {
      review.notHelpful.push(userId);
      await review.save();
    }

    res.status(200).json({ 
      success: true, 
      message: "Review marked as not helpful",
      helpfulCount: review.helpful.length,
      notHelpfulCount: review.notHelpful.length
    });
  } catch (error) {
    console.error("Error in markReviewNotHelpful:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};