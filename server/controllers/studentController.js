const User = require('../models/User');

// Get all students (admin only)
exports.getAllStudents = async (req, res) => {
  try {
    const students = await User.find({ role: 'student' })
      .select('-password')
      .sort({ fullName: 1 });
    
    res.json({ students });
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({ message: 'Server error while fetching students' });
  }
};

// Get a single student
exports.getStudent = async (req, res) => {
  try {
    const student = await User.findById(req.params.id).select('-password');
    
    if (!student || student.role !== 'student') {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    res.json({ student });
  } catch (error) {
    console.error('Error fetching student:', error);
    res.status(500).json({ message: 'Server error while fetching student' });
  }
};

// Add a new student (admin only)
exports.addStudent = async (req, res) => {
  try {
    const { username, email, password, fullName, studentId, department } = req.body;
    
    // Check if user already exists
    const existingUser = await User.findOne({ 
      $or: [
        { email },
        { username },
        { studentId }
      ]
    });
    
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email, username, or student ID' });
    }
    
    // Create new student
    const student = new User({
      username,
      email,
      password,
      fullName,
      role: 'student',
      studentId,
      department
    });
    
    await student.save();
    
    res.status(201).json({
      message: 'Student added successfully',
      student: {
        id: student._id,
        username: student.username,
        email: student.email,
        fullName: student.fullName,
        studentId: student.studentId,
        department: student.department
      }
    });
  } catch (error) {
    console.error('Error adding student:', error);
    res.status(500).json({ message: 'Server error while adding student' });
  }
};

// Update a student
exports.updateStudent = async (req, res) => {
  try {
    const { fullName, email, department } = req.body;
    
    const student = await User.findById(req.params.id);
    
    if (!student || student.role !== 'student') {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    // Update student fields
    if (fullName) student.fullName = fullName;
    if (email) student.email = email;
    if (department) student.department = department;
    
    await student.save();
    
    res.json({ 
      message: 'Student updated successfully',
      student: {
        id: student._id,
        username: student.username,
        email: student.email,
        fullName: student.fullName,
        studentId: student.studentId,
        department: student.department
      }
    });
  } catch (error) {
    console.error('Error updating student:', error);
    res.status(500).json({ message: 'Server error while updating student' });
  }
};

// Delete a student (admin only)
exports.deleteStudent = async (req, res) => {
  try {
    const student = await User.findById(req.params.id);
    
    if (!student || student.role !== 'student') {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    await student.remove();
    
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    console.error('Error deleting student:', error);
    res.status(500).json({ message: 'Server error while deleting student' });
  }
};
