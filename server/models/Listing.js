const mongoose = require('mongoose')

const listingSchema = new mongoose.Schema({
  providerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  providerName: {
    type: String,
    required: true
  },

  category: {
    type: String,
    enum: ['Food', 'Accommodation'],
    required: true
  },

  serviceType: {
    type: String,
    required: true
  },

  name: {
    type: String,
    required: true,
    trim: true
  },

  type: {
    type: String,
    required: true
  },

  address: {
    type: String,
    required: true
  },

  city: {
    type: String,
    required: true
  },

  price: {
    type: String,
    required: true
  },

  description: {
    type: String,
    default: ''
  },

  contact: {
    type: String,
    required: true
  },

  facilities: {
    type: String,
    default: ''
  }

}, {
  timestamps: true
})

module.exports = mongoose.model('Listing', listingSchema)