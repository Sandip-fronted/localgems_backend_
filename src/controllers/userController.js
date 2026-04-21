const User = require('../models/User')
const Booking = require('../models/Booking')
const Review = require('../models/Review')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const secret = process.env.JWT_SECRET
const mailSend = require('../utils/MailUtils')


// @desc    Create user (admin)
// @route   POST /api/users
// @access  Private/Admin
exports.createUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required"
      })
    }

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists"
      })
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "client"
    })

    const userObj = user.toObject()
    delete userObj.password

    res.status(201).json({
      success: true,
      data: userObj
    })

  } catch (err) {
    next(err)
  }
}


// @desc    Get all users (admin)
// @route   GET /api/users
// @access  Private/Admin
exports.getAllUsers = async (req, res, next) => {
  try {
    const { role, status, page = 1, limit = 20 } = req.query

    const query = {}
    if (role && role !== 'all') query.role = role
    if (status && status !== 'all') query.status = status

    const total = await User.countDocuments(query)

    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))

    res.json({
      success: true,
      count: users.length,
      total,
      data: users
    })

  } catch (err) {
    next(err)
  }
}


// @desc    Get single user
// @route   GET /api/users/:id
// @access  Private/Admin
exports.getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password')

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    res.json({
      success: true,
      data: user
    })

  } catch (err) {
    next(err)
  }
}

exports.forgetPassword = async (req, res, next) => {
  try {
    const { email } = req.body

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required"
      })
    }



    const user = await User.findOne({ email })

    if (user) {
      //token generate..
      const token = jwt.sign(user.toObject(), secret, { expiresIn: 60 * 24 * 7 })
      //reset link..
      const url = `http://localhost:5173/resetpassword/${token}`
      //send mail
      const mailtext = `<html>
            <a href ='${url}'>RESET PASSWORD</a>
        </html>`
      await mailSend(user.email, "Reset Password Link", mailtext)
      res.status(200).json({
        message: "reset link has been sent to your email"
      })


    }
    else {
      res.status(404).json({
        message: "user not found.."
      })
    }

  } catch (err) {
    next(err)
  }
}

exports.resetpassword = async (req, res) => {

  const { newPassword, token } = req.body;
  try {

    const decodedUser = await jwt.verify(token, secret) //{userobject}
    const hashedPassword = await bcrypt.hash(newPassword, 10)
    const updatedUser = await userSchema.findByIdAndUpdate(decodedUser._id, { password: hashedPassword })
    res.status(200).json({
      message: "password reset successfully !!",
    })


  } catch (err) {
    console.log(err)
    res.status(500).json({
      message: "server error..",
      err: err
    })
  }

}


// @desc    Update user
// @route   PUT /api/users/:id
// @access  Private/Admin
exports.updateUser = async (req, res, next) => {
  try {
    const { name, email, role, password, phone, location, bio } = req.body

    let user = await User.findById(req.params.id)
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      })
    }

    // Check email duplicate
    if (email && email !== user.email) {
      const existing = await User.findOne({ email })
      if (existing) {
        return res.status(400).json({
          success: false,
          message: "Email already in use"
        })
      }
    }

    // ✅ Update all editable fields
    if (name !== undefined) user.name = name
    if (email !== undefined) user.email = email
    if (role !== undefined) user.role = role
    if (phone !== undefined) user.phone = phone
    if (location !== undefined) user.location = location
    if (bio !== undefined) user.bio = bio

    // Update password only if provided
    if (password) {
      const salt = await bcrypt.genSalt(10)
      user.password = await bcrypt.hash(password, salt)
    }

    await user.save()

    const userObj = user.toObject()
    delete userObj.password

    res.json({
      success: true,
      message: "User updated successfully",
      data: userObj
    })

  } catch (err) {
    next(err)
  }
}


// @desc    Suspend / reinstate user
// @route   PUT /api/users/:id/status
// @access  Private/Admin
exports.updateUserStatus = async (req, res, next) => {
  try {
    const { status } = req.body

    if (!['active', 'suspended'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be active or suspended'
      })
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).select('-password')

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    res.json({
      success: true,
      data: user
    })

  } catch (err) {
    next(err)
  }
}


// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private/Admin
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id)

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    res.json({
      success: true,
      message: 'User deleted successfully'
    })

  } catch (err) {
    next(err)
  }
}


// @desc    Admin dashboard stats
// @route   GET /api/users/stats
// @access  Private/Admin
exports.getDashboardStats = async (req, res, next) => {
  try {
    const [totalUsers, totalBookings, confirmedBookings, totalReviews] =
      await Promise.all([
        User.countDocuments(),
        Booking.countDocuments(),
        Booking.find({ status: 'confirmed' }),
        Review.countDocuments(),
      ])

    const revenue = confirmedBookings.reduce(
      (sum, b) => sum + (b.amount || 0),
      0
    )

    const avgRatingData = await Review.aggregate([
      { $group: { _id: null, avg: { $avg: '$rating' } } }
    ])

    const avgRating = avgRatingData[0]?.avg
      ? avgRatingData[0].avg.toFixed(1)
      : 0

    res.json({
      success: true,
      data: {
        totalUsers,
        totalBookings,
        confirmedBookings: confirmedBookings.length,
        totalRevenue: revenue,
        totalReviews,
        avgRating
      }
    })

  } catch (err) {
    next(err)
  }
}