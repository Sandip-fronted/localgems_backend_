const express = require('express')
const router = express.Router()

const {
  createUser,
  getAllUsers,
  getUser,
  updateUser,          // ✅ ADD THIS
  deleteUser,
  updateUserStatus,
  getDashboardStats,
  forgetPassword,
  resetpassword
} = require('../controllers/userController')


// 🔹 Dashboard
router.get('/stats', getDashboardStats)


// 🔹 Users CRUD
router.get('/', getAllUsers)
router.post('/', createUser)

router.get('/:id', getUser)
router.put('/:id', updateUser)          // ✅ IMPORTANT (EDIT USER)
router.put('/:id/status', updateUserStatus)
router.delete('/:id', deleteUser)

router.post("/forgetpassword", forgetPassword)

router.put("/resetpassword", resetpassword)


module.exports = router