const mongoose = require('mongoose');

const hallTicketSchema = new mongoose.Schema({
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
  registration: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ExamRegistration',
    required: true
  },
  ticketNumber: {
    type: String,
    required: true,
    unique: true
  },
  generatedAt: {
    type: Date,
    default: Date.now
  },
  pdfPath: {
    type: String
  }
});

module.exports = mongoose.model('HallTicket', hallTicketSchema);
