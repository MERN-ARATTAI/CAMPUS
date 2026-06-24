const express = require('express');
const router = express.Router();
const { login, setup, logout, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/setup', setup);       // POST /api/auth/setup  (run once to create admin)
router.post('/login', login);       // POST /api/auth/login
router.post('/logout', protect, logout); // POST /api/auth/logout
router.get('/me', protect, getMe);  // GET  /api/auth/me

module.exports = router;
