/**
 * ============================================
 * Validation Middleware — express-validator rules
 * ============================================
 * Centralized validation rules for each endpoint.
 * Each export is an array of validation chains that
 * can be spread into route definitions.
 */

const { body, param, query } = require('express-validator');

// ---- Auth Validations ----

const registerRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required.')
    .isLength({ max: 100 })
    .withMessage('Name must be at most 100 characters.'),

  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required.')
    .isEmail()
    .withMessage('Please provide a valid email address.')
    .normalizeEmail(),

  body('password')
    .notEmpty()
    .withMessage('Password is required.')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters.'),

  body('phone')
    .optional()
    .trim()
    .isMobilePhone('en-IN')
    .withMessage('Please provide a valid Indian phone number.'),
];

const loginRules = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required.')
    .isEmail()
    .withMessage('Please provide a valid email address.')
    .normalizeEmail(),

  body('password')
    .notEmpty()
    .withMessage('Password is required.'),
];

// ---- Order Validations ----

const placeOrderRules = [
  body('items')
    .isArray({ min: 1 })
    .withMessage('Order must contain at least one item.'),

  body('items.*.medicine_id')
    .isInt({ gt: 0 })
    .withMessage('Each item must have a valid medicine_id.'),

  body('items.*.quantity')
    .isInt({ gt: 0 })
    .withMessage('Quantity must be a positive integer.'),

  body('items.*.price')
    .isFloat({ gt: 0 })
    .withMessage('Price must be a positive number.'),
];

const updateStatusRules = [
  param('id')
    .isInt({ gt: 0 })
    .withMessage('Order ID must be a valid integer.'),

  body('status')
    .notEmpty()
    .withMessage('Status is required.')
    .isIn(['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'])
    .withMessage('Status must be one of: pending, confirmed, shipped, delivered, cancelled.'),
];

// ---- Medicine Validations ----

const medicineIdRule = [
  param('id')
    .isInt({ gt: 0 })
    .withMessage('Medicine ID must be a valid integer.'),
];

module.exports = {
  registerRules,
  loginRules,
  placeOrderRules,
  updateStatusRules,
  medicineIdRule,
};
