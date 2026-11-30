const express = require('express');
const router = express.Router();

// Import controller and authentication middleware
const ticketController = require('../controllers/ticketController');
const { requireAuth } = require('../middleware/auth');

// Public ticket directory
router.get('/', ticketController.getTickets);

// Protected create routes
router.get('/create', requireAuth, ticketController.showCreateForm);
router.post('/create', requireAuth, ticketController.createTicket);

// Protected update routes
router.get('/edit/:id', requireAuth, ticketController.showEditForm);
router.post('/edit/:id', requireAuth, ticketController.updateTicket);

// Protected delete route
router.post('/delete/:id', requireAuth, ticketController.deleteTicket);

module.exports = router;