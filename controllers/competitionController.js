const Competition = require('../models/Competition');

// @desc    Get all published competitions (with optional filters)
// @route   GET /api/competitions
// @access  Public
const getCompetitions = async (req, res) => {
  try {
    const { category, department, collegeName } = req.query;

    const filter = { isPublished: true };
    if (category) filter.category = category;
    if (department) filter.department = department;
    if (collegeName) filter.collegeName = new RegExp(collegeName, 'i');

    const competitions = await Competition.find(filter).sort({ date: 1 });
    res.json({ success: true, count: competitions.length, data: competitions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single competition
// @route   GET /api/competitions/:id
// @access  Public
const getCompetition = async (req, res) => {
  try {
    const competition = await Competition.findById(req.params.id);
    if (!competition) {
      return res.status(404).json({ success: false, message: 'Competition not found' });
    }
    res.json({ success: true, data: competition });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create competition (Admin)
// @route   POST /api/competitions
// @access  Private
const createCompetition = async (req, res) => {
  try {
    const competition = await Competition.create(req.body);
    res.status(201).json({ success: true, data: competition });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update competition (Admin)
// @route   PUT /api/competitions/:id
// @access  Private
const updateCompetition = async (req, res) => {
  try {
    const competition = await Competition.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!competition) {
      return res.status(404).json({ success: false, message: 'Competition not found' });
    }
    res.json({ success: true, data: competition });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Publish competition (Admin)
// @route   PATCH /api/competitions/:id/publish
// @access  Private
const publishCompetition = async (req, res) => {
  try {
    const competition = await Competition.findByIdAndUpdate(
      req.params.id,
      { isPublished: true },
      { new: true }
    );
    if (!competition) {
      return res.status(404).json({ success: false, message: 'Competition not found' });
    }
    res.json({ success: true, message: 'Competition published', data: competition });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete competition (Admin)
// @route   DELETE /api/competitions/:id
// @access  Private
const deleteCompetition = async (req, res) => {
  try {
    const competition = await Competition.findByIdAndDelete(req.params.id);
    if (!competition) {
      return res.status(404).json({ success: false, message: 'Competition not found' });
    }
    res.json({ success: true, message: 'Competition deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all competitions for Admin (published + unpublished)
// @route   GET /api/competitions/admin/all
// @access  Private
const getAllCompetitionsAdmin = async (req, res) => {
  try {
    const competitions = await Competition.find().sort({ createdAt: -1 });
    res.json({ success: true, count: competitions.length, data: competitions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getCompetitions,
  getCompetition,
  createCompetition,
  updateCompetition,
  publishCompetition,
  deleteCompetition,
  getAllCompetitionsAdmin,
};
