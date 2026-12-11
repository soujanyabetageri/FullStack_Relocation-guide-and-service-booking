
const express = require('express')
const mongoose = require('mongoose')
const router = express.Router()

const Enquiry = require('../models/Enquiry')
const Listing = require('../models/Listing')

const {
  authMiddleware,
  userOnly
} = require('../middleware/authMiddleware')

// SEND ENQUIRY
router.post('/', authMiddleware, userOnly, async (req, res) => {
  try {
    const { listingId, message } = req.body

    if (!listingId || !message || !message.trim()) {
      return res.status(400).json({
        message: 'Please enter your enquiry message.'
      })
    }

    if (!mongoose.Types.ObjectId.isValid(listingId)) {
      return res.status(400).json({
        message: 'Invalid listing ID.'
      })
    }

    const listing = await Listing.findById(listingId)

    if (!listing) {
      return res.status(404).json({
        message: 'Listing not found.'
      })
    }

    if (listing.providerId.toString() === req.user.id) {
      return res.status(400).json({
        message: 'You cannot enquire about your own listing.'
      })
    }

    const enquiry = await Enquiry.create({
      userId: req.user.id,
      listingId: listing._id,
      providerId: listing.providerId,
      message: message.trim()
    })

    res.status(201).json({
      message: 'Enquiry sent successfully!',
      enquiry
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to send enquiry.',
      error: error.message
    })
  }
})


// GET USER'S ENQUIRIES
router.get('/', authMiddleware, userOnly, async (req, res) => {
  try {
    const enquiries = await Enquiry.find({
      userId: req.user.id
    })
      .populate('listingId')
      .populate('providerId', 'fullName email')
      .sort({ createdAt: -1 })

    res.status(200).json(enquiries)

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch enquiries.',
      error: error.message
    })
  }
})

module.exports = router
