const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = {
  // Middleware to verify token and attach user to request
  verifyToken: async (req, res, next) => {
    try {
      const token = req.header('Authorization')?.replace('Bearer ', '');
      
      if (!token) {
        return res.status(401).json({ message: 'Authentication token missing' });
      }
      
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.userId);
      
      if (!user) {
        return res.status(401).json({ message: 'User not found' });
      }
      
      req.user = user;
      next();
    } catch (error) {
      return res.status(401).json({ message: 'Invalid token' });
    }
  },
  
  // Middleware to check if user is admin
  isAdmin: (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
      return next();
    }
    return res.status(403).json({ message: 'Access denied. Admin role required.' });
  },
  
  // Middleware to check if user is student
  isStudent: (req, res, next) => {
    if (req.user && req.user.role === 'student') {
      return next();
    }
    return res.status(403).json({ message: 'Access denied. Student role required.' });
  },
  
  // Middleware to check if user is admin or the specific student (for student's own data)
  isAdminOrSelf: (req, res, next) => {
    if (req.user && (req.user.role === 'admin' || req.user._id.toString() === req.params.id)) {
      return next();
    }
    return res.status(403).json({ message: 'Access denied.' });
  }
};
