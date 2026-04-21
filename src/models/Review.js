const mongoose = require("mongoose");

const ReviewSchema = new mongoose.Schema(
  {
    reviewerName: {
      type: String,
      required: true,
      trim: true
    },

    reviewerAvatar: {
      type: String,
      default: "🙂"
    },

    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },

    comment: {
      type: String,
      required: true,
      trim: true
    },

    // Optional: you can still store talent/event name for display
    targetName: {
      type: String,
      default: ""
    },

    targetType: {
      type: String,
      enum: ["Talent", "Event", "General"],
      default: "General"
    },

    isApproved: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Review", ReviewSchema);