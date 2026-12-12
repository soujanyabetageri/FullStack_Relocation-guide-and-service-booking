
const mongoose = require('mongoose')

const favouriteSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  listingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Listing',
    required: true
  }

}, {
  timestamps: true
})

// Prevent duplicate favourites for the same user
favouriteSchema.index(
  { userId: 1, listingId: 1 },
  { unique: true }
)

module.exports = mongoose.model('Favourite', favouriteSchema)
