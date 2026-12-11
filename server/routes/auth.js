
const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/user')

const {
  authMiddleware,
  userOnly
} = require('../middleware/authMiddleware')

const router = express.Router()

// USER REGISTRATION
router.post('/register', async (req, res) => {
  try {
    const { fullName, email, password, role } = req.body

    if (!fullName || !email || !password) {
      return res.status(400).json({
        message: 'Please fill all required fields.'
      })
    }

    if (!['User', 'Provider'].includes(role)) {
      return res.status(400).json({
        message: 'Invalid account role.'
      })
    }

    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return res.status(409).json({
        message: 'Email already registered.'
      })
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const newUser = await User.create({
      fullName,
      email,
      password: hashedPassword,
      role
    })

    res.status(201).json({
      message: 'Registration successful!',
      user: {
        id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        role: newUser.role
      }
    })

  } catch (error) {
    res.status(500).json({
      message: 'Registration failed.',
      error: error.message
    })
  }
})


// USER LOGIN
router.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body

    if (!email || !password || !role) {
      return res.status(400).json({
        message: 'Please fill all required fields.'
      })
    }

    const user = await User.findOne({ email })

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password.'
      })
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    )

    if (!isPasswordValid) {
      return res.status(401).json({
        message: 'Invalid email or password.'
      })
    }

    if (user.role !== role) {
      return res.status(403).json({
        message: 'Please select the correct account type.'
      })
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    )

    res.status(200).json({
      message: 'Login successful!',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role
      }
    })

  } catch (error) {
    res.status(500).json({
      message: 'Login failed.',
      error: error.message
    })
  }
})


// UPDATE USER PROFILE
router.put('/profile', authMiddleware, userOnly, async (req, res) => {
  try {
    const { fullName } = req.body

    if (!fullName || !fullName.trim()) {
      return res.status(400).json({
        message: 'Please enter your name.'
      })
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        fullName: fullName.trim()
      },
      {
        new: true,
        runValidators: true
      }
    ).select('-password')

    if (!user) {
      return res.status(404).json({
        message: 'User not found.'
      })
    }

    res.status(200).json({
      message: 'Profile updated successfully!',
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role
      }
    })

  } catch (error) {
    res.status(500).json({
      message: 'Profile update failed.',
      error: error.message
    })
  }
})


// EXPORT ROUTER
module.exports = router
