const ExamRegistration = require('../models/ExamRegistration');
const Exam = require('../models/Exam');
const HallTicket = require('../models/HallTicket');
const User = require('../models/User');
const StudentGroup = require('../models/StudentGroup');
const { sendRegistrationApproval } = require('../utils/emailService');
const { generateHallTicket } = require('../utils/pdfGenerator');

// Submit exam registration form
exports.submitRegistration = async (req, res) => {
  try {
    const { examId, formData } = req.body;
    const studentId = req.user._id;
    
    // Check if exam exists
    const exam = await Exam.findById(examId);
    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }
    
    // Check if registration deadline has passed
    if (new Date(exam.registrationDeadline) < new Date()) {
      return res.status(400).json({ message: 'Registration deadline has passed' });
    }
    
    // Check if student is eligible for this exam (belongs to one of the eligible groups)
    const studentGroups = await StudentGroup.find({ 
      _id: { $in: exam.eligibleGroups },
      students: studentId
    });
    
    if (studentGroups.length === 0) {
      return res.status(403).json({ message: 'You are not eligible for this exam' });
    }
    
    // Check if student already registered for this exam
    const existingRegistration = await ExamRegistration.findOne({
      student: studentId,
      exam: examId
    });
    
    if (existingRegistration) {
      return res.status(400).json({ message: 'You have already registered for this exam' });
    }
    
    // Create new registration
    const registration = new ExamRegistration({
      student: studentId,
      exam: examId,
      formData,
      status: 'pending'
    });
    
    await registration.save();
    
    res.status(201).json({ 
      message: 'Exam registration submitted successfully',
      registration
    });
  } catch (error) {
    console.error('Error submitting exam registration:', error);
    res.status(500).json({ message: 'Server error while submitting exam registration' });
  }
};

// Get registrations for a student
exports.getStudentRegistrations = async (req, res) => {
  try {
    const studentId = req.user._id;
    
    const registrations = await ExamRegistration.find({ student: studentId })
      .populate('exam', 'title examDate venue')
      .sort({ submittedAt: -1 });
    
    res.json({ registrations });
  } catch (error) {
    console.error('Error fetching student registrations:', error);
    res.status(500).json({ message: 'Server error while fetching registrations' });
  }
};

// Get all registrations for an exam (admin only)
exports.getExamRegistrations = async (req, res) => {
  try {
    const { examId } = req.params;
    
    const registrations = await ExamRegistration.find({ exam: examId })
      .populate('student', 'fullName email studentId')
      .sort({ submittedAt: 1 });
    
    res.json({ registrations });
  } catch (error) {
    console.error('Error fetching exam registrations:', error);
    res.status(500).json({ message: 'Server error while fetching registrations' });
  }
};

// Approve or reject registration
exports.reviewRegistration = async (req, res) => {
  try {
    const { registrationId } = req.params;
    const { status } = req.body;
    
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status. Must be "approved" or "rejected"' });
    }
    
    const registration = await ExamRegistration.findById(registrationId);
    
    if (!registration) {
      return res.status(404).json({ message: 'Registration not found' });
    }
    
    // Update registration status
    registration.status = status;
    registration.reviewedBy = req.user._id;
    registration.reviewedAt = Date.now();
    
    await registration.save();
    
    // If approved, send email notification
    if (status === 'approved') {
      const student = await User.findById(registration.student);
      const exam = await Exam.findById(registration.exam);
      
      // Send email notification
      await sendRegistrationApproval(student, exam);
      
      // Generate a hall ticket
      const ticketNumber = `HT-${exam._id.toString().slice(-6)}-${student.studentId}`;
      
      const hallTicket = new HallTicket({
        student: student._id,
        exam: exam._id,
        registration: registration._id,
        ticketNumber
      });
      
      await hallTicket.save();
      
      // Generate PDF and update hall ticket path
      const pdfPath = await generateHallTicket(hallTicket, student, exam);
      hallTicket.pdfPath = pdfPath;
      await hallTicket.save();
      
      // Update registration with hall ticket info
      registration.hallTicketGenerated = true;
      registration.hallTicketDownloadLink = pdfPath;
      await registration.save();
    }
    
    res.json({ 
      message: `Registration ${status} successfully`,
      registration
    });
  } catch (error) {
    console.error('Error reviewing registration:', error);
    res.status(500).json({ message: 'Server error while reviewing registration' });
  }
};
