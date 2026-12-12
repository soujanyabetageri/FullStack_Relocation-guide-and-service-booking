
const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]

  if (!token) {
    return res.status(401).json({
      message: 'Access denied. Please login.'
    })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
    next()
  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired token.'
    })
  }
}

const providerOnly = (req, res, next) => {
  if (req.user.role !== 'Provider') {
    return res.status(403).json({
      message: 'Only providers can perform this action.'
    })
  }

  next()
}

const userOnly = (req, res, next) => {
  if (req.user.role !== 'User') {
    return res.status(403).json({
      message: 'Only users can perform this action.'
    })
  }

  next()
}

module.exports = { authMiddleware, providerOnly, userOnly }
