const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
      if (!req.user) return res.status(401).json({ message: 'Not authorized' });
      if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({ message: 'Forbidden: insufficient role' });
      }
      next();
    };
  };
  
  const requireManager = authorizeRoles('manager');
  const requireEmployee = authorizeRoles('employee');
  
  module.exports = { authorizeRoles, requireManager, requireEmployee };
