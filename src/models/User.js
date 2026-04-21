const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ['user', 'talent', 'organizer', 'admin'], default: 'user' },
    phone: { type: String, default: '' },
    location: { type: String, default: 'Ahmedabad' },
    avatar: { type: String, default: '👤' },
    bio: { type: String, default: '' },
    status: { type: String, enum: ['active', 'suspended'], default: 'active' },
    bookingsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
)

// Hash password before saving
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next()
  this.password = await bcrypt.hash(this.password, 10)
  next()
})

// Compare passwords
UserSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password)
}

module.exports = mongoose.model('User', UserSchema)
