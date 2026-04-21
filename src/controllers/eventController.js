const Event = require("../models/Event");


// ─────────────────────────────────────────────
// CREATE EVENT
// POST /api/events
// ─────────────────────────────────────────────
exports.createEvent = async (req, res) => {
  try {
    const {
      title,
      skill,
      date,
      budget,
      location,
      organizer,
      organizerName,
      description
    } = req.body;

    // ✅ validation
    if (!title || !skill || !date || !budget || !location || !organizer || !organizerName) {
      throw new Error("All required fields must be provided");
    }

    const event = await Event.create({
      title,
      skill,
      date,
      budget,
      location,
      organizer,
      organizerName,
      description
    });

    return res.status(201).json({
      success: true,
      data: event
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};



// ─────────────────────────────────────────────
// GET ALL EVENTS
// GET /api/events
// ─────────────────────────────────────────────
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find()
      .populate("organizer", "name email") // optional
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: events
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



// ─────────────────────────────────────────────
// GET SINGLE EVENT
// GET /api/events/:id
// ─────────────────────────────────────────────
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate("organizer", "name email")
      .populate("applicants", "name");

    if (!event) {
      throw new Error("Event not found");
    }

    return res.status(200).json({
      success: true,
      data: event
    });

  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message
    });
  }
};



// ─────────────────────────────────────────────
// UPDATE EVENT
// PUT /api/events/:id
// ─────────────────────────────────────────────
exports.updateEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!event) {
      throw new Error("Event not found");
    }

    return res.status(200).json({
      success: true,
      data: event
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};



// ─────────────────────────────────────────────
// DELETE EVENT
// DELETE /api/events/:id
// ─────────────────────────────────────────────
exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);

    if (!event) {
      throw new Error("Event not found");
    }

    return res.status(200).json({
      success: true,
      message: "Event deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};