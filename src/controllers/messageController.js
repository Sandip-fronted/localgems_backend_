const Message = require('../models/Message')

// Build a stable thread ID from two user IDs
const makeThreadId = (a, b) => [a.toString(), b.toString()].sort().join('_')

// @desc    Send a message
// @route   POST /api/messages
// @access  Private
exports.sendMessage = async (req, res, next) => {
  try {
    const { receiverId, text, talentId } = req.body
    if (!receiverId || !text)
      return res.status(400).json({ success: false, message: 'receiverId and text are required' })

    const message = await Message.create({
      sender:   req.user._id,
      receiver: receiverId,
      talent:   talentId || undefined,
      text,
      threadId: makeThreadId(req.user._id, receiverId),
    })

    await message.populate('sender',   'name avatar')
    await message.populate('receiver', 'name avatar')
    res.status(201).json({ success: true, data: message })
  } catch (err) {
    next(err)
  }
}

// @desc    Get conversation thread between two users
// @route   GET /api/messages/thread/:userId
// @access  Private
exports.getThread = async (req, res, next) => {
  try {
    const threadId = makeThreadId(req.user._id, req.params.userId)
    const messages = await Message.find({ threadId })
      .populate('sender',   'name avatar')
      .populate('receiver', 'name avatar')
      .sort({ createdAt: 1 })

    // Mark incoming as read
    await Message.updateMany(
      { threadId, receiver: req.user._id, isRead: false },
      { isRead: true }
    )

    res.json({ success: true, count: messages.length, data: messages })
  } catch (err) {
    next(err)
  }
}

// @desc    Get all inbox threads for current user
// @route   GET /api/messages/inbox
// @access  Private
exports.getInbox = async (req, res, next) => {
  try {
    // Find latest message per thread involving this user
    const threads = await Message.aggregate([
      { $match: { $or: [{ sender: req.user._id }, { receiver: req.user._id }] } },
      { $sort: { createdAt: -1 } },
      { $group: { _id: '$threadId', lastMessage: { $first: '$$ROOT' } } },
      { $replaceRoot: { newRoot: '$lastMessage' } },
      { $sort: { createdAt: -1 } },
    ])

    // Populate sender/receiver
    const populated = await Message.populate(threads, [
      { path: 'sender',   select: 'name avatar' },
      { path: 'receiver', select: 'name avatar' },
    ])

    // Attach unread count per thread
    const inbox = await Promise.all(
      populated.map(async (msg) => {
        const unread = await Message.countDocuments({
          threadId: msg.threadId,
          receiver: req.user._id,
          isRead:   false,
        })
        return { ...msg.toObject ? msg.toObject() : msg, unreadCount: unread }
      })
    )

    res.json({ success: true, count: inbox.length, data: inbox })
  } catch (err) {
    next(err)
  }
}

// @desc    Get unread message count
// @route   GET /api/messages/unread-count
// @access  Private
exports.getUnreadCount = async (req, res, next) => {
  try {
    const count = await Message.countDocuments({ receiver: req.user._id, isRead: false })
    res.json({ success: true, unreadCount: count })
  } catch (err) {
    next(err)
  }
}
