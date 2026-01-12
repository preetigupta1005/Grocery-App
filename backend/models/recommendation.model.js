import mongoose from "mongoose";

const recommendationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  // Products viewed by the user
  viewedProducts: [{
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product"
    },
    viewedAt: {
      type: Date,
      default: Date.now
    },
    viewCount: {
      type: Number,
      default: 1
    }
  }],
  // Products purchased by the user
  purchasedProducts: [{
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product"
    },
    purchasedAt: {
      type: Date,
      default: Date.now
    },
    quantity: {
      type: Number,
      default: 1
    }
  }],
  // Products added to cart by the user
  cartProducts: [{
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product"
    },
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  // Products added to wishlist by the user
  wishlistProducts: [{
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product"
    },
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  // Categories the user is interested in
  preferredCategories: [{
    category: String,
    score: {
      type: Number,
      default: 1
    }
  }],
  // Brands the user prefers
  preferredBrands: [{
    brand: String,
    score: {
      type: Number,
      default: 1
    }
  }],
  // Last updated timestamp
  lastUpdated: {
    type: Date,
    default: Date.now
  }
});

// Index for faster queries
recommendationSchema.index({ userId: 1 });
recommendationSchema.index({ "viewedProducts.productId": 1 });
recommendationSchema.index({ "purchasedProducts.productId": 1 });
recommendationSchema.index({ "preferredCategories.category": 1 });
recommendationSchema.index({ "preferredBrands.brand": 1 });

// Update the lastUpdated field before saving
recommendationSchema.pre('save', function(next) {
  this.lastUpdated = Date.now();
  next();
});

// Method to update viewed products
recommendationSchema.methods.updateViewedProduct = function(productId) {
  const existing = this.viewedProducts.find(item => item.productId.toString() === productId.toString());
  if (existing) {
    existing.viewCount += 1;
    existing.viewedAt = Date.now();
  } else {
    this.viewedProducts.push({ productId });
  }
  return this.save();
};

// Method to update purchased products
recommendationSchema.methods.updatePurchasedProduct = function(productId, quantity = 1) {
  const existing = this.purchasedProducts.find(item => item.productId.toString() === productId.toString());
  if (existing) {
    existing.quantity += quantity;
    existing.purchasedAt = Date.now();
  } else {
    this.purchasedProducts.push({ productId, quantity });
  }
  return this.save();
};

// Method to update cart products
recommendationSchema.methods.updateCartProduct = function(productId) {
  const existing = this.cartProducts.find(item => item.productId.toString() === productId.toString());
  if (!existing) {
    this.cartProducts.push({ productId });
  }
  return this.save();
};

// Method to update wishlist products
recommendationSchema.methods.updateWishlistProduct = function(productId) {
  const existing = this.wishlistProducts.find(item => item.productId.toString() === productId.toString());
  if (!existing) {
    this.wishlistProducts.push({ productId });
  }
  return this.save();
};

// Method to update preferred categories
recommendationSchema.methods.updatePreferredCategory = function(category) {
  const existing = this.preferredCategories.find(item => item.category === category);
  if (existing) {
    existing.score += 1;
  } else {
    this.preferredCategories.push({ category });
  }
  return this.save();
};

// Method to update preferred brands
recommendationSchema.methods.updatePreferredBrand = function(brand) {
  const existing = this.preferredBrands.find(item => item.brand === brand);
  if (existing) {
    existing.score += 1;
  } else {
    this.preferredBrands.push({ brand });
  }
  return this.save();
};

export default mongoose.model("Recommendation", recommendationSchema);