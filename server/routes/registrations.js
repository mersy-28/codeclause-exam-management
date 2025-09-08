const express = require('express');
const router = express.Router();
const registrationController = require('../controllers/registrationController');
const { verifyToken, isAdmin, isStudent } = require('../middleware/auth');

// Student routes
router.post('/', verifyToken, isStudent, registrationController.submitRegistration);
router.get('/student', verifyToken, isStudent, registrationController.getStudentRegistrations);

// Admin routes
router.get('/exam/:examId', verifyToken, isAdmin, registrationController.getExamRegistrations);
router.put('/:registrationId', verifyToken, isAdmin, registrationController.reviewRegistration);

module.exports = router;
