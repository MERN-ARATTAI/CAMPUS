const Competition = require('../models/Competition');
const Registration = require('../models/Registration');
const Winner = require('../models/Winner');

// @desc    Get history - all completed competitions with stats (Admin)
// @route   GET /api/history
// @access  Private
const getHistory = async (req, res) => {
  try {
    const completedCompetitions = await Competition.find({ status: 'completed' }).sort({ date: -1 });

    const history = await Promise.all(
      completedCompetitions.map(async (comp) => {
        const registrationCount = await Registration.countDocuments({ competition: comp._id });
        const winners = await Winner.find({ competition: comp._id })
          .populate('registration', 'participants')
          .sort({ position: 1 });

        return {
          competition: comp,
          totalRegistrations: registrationCount,
          winners,
        };
      })
    );

    res.json({ success: true, count: history.length, data: history });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Mark competition as completed (Admin)
// @route   PATCH /api/history/complete/:competitionId
// @access  Private
const markCompleted = async (req, res) => {
  try {
    const competition = await Competition.findByIdAndUpdate(
      req.params.competitionId,
      { status: 'completed' },
      { new: true }
    );
    if (!competition) {
      return res.status(404).json({ success: false, message: 'Competition not found' });
    }
    res.json({ success: true, message: 'Competition marked as completed', data: competition });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get dashboard stats (Admin)
// @route   GET /api/history/stats
// @access  Private
const getDashboardStats = async (req, res) => {
  try {
    const [totalCompetitions, totalRegistrations, upcomingCount, completedCount] = await Promise.all([
      Competition.countDocuments({ isPublished: true }),
      Registration.countDocuments(),
      Competition.countDocuments({ status: 'upcoming', isPublished: true }),
      Competition.countDocuments({ status: 'completed' }),
    ]);

    const recentCompetitions = await Competition.find({ isPublished: true })
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        totalCompetitions,
        totalRegistrations,
        upcomingCount,
        completedCount,
        recentCompetitions,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getHistory, markCompleted, getDashboardStats };
