const express = require('express');
const router = express.Router();

// Import authentication controller
const authController = require('../controllers/authController');

// Import authentication and security middleware
const { requireAuth } = require('../middleware/auth');
const { authLimiter } = require('../middleware/security');

// Registration routes
router.get('/register', authController.showRegister);

router.post(
    '/register',
    authLimiter,
    authController.register
);

// Login routes
router.get('/login', authController.showLogin);

router.post(
    '/login',
    authLimiter,
    authController.login
);

// Logout route
router.post('/logout', requireAuth, authController.logout);

module.exports = router;