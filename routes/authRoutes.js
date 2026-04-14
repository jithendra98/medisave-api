/**
 * ============================================
 * Auth Routes
 * ============================================
 * POST /api/auth/register  → Create a new user
 * POST /api/auth/login     → Login and get JWT token
 */

const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const { registerRules, loginRules } = require('../middleware/validate');

// Register a new user
router.post('/register', registerRules, register);

// Login an existing user
router.post('/login', loginRules, login);

module.exports = router;
