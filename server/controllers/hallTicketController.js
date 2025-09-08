const HallTicket = require('../models/HallTicket');
const ExamRegistration = require('../models/ExamRegistration');
const fs = require('fs').promises;
const path = require('path');

// Get hall ticket for a student's exam
exports.getHallTicket = async (req, res) => {
  try {
    const { examId } = req.params;
    const studentId = req.user._id;
    
    // Find registration
    const registration = await ExamRegistration.findOne({
      student: studentId,
      exam: examId,
      status: 'approved'
    });
    
    if (!registration) {
      return res.status(404).json({ message: 'No approved registration found for this exam' });
    }
    
    if (!registration.hallTicketGenerated) {
      return res.status(400).json({ message: 'Hall ticket has not been generated yet' });
    }
    
    // Find hall ticket
    const hallTicket = await HallTicket.findOne({
      student: studentId,
      exam: examId,
      registration: registration._id
    }).populate('exam', 'title examDate venue');
    
    if (!hallTicket) {
      return res.status(404).json({ message: 'Hall ticket not found' });
    }
    
    res.json({ 
      message: 'Hall ticket retrieved successfully', 
      hallTicket,
      downloadLink: hallTicket.pdfPath
    });
  } catch (error) {
    console.error('Error getting hall ticket:', error);
    res.status(500).json({ message: 'Server error while getting hall ticket' });
  }
};

// Download hall ticket PDF
exports.downloadHallTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const studentId = req.user._id;
    
    // Find hall ticket
    const hallTicket = await HallTicket.findOne({
      _id: ticketId,
      student: studentId
    });
    
    if (!hallTicket || !hallTicket.pdfPath) {
      return res.status(404).json({ message: 'Hall ticket not found' });
    }
    
    const filePath = path.join(__dirname, '..', hallTicket.pdfPath);
    
    // Check if file exists
    try {
      await fs.access(filePath);
    } catch (error) {
      return res.status(404).json({ message: 'Hall ticket file not found' });
    }
    
    // Send file
    res.download(filePath, `Hall_Ticket_${hallTicket.ticketNumber}.pdf`);
  } catch (error) {
    console.error('Error downloading hall ticket:', error);
    res.status(500).json({ message: 'Server error while downloading hall ticket' });
  }
};
