const Certificate = require('../models/Certificate');
const Registration = require('../models/Registration');

// @desc    Upload certificate for a participant (Admin)
// @route   POST /api/certificates
// @access  Private
const uploadCertificate = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a file' });
    }

    const { competitionId, registrationId, participantName, certificateType } = req.body;

    // Verify registration exists
    const registration = await Registration.findById(registrationId);
    if (!registration) {
      return res.status(404).json({ success: false, message: 'Registration not found' });
    }

    const certificate = await Certificate.create({
      competition: competitionId,
      registration: registrationId,
      participantName,
      certificateType: certificateType || 'participation',
      filePath: req.file.path,
    });

    await certificate.populate('competition', 'competitionName eventTitle');

    res.status(201).json({ success: true, data: certificate });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Get certificates for a competition (Admin)
// @route   GET /api/certificates/competition/:competitionId
// @access  Private
const getCertificatesByCompetition = async (req, res) => {
  try {
    const certificates = await Certificate.find({
      competition: req.params.competitionId,
    }).populate('competition', 'competitionName eventTitle');

    res.json({ success: true, count: certificates.length, data: certificates });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get certificates for a registration (participant view)
// @route   GET /api/certificates/registration/:registrationId
// @access  Public
const getCertificatesByRegistration = async (req, res) => {
  try {
    const certificates = await Certificate.find({
      registration: req.params.registrationId,
    }).populate('competition', 'competitionName eventTitle date');

    res.json({ success: true, data: certificates });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all certificates (Admin)
// @route   GET /api/certificates
// @access  Private
const getAllCertificates = async (req, res) => {
  try {
    const certificates = await Certificate.find()
      .populate('competition', 'competitionName eventTitle category')
      .sort({ uploadedAt: -1 });

    res.json({ success: true, count: certificates.length, data: certificates });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  uploadCertificate,
  getCertificatesByCompetition,
  getCertificatesByRegistration,
  getAllCertificates,
};
