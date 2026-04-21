const express = require("express");
const router = express.Router();

const {
  createReview,
  getReviews,
  getReviewById,
  updateReview,
  deleteReview,
} = require("../controllers/reviewController");

// Create review
router.post("/", createReview);

// Get all reviews (with filters)
router.get("/", getReviews);

// Get single review
router.get("/:id", getReviewById);

// Update review
router.put("/:id", updateReview);

// Delete review
router.delete("/:id", deleteReview);

module.exports = router;