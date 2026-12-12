
const express = require('express')
const mongoose = require('mongoose')
const router = express.Router()

const Favourite = require('../models/Favourite')
const Listing = require('../models/Listing')

const {
  authMiddleware,
  userOnly
} = require('../middleware/authMiddleware')

// ADD TO FAVOURITES
router.post('/:listingId', authMiddleware, userOnly, async (req, res) => {
  try {
    const { listingId } = req.params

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

    const existingFavourite = await Favourite.findOne({
      userId: req.user.id,
      listingId
    })

    if (existingFavourite) {
      return res.status(409).json({
        message: 'Already added to favourites.'
      })
    }

    const favourite = await Favourite.create({
      userId: req.user.id,
      listingId
    })

    res.status(201).json({
      message: 'Added to favourites successfully!',
      favourite
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to add favourite.',
      error: error.message
    })
  }
})


// GET USER FAVOURITES
router.get('/', authMiddleware, userOnly, async (req, res) => {
  try {
    const favourites = await Favourite.find({
      userId: req.user.id
    })
      .populate('listingId')
      .sort({ createdAt: -1 })

    res.status(200).json(favourites)

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch favourites.',
      error: error.message
    })
  }
})


// REMOVE FROM FAVOURITES
router.delete('/:listingId', authMiddleware, userOnly, async (req, res) => {
  try {
    const { listingId } = req.params

    if (!mongoose.Types.ObjectId.isValid(listingId)) {
      return res.status(400).json({
        message: 'Invalid listing ID.'
      })
    }

    const favourite = await Favourite.findOneAndDelete({
      userId: req.user.id,
      listingId
    })

    if (!favourite) {
      return res.status(404).json({
        message: 'Favourite not found.'
      })
    }

    res.status(200).json({
      message: 'Removed from favourites successfully!'
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to remove favourite.',
      error: error.message
    })
  }
})

module.exports = router
