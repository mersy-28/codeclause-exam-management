const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { verifyToken, isAdmin, isAdminOrSelf } = require('../middleware/auth');

// Admin routes
router.get('/', verifyToken, isAdmin, studentController.getAllStudents);
router.post('/', verifyToken, isAdmin, studentController.addStudent);
router.delete('/:id', verifyToken, isAdmin, studentController.deleteStudent);

// Shared routes
router.get('/:id', verifyToken, isAdminOrSelf, studentController.getStudent);
router.put('/:id', verifyToken, isAdminOrSelf, studentController.updateStudent);

module.exports = router;
