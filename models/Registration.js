const mongoose = require('mongoose');

const participantSchema = new mongoose.Schema({
  name:    { type: String, required: true, trim: true },
  rollNo:  { type: String, required: true, trim: true },
  department: {
    type: String,
    enum: ['CS', 'BIO', 'ENG', 'MICRO', 'COMMERCE'],
    required: true,
  },
  year:    { type: String, required: true },
  phoneNo: { type: String, required: true },
});

const registrationSchema = new mongoose.Schema(
  {
    competition: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Competition',
      required: true,
    },
    participants: {
      type: [participantSchema],
      validate: {
        validator: (arr) => arr.length >= 1 && arr.length <= 10,
        message: 'Must have between 1 and 10 participants',
      },
    },
    registrationStatus: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'confirmed',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Registration', registrationSchema);
