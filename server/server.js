
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()

const app = express()

// MIDDLEWARE
app.use(cors({
  origin: [
    'https://fullstackrelocation-guide-and-service-booking-publi-jzmucbwgn.vercel.app'
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))
app.use(express.json())

// AUTHENTICATION ROUTES
const authRoutes = require('./routes/auth')
app.use('/api/auth', authRoutes)

// LISTING ROUTES
const listingRoutes = require('./routes/listings')
app.use('/api/listings', listingRoutes)

// FAVOURITE ROUTES
const favouriteRoutes = require('./routes/favourites')
app.use('/api/favourites', favouriteRoutes)

// ENQUIRY ROUTES
const enquiryRoutes = require('./routes/enquiries')
app.use('/api/enquiries', enquiryRoutes)

// TEST ROUTE
app.get('/', (req, res) => {
  res.send('CityCompass Backend is running!')
})

// MONGODB CONNECTION
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully!')
  })
  .catch((error) => {
    console.log('MongoDB Connection Failed:', error.message)
  })

// START SERVER
const PORT = process.env.PORT || 5000

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`)
})