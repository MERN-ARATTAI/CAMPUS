const Registration = require('../models/Registration');
const Competition = require('../models/Competition');

// @desc    Register for a competition
// @route   POST /api/registrations
// @access  Public
const register = async (req, res) => {
  try {
    const { competitionId, participants } = req.body;

    // Validate competition exists and is published
    const competition = await Competition.findById(competitionId);
    if (!competition) {
      return res.status(404).json({ success: false, message: 'Competition not found' });
    }
    if (!competition.isPublished) {
      return res.status(400).json({ success: false, message: 'Competition is not open for registration' });
    }

    // Check if slots available
    if (competition.currentParticipants >= competition.maxParticipants) {
      return res.status(400).json({ success: false, message: 'Competition is full' });
    }

    const registration = await Registration.create({
      competition: competitionId,
      participants,
    });

    // Increment participant count
    await Competition.findByIdAndUpdate(competitionId, {
      $inc: { currentParticipants: 1 },
    });

    // Populate competition details in response
    await registration.populate('competition', 'competitionName eventTitle date department');

    res.status(201).json({
      success: true,
      message: 'Registration successful! Thank you for participating.',
      data: registration,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Get all registrations for a competition (Admin)
// @route   GET /api/registrations/competition/:competitionId
// @access  Private
const getRegistrationsByCompetition = async (req, res) => {
  try {
    const registrations = await Registration.find({
      competition: req.params.competitionId,
    }).populate('competition', 'competitionName eventTitle');

    res.json({ success: true, count: registrations.length, data: registrations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single registration
// @route   GET /api/registrations/:id
// @access  Private
const getRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id).populate(
      'competition',
      'competitionName eventTitle date department'
    );
    if (!registration) {
      return res.status(404).json({ success: false, message: 'Registration not found' });
    }
    res.json({ success: true, data: registration });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all registrations (Admin)
// @route   GET /api/registrations
// @access  Private
const getAllRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate('competition', 'competitionName eventTitle category department date')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: registrations.length, data: registrations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  register,
  getRegistrationsByCompetition,
  getRegistration,
  getAllRegistrations,
};
