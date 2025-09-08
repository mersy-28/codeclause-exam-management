const express = require('express');
const router = express.Router();
const studentGroupController = require('../controllers/studentGroupController');
const { verifyToken, isAdmin } = require('../middleware/auth');

// Admin routes
router.post('/', verifyToken, isAdmin, studentGroupController.createStudentGroup);
router.get('/', verifyToken, isAdmin, studentGroupController.getAllGroups);
router.get('/:id', verifyToken, isAdmin, studentGroupController.getGroup);
router.put('/:id', verifyToken, isAdmin, studentGroupController.updateGroup);
router.delete('/:id', verifyToken, isAdmin, studentGroupController.deleteGroup);
router.post('/:id/students', verifyToken, isAdmin, studentGroupController.addStudentsToGroup);
router.delete('/:id/students', verifyToken, isAdmin, studentGroupController.removeStudentsFromGroup);

module.exports = router;
