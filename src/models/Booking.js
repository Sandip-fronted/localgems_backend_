const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    bookingRef: {
      type: String,
      unique: true,
      default: () =>
        `BK-${require("crypto").randomBytes(4).toString("hex").toUpperCase()}`,
    },

    // ── Event info ─────────────────────────────────────────────
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      default: null,
    },

    eventName: {
      type: String,
      default: "New Booking",
    },

    // ── Talent info ────────────────────────────────────────────
    talentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Talent",
      default: null,
    },

    talentName: {
      type: String,
      default: "",
    },

    talentAvatar: {
      type: String,
      default: "🎭",
    },

    // ── Client info ────────────────────────────────────────────
    clientName: {
      type: String,
      required: true,
    },

    clientEmail: {
      type: String,
      default: "",
    },

    clientPhone: {
      type: String,
      default: "",
    },

    // ── Booking details ────────────────────────────────────────
    date: {
      type: String,
      default: "TBD",
    },

    amount: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
      default: "Pending",
    },

    notes: {
      type: String,
      default: "Awaiting confirmation",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);