const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const ticketController = require('../controllers/ticket.controller');
const { adminAuth } = require('../middleware/auth.middleware');

const ticketValidation = [
  body('customer_name').trim().notEmpty().withMessage('Name is required').isLength({ max: 255 }),
  body('customer_email').trim().isEmail().withMessage('Valid email required').normalizeEmail(),
  body('subject').trim().notEmpty().withMessage('Subject is required').isLength({ max: 500 }),
  body('description').trim().notEmpty().withMessage('Description is required').isLength({ min: 10, max: 5000 }),
];

// Public route — customers submit tickets
router.post('/', ticketValidation, ticketController.createTicket);

// Admin routes — require Bearer token
router.get('/stats', adminAuth, ticketController.getStats);
router.get('/', adminAuth, ticketController.listTickets);
router.get('/:id', adminAuth, ticketController.getTicket);
router.patch('/:id/status', adminAuth, ticketController.updateStatus);
router.delete('/:id', adminAuth, ticketController.deleteTicket);

module.exports = router;
