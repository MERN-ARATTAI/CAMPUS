const express = require('express');
const router = express.Router();
const {
  register,
  getRegistrationsByCompetition,
  getRegistration,
  getAllRegistrations,
} = require('../controllers/registrationController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.post('/', register);                                            // POST /api/registrations

// Admin routes
router.get('/', protect, getAllRegistrations);                         // GET  /api/registrations
router.get('/:id', protect, getRegistration);                         // GET  /api/registrations/:id
router.get('/competition/:competitionId', protect, getRegistrationsByCompetition); // GET /api/registrations/competition/:id

module.exports = router;
