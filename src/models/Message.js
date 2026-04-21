const mongoose = require('mongoose')

const MessageSchema = new mongoose.Schema(
  {
    sender:     { type: mongoose.Schema.Types.ObjectId, ref: 'User',   required: true },
    receiver:   { type: mongoose.Schema.Types.ObjectId, ref: 'User',   required: true },
    talent:     { type: mongoose.Schema.Types.ObjectId, ref: 'Talent' }, // optional context
    text:       { type: String, required: true, trim: true },
    isRead:     { type: Boolean, default: false },
    // Conversation thread ID (sorted sender+receiver IDs joined)
    threadId:   { type: String, required: true },
  },
  { timestamps: true }
)

MessageSchema.index({ threadId: 1, createdAt: 1 })

module.exports = mongoose.model('Message', MessageSchema)
