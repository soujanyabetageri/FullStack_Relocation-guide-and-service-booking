
const mongoose = require('mongoose')

const enquirySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  listingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Listing',
    required: true
  },

  providerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  message: {
    type: String,
    required: true,
    trim: true
  },

  reply: {
    type: String,
    default: ''
  },

  status: {
    type: String,
    enum: ['Pending', 'Responded', 'Closed'],
    default: 'Pending'
  }

}, {
  timestamps: true
})

module.exports = mongoose.model('Enquiry', enquirySchema)
