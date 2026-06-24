const express = require('express');
const router = express.Router();
const {
  addWinner,
  getWinnersByCompetition,
  getAllWinners,
  deleteWinner,
} = require('../controllers/winnerController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.get('/competition/:competitionId', getWinnersByCompetition); // GET  /api/winners/competition/:id

// Admin routes
router.post('/', protect, addWinner);           // POST /api/winners
router.get('/', protect, getAllWinners);         // GET  /api/winners
router.delete('/:id', protect, deleteWinner);   // DELETE /api/winners/:id

module.exports = router;
