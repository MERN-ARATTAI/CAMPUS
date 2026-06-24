const mongoose = require('mongoose');

const competitionSchema = new mongoose.Schema(
  {
    eventTitle: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    competitionName: {
      type: String,
      required: [true, 'Competition name is required'],
      trim: true,
    },
    category: {
      type: String,
      enum: ['inter_college', 'intra_college'],
      required: [true, 'Category is required'],
    },
    department: {
      type: String,
      enum: ['CS', 'BIO', 'ENG', 'MICRO', 'COMMERCE'],
      required: [true, 'Department is required'],
    },
    collegeName: {
      type: String,
      trim: true,
      // Required for inter_college, optional for intra_college
    },
    maxParticipants: {
      type: Number,
      required: [true, 'Number of participants is required'],
      min: 1,
    },
    date: {
      type: Date,
      required: [true, 'Competition date is required'],
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    currentParticipants: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['upcoming', 'ongoing', 'completed'],
      default: 'upcoming',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Competition', competitionSchema);
