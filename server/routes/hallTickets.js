const express = require('express');
const router = express.Router();
const hallTicketController = require('../controllers/hallTicketController');
const { verifyToken, isStudent } = require('../middleware/auth');

// Student routes
router.get('/:examId', verifyToken, isStudent, hallTicketController.getHallTicket);
router.get('/download/:ticketId', verifyToken, isStudent, hallTicketController.downloadHallTicket);

module.exports = router;
