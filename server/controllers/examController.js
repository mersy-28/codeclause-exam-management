const Exam = require('../models/Exam');
const StudentGroup = require('../models/StudentGroup');
const ExamRegistration = require('../models/ExamRegistration');
const User = require('../models/User');

// Create a new exam
exports.createExam = async (req, res) => {
  try {
    const { title, description, examDate, duration, venue, registrationDeadline, eligibleGroups } = req.body;
    
    const exam = new Exam({
      title,
      description,
      examDate,
      duration,
      venue,
      registrationDeadline,
      createdBy: req.user._id,
      eligibleGroups
    });
    
    await exam.save();
    
    res.status(201).json({ message: 'Exam created successfully', exam });
  } catch (error) {
    console.error('Error creating exam:', error);
    res.status(500).json({ message: 'Server error while creating exam' });
  }
};

// Get all exams (for admin)
exports.getAllExams = async (req, res) => {
  try {
    const exams = await Exam.find()
      .sort({ examDate: 1 })
      .populate('createdBy', 'fullName')
      .populate('eligibleGroups', 'name');
    
    res.json({ exams });
  } catch (error) {
    console.error('Error fetching exams:', error);
    res.status(500).json({ message: 'Server error while fetching exams' });
  }
};

// Get exams for a specific student
exports.getStudentExams = async (req, res) => {
  try {
    const studentId = req.user._id;
    
    // Find student groups this student belongs to
    const studentGroups = await StudentGroup.find({ students: studentId });
    const groupIds = studentGroups.map(group => group._id);
    
    // Find exams that this student is eligible for
    const exams = await Exam.find({
      eligibleGroups: { $in: groupIds },
      examDate: { $gte: new Date() } // Only future exams
    }).sort({ examDate: 1 });
    
    // Get registration status for each exam
    const examsWithStatus = await Promise.all(exams.map(async (exam) => {
      const registration = await ExamRegistration.findOne({
        student: studentId,
        exam: exam._id
      });
      
      return {
        ...exam._doc,
        registrationStatus: registration ? registration.status : 'not_registered',
        registrationId: registration ? registration._id : null,
        hallTicketGenerated: registration ? registration.hallTicketGenerated : false
      };
    }));
    
    res.json({ exams: examsWithStatus });
  } catch (error) {
    console.error('Error fetching student exams:', error);
    res.status(500).json({ message: 'Server error while fetching student exams' });
  }
};

// Get a single exam
exports.getExam = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id)
      .populate('createdBy', 'fullName')
      .populate('eligibleGroups');
    
    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }
    
    res.json({ exam });
  } catch (error) {
    console.error('Error fetching exam:', error);
    res.status(500).json({ message: 'Server error while fetching exam' });
  }
};

// Update an exam
exports.updateExam = async (req, res) => {
  try {
    const { title, description, examDate, duration, venue, registrationDeadline, eligibleGroups } = req.body;
    
    const exam = await Exam.findById(req.params.id);
    
    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }
    
    // Check if user is creator
    if (exam.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this exam' });
    }
    
    // Update exam fields
    exam.title = title;
    exam.description = description;
    exam.examDate = examDate;
    exam.duration = duration;
    exam.venue = venue;
    exam.registrationDeadline = registrationDeadline;
    exam.eligibleGroups = eligibleGroups;
    
    await exam.save();
    
    res.json({ message: 'Exam updated successfully', exam });
  } catch (error) {
    console.error('Error updating exam:', error);
    res.status(500).json({ message: 'Server error while updating exam' });
  }
};

// Delete an exam
exports.deleteExam = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);
    
    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }
    
    // Check if user is creator
    if (exam.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this exam' });
    }
    
    // Check if there are registrations
    const registrations = await ExamRegistration.countDocuments({ exam: exam._id });
    if (registrations > 0) {
      return res.status(400).json({ message: 'Cannot delete exam with existing registrations' });
    }
    
    await exam.remove();
    
    res.json({ message: 'Exam deleted successfully' });
  } catch (error) {
    console.error('Error deleting exam:', error);
    res.status(500).json({ message: 'Server error while deleting exam' });
  }
};
