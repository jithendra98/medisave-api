/**
 * ============================================
 * Order Routes (Protected — JWT required)
 * ============================================
 * POST  /api/orders             → Place a new order
 * GET   /api/orders             → Get user's order history
 * GET   /api/orders/:id         → Get single order details
 * PATCH /api/orders/:id/status  → Update order status
 */

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  placeOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
} = require('../controllers/orderController');
const { placeOrderRules, updateStatusRules } = require('../middleware/validate');

// All order routes require authentication
router.use(authMiddleware);

// Place a new order
router.post('/', placeOrderRules, placeOrder);

// Get user's order history
router.get('/', getUserOrders);

// Get a single order with items
router.get('/:id', getOrderById);

// Update order status
router.patch('/:id/status', updateStatusRules, updateOrderStatus);

module.exports = router;
