import mongoose from "mongoose";

const loyaltyPointsSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true
  },
  points: {
    type: Number,
    default: 0
  },
  tier: {
    type: String,
    enum: ['Bronze', 'Silver', 'Gold', 'Platinum'],
    default: 'Bronze'
  },
  transactions: [{
    type: {
      type: String,
      enum: ['EARNED', 'SPENT', 'EXPIRED'],
      required: true
    },
    points: {
      type: Number,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    date: {
      type: Date,
      default: Date.now
    }
  }],
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

// Update the lastUpdated field before saving
loyaltyPointsSchema.pre('save', function(next) {
  this.lastUpdated = Date.now();
  next();
});

// Method to add points
loyaltyPointsSchema.methods.addPoints = function(points, description) {
  this.points += points;
  this.transactions.push({
    type: 'EARNED',
    points: points,
    description: description
  });
  this.updateTier();
  return this.save();
};

// Method to spend points
loyaltyPointsSchema.methods.spendPoints = function(points, description) {
  if (this.points < points) {
    throw new Error('Insufficient points');
  }
  this.points -= points;
  this.transactions.push({
    type: 'SPENT',
    points: points,
    description: description
  });
  this.updateTier();
  return this.save();
};

// Method to update tier based on points
loyaltyPointsSchema.methods.updateTier = function() {
  if (this.points >= 10000) {
    this.tier = 'Platinum';
  } else if (this.points >= 5000) {
    this.tier = 'Gold';
  } else if (this.points >= 1000) {
    this.tier = 'Silver';
  } else {
    this.tier = 'Bronze';
  }
};

export default mongoose.model("LoyaltyPoints", loyaltyPointsSchema);