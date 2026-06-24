const Winner = require('../models/Winner');
const Competition = require('../models/Competition');

// @desc    Add or update winner (Admin)
// @route   POST /api/winners
// @access  Private
const addWinner = async (req, res) => {
  try {
    const { competitionId, registrationId, position, prize } = req.body;

    // Verify competition exists
    const competition = await Competition.findById(competitionId);
    if (!competition) {
      return res.status(404).json({ success: false, message: 'Competition not found' });
    }

    // Upsert: update if position already set for this competition
    const winner = await Winner.findOneAndUpdate(
      { competition: competitionId, position },
      { competition: competitionId, registration: registrationId, position, prize },
      { new: true, upsert: true, runValidators: true }
    );

    await winner.populate([
      { path: 'competition', select: 'competitionName eventTitle' },
      { path: 'registration', select: 'participants' },
    ]);

    res.status(201).json({ success: true, data: winner });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Get winners for a competition
// @route   GET /api/winners/competition/:competitionId
// @access  Public
const getWinnersByCompetition = async (req, res) => {
  try {
    const winners = await Winner.find({ competition: req.params.competitionId })
      .populate('competition', 'competitionName eventTitle')
      .populate('registration', 'participants')
      .sort({ position: 1 });

    res.json({ success: true, data: winners });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all winners (Admin)
// @route   GET /api/winners
// @access  Private
const getAllWinners = async (req, res) => {
  try {
    const winners = await Winner.find()
      .populate('competition', 'competitionName eventTitle category date')
      .populate('registration', 'participants')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: winners.length, data: winners });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete winner entry (Admin)
// @route   DELETE /api/winners/:id
// @access  Private
const deleteWinner = async (req, res) => {
  try {
    const winner = await Winner.findByIdAndDelete(req.params.id);
    if (!winner) {
      return res.status(404).json({ success: false, message: 'Winner not found' });
    }
    res.json({ success: true, message: 'Winner entry removed' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { addWinner, getWinnersByCompetition, getAllWinners, deleteWinner };
