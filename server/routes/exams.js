const express = require('express');
const router = express.Router();
const examController = require('../controllers/examController');
const { verifyToken, isAdmin, isStudent } = require('../middleware/auth');

// Admin routes
router.post('/', verifyToken, isAdmin, examController.createExam);
router.get('/all', verifyToken, isAdmin, examController.getAllExams);
router.put('/:id', verifyToken, isAdmin, examController.updateExam);
router.delete('/:id', verifyToken, isAdmin, examController.deleteExam);

// Student routes
router.get('/student', verifyToken, isStudent, examController.getStudentExams);

// Shared routes
router.get('/:id', verifyToken, examController.getExam);

module.exports = router;
