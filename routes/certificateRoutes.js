const express = require('express');
const router = express.Router();
const {
  uploadCertificate,
  getCertificatesByCompetition,
  getCertificatesByRegistration,
  getAllCertificates,
} = require('../controllers/certificateController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Public routes
router.get('/registration/:registrationId', getCertificatesByRegistration); // GET /api/certificates/registration/:id

// Admin routes
router.post('/', protect, upload.single('certificate'), uploadCertificate); // POST /api/certificates
router.get('/', protect, getAllCertificates);                                // GET  /api/certificates
router.get('/competition/:competitionId', protect, getCertificatesByCompetition); // GET /api/certificates/competition/:id

module.exports = router;
