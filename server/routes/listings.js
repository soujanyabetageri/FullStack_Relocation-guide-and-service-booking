
const express = require('express')
const router = express.Router()

const User = require('../models/user')
const Listing = require('../models/Listing')
const { authMiddleware, providerOnly } = require('../middleware/authMiddleware')

// ADD NEW LISTING
router.post('/', authMiddleware, providerOnly, async (req, res) => {
  try {
    const {
      category,
      serviceType,
      name,
      type,
      address,
      city,
      price,
      description,
      contact,
      facilities
    } = req.body

    if (
      !category ||
      !serviceType ||
      !name ||
      !type ||
      !address ||
      !city ||
      !price ||
      !contact
    ) {
      return res.status(400).json({
        message: 'Please fill all required fields.'
      })
    }

    if (!['Food', 'Accommodation'].includes(category)) {
      return res.status(400).json({
        message: 'Invalid listing category.'
      })
    }

    const provider = await User.findById(req.user.id)

    if (!provider) {
      return res.status(404).json({
        message: 'Provider account not found.'
      })
    }

    const listing = await Listing.create({
      providerId: provider._id,
      providerName: provider.fullName,
      category,
      serviceType,
      name,
      type,
      address,
      city,
      price,
      description,
      contact,
      facilities
    })

    res.status(201).json({
      message: 'Listing added successfully!',
      listing
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to add listing.',
      error: error.message
    })
  }
})


// GET ALL LISTINGS FOR USERS
router.get('/', async (req, res) => {
  try {
    const { category, city, serviceType } = req.query

    const filter = {}

    if (category) {
      filter.category = category
    }

    if (city) {
      filter.city = { $regex: city, $options: 'i' }
    }

    if (serviceType) {
      filter.serviceType = serviceType
    }

    const listings = await Listing.find(filter)
      .sort({ createdAt: -1 })

    res.status(200).json(listings)

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch available listings.',
      error: error.message
    })
  }
})


// GET PROVIDER'S OWN LISTINGS
router.get('/my-listings', authMiddleware, providerOnly, async (req, res) => {
  try {
    const listings = await Listing.find({
      providerId: req.user.id
    }).sort({ createdAt: -1 })

    res.status(200).json(listings)

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch listings.',
      error: error.message
    })
  }
})


// UPDATE LISTING
router.put('/:id', authMiddleware, providerOnly, async (req, res) => {
  try {
    const {
      category,
      serviceType,
      name,
      type,
      address,
      city,
      price,
      description,
      contact,
      facilities
    } = req.body

    const listing = await Listing.findOneAndUpdate(
      {
        _id: req.params.id,
        providerId: req.user.id
      },
      {
        category,
        serviceType,
        name,
        type,
        address,
        city,
        price,
        description,
        contact,
        facilities
      },
      {
        new: true,
        runValidators: true
      }
    )

    if (!listing) {
      return res.status(404).json({
        message: 'Listing not found.'
      })
    }

    res.status(200).json({
      message: 'Listing updated successfully!',
      listing
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to update listing.',
      error: error.message
    })
  }
})


// DELETE LISTING
router.delete('/:id', authMiddleware, providerOnly, async (req, res) => {
  try {
    const listing = await Listing.findOneAndDelete({
      _id: req.params.id,
      providerId: req.user.id
    })

    if (!listing) {
      return res.status(404).json({
        message: 'Listing not found.'
      })
    }

    res.status(200).json({
      message: 'Listing deleted successfully!'
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete listing.',
      error: error.message
    })
  }
})

module.exports = router
