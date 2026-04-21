const mongoose = require('mongoose')

const EventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    skill: { type: String, required: true },
    date: { type: Date, required: true },
    budget: { type: Number, required: true },
    location: { type: String, required: true },
    organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    organizerName: { type: String, required: true },
    status: { type: String, enum: ['active', 'in_progress', 'closed'], default: 'open' },
    description: { type: String, default: '' },
    applicants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
)

module.exports = mongoose.model('Event', EventSchema)
