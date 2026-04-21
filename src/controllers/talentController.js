const mongoose = require("mongoose");
const Talent = require("../models/Talent");

const addTalent = async (req, res) => {
  try {
    const talent = await Talent.create(req.body);

    res.status(201).json({
      success: true,
      message: "Talent created successfully",
      data: talent,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to create talent",
      error: error.message,
    });
  }
};

const getTalents = async (req, res) => {
  try {
    const talents = await Talent.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: talents.length,
      data: talents,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch talents",
      error: error.message,
    });
  }
};

const getTalentById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid talent id",
      });
    }

    const talent = await Talent.findById(id);

    if (!talent) {
      return res.status(404).json({
        success: false,
        message: "Talent not found",
      });
    }

    res.status(200).json({
      success: true,
      data: talent,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch talent",
      error: error.message,
    });
  }
};

const updateTalent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid talent id",
      });
    }

    const talent = await Talent.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!talent) {
      return res.status(404).json({
        success: false,
        message: "Talent not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Talent updated successfully",
      data: talent,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to update talent",
      error: error.message,
    });
  }
};

const deleteTalent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid talent id",
      });
    }

    const talent = await Talent.findByIdAndDelete(id);

    if (!talent) {
      return res.status(404).json({
        success: false,
        message: "Talent not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Talent deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete talent",
      error: error.message,
    });
  }
};

module.exports = {
  addTalent,
  getTalents,
  getTalentById,
  updateTalent,
  deleteTalent,
};
