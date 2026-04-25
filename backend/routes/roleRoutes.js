const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { requireManager, requireEmployee } = require('../middleware/rolesMiddleware');

const router = express.Router();

router.get('/manager', protect, requireManager, (req, res) => {
  res.json({ message: `Hello Manager ${req.user.name}` });
});

router.get('/employee', protect, requireEmployee, (req, res) => {
  res.json({ message: `Hello Employee ${req.user.name}` });
});

module.exports = router;