const mongoose = require('mongoose');

const examRegistrationSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  exam: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Exam',
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  formData: {
    type: Object,
    required: true
  },
  hallTicketGenerated: {
    type: Boolean,
    default: false
  },
  hallTicketDownloadLink: {
    type: String
  },
  submittedAt: {
    type: Date,
    default: Date.now
  },
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reviewedAt: {
    type: Date
  }
});

// Ensure a student can register for an exam only once
examRegistrationSchema.index({ student: 1, exam: 1 }, { unique: true });

module.exports = mongoose.model('ExamRegistration', examRegistrationSchema);
