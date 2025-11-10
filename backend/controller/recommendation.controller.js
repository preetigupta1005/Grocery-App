import Recommendation from "../models/recommendation.model.js";
import Product from "../models/product.model.js";

// Get user recommendations
export const getUserRecommendations = async (req, res, next) => {
  try {
    const userId = req.user._id;
    
    // Find or create recommendation record for user
    let recommendation = await Recommendation.findOne({ userId });
    if (!recommendation) {
      recommendation = new Recommendation({ userId });
      await recommendation.save();
    }
    
    // Get all products
    const allProducts = await Product.find({ inStock: true }).lean();
    
    // Calculate recommendation scores for each product
    const scoredProducts = allProducts.map(product => {
      let score = 0;
      
      // Score based on viewed products (weight: 3)
      const viewedProduct = recommendation.viewedProducts.find(
        item => item.productId.toString() === product._id.toString()
      );
      if (viewedProduct) {
        score += viewedProduct.viewCount * 3;
      }
      
      // Score based on purchased products (weight: 10)
      const purchasedProduct = recommendation.purchasedProducts.find(
        item => item.productId.toString() === product._id.toString()
      );
      if (purchasedProduct) {
        score += purchasedProduct.quantity * 10;
      }
      
      // Score based on cart products (weight: 5)
      const cartProduct = recommendation.cartProducts.find(
        item => item.productId.toString() === product._id.toString()
      );
      if (cartProduct) {
        score += 5;
      }
      
      // Score based on wishlist products (weight: 7)
      const wishlistProduct = recommendation.wishlistProducts.find(
        item => item.productId.toString() === product._id.toString()
      );
      if (wishlistProduct) {
        score += 7;
      }
      
      // Score based on preferred categories (weight: 2)
      const preferredCategory = recommendation.preferredCategories.find(
        item => item.category === product.category
      );
      if (preferredCategory) {
        score += preferredCategory.score * 2;
      }
      
      // Score based on preferred brands (weight: 2)
      const preferredBrand = recommendation.preferredBrands.find(
        item => item.brand === product.brand
      );
      if (preferredBrand) {
        score += preferredBrand.score * 2;
      }
      
      return { ...product, score };
    });
    
    // Sort by score and take top 10
    const recommendedProducts = scoredProducts
      .sort((a, b) => b.score - a.score)
      .slice(0, 10)
      .map(product => {
        // Remove the score property before sending to frontend
        const { score, ...productWithoutScore } = product;
        return productWithoutScore;
      });
    
    res.status(200).json({
      success: true,
      recommendations: recommendedProducts
    });
  } catch (error) {
    console.error("Error in getUserRecommendations:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Update viewed product
export const updateViewedProduct = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { productId } = req.body;
    
    // Validate productId
    if (!productId) {
      return res.status(400).json({ message: "Product ID is required", success: false });
    }
    
    // Find or create recommendation record for user
    let recommendation = await Recommendation.findOne({ userId });
    if (!recommendation) {
      recommendation = new Recommendation({ userId });
    }
    
    // Update viewed product
    await recommendation.updateViewedProduct(productId);
    
    // Also update preferred category and brand
    const product = await Product.findById(productId);
    if (product) {
      await recommendation.updatePreferredCategory(product.category);
      if (product.brand) {
        await recommendation.updatePreferredBrand(product.brand);
      }
    }
    
    res.status(200).json({
      success: true,
      message: "Viewed product updated successfully"
    });
  } catch (error) {
    console.error("Error in updateViewedProduct:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Update purchased product (for use by other controllers)
export const updatePurchasedProductFromOrder = async (userId, productId, quantity) => {
  try {
    // Find or create recommendation record for user
    let recommendation = await Recommendation.findOne({ userId });
    if (!recommendation) {
      recommendation = new Recommendation({ userId });
    }
    
    // Update purchased product
    await recommendation.updatePurchasedProduct(productId, quantity || 1);
    
    // Also update preferred category and brand
    const product = await Product.findById(productId);
    if (product) {
      await recommendation.updatePreferredCategory(product.category);
      if (product.brand) {
        await recommendation.updatePreferredBrand(product.brand);
      }
    }
  } catch (error) {
    console.error("Error updating purchased product for recommendations:", error);
  }
};

// Update purchased product
export const updatePurchasedProduct = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { productId, quantity } = req.body;
    
    // Validate input
    if (!productId) {
      return res.status(400).json({ message: "Product ID is required", success: false });
    }
    
    // Find or create recommendation record for user
    let recommendation = await Recommendation.findOne({ userId });
    if (!recommendation) {
      recommendation = new Recommendation({ userId });
    }
    
    // Update purchased product
    await recommendation.updatePurchasedProduct(productId, quantity || 1);
    
    // Also update preferred category and brand
    const product = await Product.findById(productId);
    if (product) {
      await recommendation.updatePreferredCategory(product.category);
      if (product.brand) {
        await recommendation.updatePreferredBrand(product.brand);
      }
    }
    
    res.status(200).json({
      success: true,
      message: "Purchased product updated successfully"
    });
  } catch (error) {
    console.error("Error in updatePurchasedProduct:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Update cart product
export const updateCartProduct = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { productId } = req.body;
    
    // Validate productId
    if (!productId) {
      return res.status(400).json({ message: "Product ID is required", success: false });
    }
    
    // Find or create recommendation record for user
    let recommendation = await Recommendation.findOne({ userId });
    if (!recommendation) {
      recommendation = new Recommendation({ userId });
    }
    
    // Update cart product
    await recommendation.updateCartProduct(productId);
    
    // Also update preferred category and brand
    const product = await Product.findById(productId);
    if (product) {
      await recommendation.updatePreferredCategory(product.category);
      if (product.brand) {
        await recommendation.updatePreferredBrand(product.brand);
      }
    }
    
    res.status(200).json({
      success: true,
      message: "Cart product updated successfully"
    });
  } catch (error) {
    console.error("Error in updateCartProduct:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Update wishlist product
export const updateWishlistProduct = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { productId } = req.body;
    
    // Validate productId
    if (!productId) {
      return res.status(400).json({ message: "Product ID is required", success: false });
    }
    
    // Find or create recommendation record for user
    let recommendation = await Recommendation.findOne({ userId });
    if (!recommendation) {
      recommendation = new Recommendation({ userId });
    }
    
    // Update wishlist product
    await recommendation.updateWishlistProduct(productId);
    
    // Also update preferred category and brand
    const product = await Product.findById(productId);
    if (product) {
      await recommendation.updatePreferredCategory(product.category);
      if (product.brand) {
        await recommendation.updatePreferredBrand(product.brand);
      }
    }
    
    res.status(200).json({
      success: true,
      message: "Wishlist product updated successfully"
    });
  } catch (error) {
    console.error("Error in updateWishlistProduct:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};