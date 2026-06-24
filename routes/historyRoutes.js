const express = require('express');
const router = express.Router();
const { getHistory, markCompleted, getDashboardStats } = require('../controllers/historyController');
const { protect } = require('../middleware/authMiddleware');

// Admin routes
router.get('/', protect, getHistory);                                    // GET   /api/history
router.get('/stats', protect, getDashboardStats);                        // GET   /api/history/stats
router.patch('/complete/:competitionId', protect, markCompleted);        // PATCH /api/history/complete/:id

module.exports = router;
