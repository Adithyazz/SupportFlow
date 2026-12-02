
const express = require('express');
const { asyncHandler } = require('../utils/errors');
const { authenticate, allowRoles } = require('../middleware/auth');

const auth = require('../controllers/authController');
const tickets = require('../controllers/ticketController');
const dashboard = require('../controllers/dashboardController');
const feedback = require('../controllers/feedbackController');
const users = require('../controllers/userController');

const router = express.Router();

// Public routes
router.post('/auth/register', asyncHandler(auth.register));
router.post('/auth/login', asyncHandler(auth.login));
router.get('/health', (_req, res) =>
  res.json({ status: 'ok', service: 'supportflow-api' })
);

// Authentication-required routes
router.get('/auth/me', authenticate, asyncHandler(auth.me));

router.get('/categories', authenticate, asyncHandler(tickets.categories));
router.get('/dashboard', authenticate, asyncHandler(dashboard.dashboard));

router.get(
  '/users/agents',
  authenticate,
  allowRoles('AGENT', 'ADMIN'),
  asyncHandler(users.listAgents)
);

router.post(
  '/users/agents',
  authenticate,
  allowRoles('ADMIN'),
  asyncHandler(users.createAgent)
);

router.get('/tickets', authenticate, asyncHandler(tickets.listTickets));

router.post(
  '/tickets',
  authenticate,
  allowRoles('CUSTOMER'),
  asyncHandler(tickets.createTicket)
);

router.get('/tickets/:id', authenticate, asyncHandler(tickets.getTicket));

router.patch(
  '/tickets/:id',
  authenticate,
  allowRoles('AGENT', 'ADMIN'),
  asyncHandler(tickets.updateTicket)
);

router.post(
  '/tickets/:id/comments',
  authenticate,
  asyncHandler(tickets.addComment)
);

router.post(
  '/tickets/:id/feedback',
  authenticate,
  allowRoles('CUSTOMER'),
  asyncHandler(feedback.createFeedback)
);

module.exports = router;
