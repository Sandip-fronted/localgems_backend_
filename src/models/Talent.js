const mongoose = require("mongoose");

const TalentSchema = new mongoose.Schema(
  {
    talentId: {
      type: String,
      unique: true,
      required: true,
      default: () =>
        `TAL-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    skill: {
      type: String,
      required: true,
      trim: true
    },

    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner"
    },

    budget: {
      type: Number,
      required: true
    },

    availability: {
      type: String,
      required: true
    },


    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please use a valid email address"]
    },

    mobile: {
      type: String,
      required: true,
      match: [/^[0-9]{10}$/, "Mobile number must be 10 digits"]
    },

    languages: {
      type: [String],
      required: true,
      validate: {
        validator: (v) => Array.isArray(v) && v.length > 0,
        message: "At least one language is required"
      }
    },

    // ⭐ EXISTING FIELDS

    rating: {
      type: Number,
      required: true
    },
    about: {
      type: String,
      required: true,
      trim: true,
      minlength: [10, "About must be at least 10 characters"],
      maxlength: [500, "About cannot exceed 500 characters"]
    },

    reviews: {
      type: Number,
      required: true
    },

    avatar: {
      type: String,
      default: "🎭"
    },

    color: {
      type: String,
      default: "#C4622D"
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Talent", TalentSchema);