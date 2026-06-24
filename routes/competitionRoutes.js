const express = require('express');
const router = express.Router();
const {
  getCompetitions,
  getCompetition,
  createCompetition,
  updateCompetition,
  publishCompetition,
  deleteCompetition,
  getAllCompetitionsAdmin,
} = require('../controllers/competitionController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.get('/', getCompetitions);               // GET  /api/competitions?category=inter_college&department=CS
router.get('/:id', getCompetition);             // GET  /api/competitions/:id

// Admin routes
router.get('/admin/all', protect, getAllCompetitionsAdmin); // GET  /api/competitions/admin/all
router.post('/', protect, createCompetition);              // POST /api/competitions
router.put('/:id', protect, updateCompetition);            // PUT  /api/competitions/:id
router.patch('/:id/publish', protect, publishCompetition); // PATCH /api/competitions/:id/publish
router.delete('/:id', protect, deleteCompetition);         // DELETE /api/competitions/:id

module.exports = router;
