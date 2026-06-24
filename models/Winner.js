const mongoose = require('mongoose');

const winnerSchema = new mongoose.Schema(
  {
    competition: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Competition',
      required: true,
    },
    registration: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Registration',
      required: true,
    },
    position: {
      type: Number,
      enum: [1, 2, 3],
      required: true,
    },
    prize: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

// Prevent duplicate positions per competition
winnerSchema.index({ competition: 1, position: 1 }, { unique: true });

module.exports = mongoose.model('Winner', winnerSchema);
