const router = require('express').Router()
const {
  sendMessage,
  getThread,
  getInbox,
  getUnreadCount,
} = require('../controllers/messageController')
// const { protect } = require('../middleware/auth')

// All message routes require login
// router.use(protect)

router.post('/',                    sendMessage)
router.get ('/inbox',               getInbox)
router.get ('/unread-count',        getUnreadCount)
router.get ('/thread/:userId',      getThread)

module.exports = router
