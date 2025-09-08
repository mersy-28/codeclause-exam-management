const StudentGroup = require('../models/StudentGroup');
const User = require('../models/User');

// Create a new student group
exports.createStudentGroup = async (req, res) => {
  try {
    const { name, description, students } = req.body;
    
    // Check if group name already exists
    const existingGroup = await StudentGroup.findOne({ name });
    if (existingGroup) {
      return res.status(400).json({ message: 'A group with this name already exists' });
    }
    
    // Verify all students exist and are actually students
    if (students && students.length > 0) {
      const foundStudents = await User.find({ 
        _id: { $in: students },
        role: 'student'
      });
      
      if (foundStudents.length !== students.length) {
        return res.status(400).json({ message: 'One or more student IDs are invalid' });
      }
    }
    
    const studentGroup = new StudentGroup({
      name,
      description,
      students: students || [],
      createdBy: req.user._id
    });
    
    await studentGroup.save();
    
    res.status(201).json({ message: 'Student group created successfully', studentGroup });
  } catch (error) {
    console.error('Error creating student group:', error);
    res.status(500).json({ message: 'Server error while creating student group' });
  }
};

// Get all student groups
exports.getAllGroups = async (req, res) => {
  try {
    const groups = await StudentGroup.find()
      .populate('createdBy', 'fullName')
      .sort({ createdAt: -1 });
    
    res.json({ groups });
  } catch (error) {
    console.error('Error fetching student groups:', error);
    res.status(500).json({ message: 'Server error while fetching student groups' });
  }
};

// Get a single student group
exports.getGroup = async (req, res) => {
  try {
    const group = await StudentGroup.findById(req.params.id)
      .populate('createdBy', 'fullName')
      .populate('students', 'fullName email studentId');
    
    if (!group) {
      return res.status(404).json({ message: 'Student group not found' });
    }
    
    res.json({ group });
  } catch (error) {
    console.error('Error fetching student group:', error);
    res.status(500).json({ message: 'Server error while fetching student group' });
  }
};

// Update a student group
exports.updateGroup = async (req, res) => {
  try {
    const { name, description, students } = req.body;
    
    const group = await StudentGroup.findById(req.params.id);
    
    if (!group) {
      return res.status(404).json({ message: 'Student group not found' });
    }
    
    // Check if another group has the same name
    if (name !== group.name) {
      const existingGroup = await StudentGroup.findOne({ name });
      if (existingGroup) {
        return res.status(400).json({ message: 'A group with this name already exists' });
      }
    }
    
    // Verify all students exist and are actually students
    if (students && students.length > 0) {
      const foundStudents = await User.find({ 
        _id: { $in: students },
        role: 'student'
      });
      
      if (foundStudents.length !== students.length) {
        return res.status(400).json({ message: 'One or more student IDs are invalid' });
      }
    }
    
    // Update group fields
    group.name = name;
    group.description = description;
    group.students = students || [];
    
    await group.save();
    
    res.json({ message: 'Student group updated successfully', group });
  } catch (error) {
    console.error('Error updating student group:', error);
    res.status(500).json({ message: 'Server error while updating student group' });
  }
};

// Delete a student group
exports.deleteGroup = async (req, res) => {
  try {
    const group = await StudentGroup.findById(req.params.id);
    
    if (!group) {
      return res.status(404).json({ message: 'Student group not found' });
    }
    
    await group.remove();
    
    res.json({ message: 'Student group deleted successfully' });
  } catch (error) {
    console.error('Error deleting student group:', error);
    res.status(500).json({ message: 'Server error while deleting student group' });
  }
};

// Add students to a group
exports.addStudentsToGroup = async (req, res) => {
  try {
    const { studentIds } = req.body;
    const groupId = req.params.id;
    
    if (!studentIds || !Array.isArray(studentIds) || studentIds.length === 0) {
      return res.status(400).json({ message: 'No student IDs provided' });
    }
    
    // Find the group
    const group = await StudentGroup.findById(groupId);
    if (!group) {
      return res.status(404).json({ message: 'Student group not found' });
    }
    
    // Verify all students exist and are actually students
    const foundStudents = await User.find({ 
      _id: { $in: studentIds },
      role: 'student'
    });
    
    if (foundStudents.length !== studentIds.length) {
      return res.status(400).json({ message: 'One or more student IDs are invalid' });
    }
    
    // Add students to group (avoid duplicates)
    const existingIds = group.students.map(id => id.toString());
    for (const studentId of studentIds) {
      if (!existingIds.includes(studentId.toString())) {
        group.students.push(studentId);
      }
    }
    
    await group.save();
    
    res.json({ 
      message: 'Students added to group successfully', 
      studentCount: group.students.length 
    });
  } catch (error) {
    console.error('Error adding students to group:', error);
    res.status(500).json({ message: 'Server error while adding students to group' });
  }
};

// Remove students from a group
exports.removeStudentsFromGroup = async (req, res) => {
  try {
    const { studentIds } = req.body;
    const groupId = req.params.id;
    
    if (!studentIds || !Array.isArray(studentIds) || studentIds.length === 0) {
      return res.status(400).json({ message: 'No student IDs provided' });
    }
    
    // Find the group
    const group = await StudentGroup.findById(groupId);
    if (!group) {
      return res.status(404).json({ message: 'Student group not found' });
    }
    
    // Remove students from group
    group.students = group.students.filter(
      studentId => !studentIds.includes(studentId.toString())
    );
    
    await group.save();
    
    res.json({ 
      message: 'Students removed from group successfully', 
      studentCount: group.students.length 
    });
  } catch (error) {
    console.error('Error removing students from group:', error);
    res.status(500).json({ message: 'Server error while removing students from group' });
  }
};
