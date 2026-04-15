/**
 * ============================================
 * Order Controller
 * ============================================
 * Handles placing orders, viewing order history,
 * order details, and status updates.
 */

const { validationResult } = require('express-validator');
const Order = require('../models/Order');

/**
 * POST /api/orders
 * Place a new order with multiple items.
 * Body: { items: [{ medicine_id, quantity, price }, ...] }
 */
const placeOrder = async (req, res) => {
  try {
    // 1. Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const userId = req.user.id;
    const { items } = req.body;

    // 2. Create the order (transaction-based)
    const { orderId, totalAmount } = await Order.create(userId, items);

    return res.status(201).json({
      success: true,
      message: 'Order placed successfully.',
      data: {
        orderId,
        totalAmount,
        itemCount: items.length,
        status: 'pending',
      },
    });
  } catch (error) {
    console.error('Place order error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error.',
    });
  }
};

/**
 * GET /api/orders
 * Get the logged-in user's order history.
 */
const getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const orders = await Order.findByUser(userId);

    return res.status(200).json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    console.error('Get orders error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error.',
    });
  }
};

/**
 * GET /api/orders/:id
 * Get a single order with its items.
 * Users can only view their own orders.
 */
const getOrderById = async (req, res) => {
  try {
    const orderId = req.params.id;
    const order = await Order.findByIdWithItems(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found.',
      });
    }

    // Ensure the order belongs to the logged-in user
    if (order.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. This is not your order.',
      });
    }

    return res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    console.error('Get order error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error.',
    });
  }
};

/**
 * PATCH /api/orders/:id/status
 * Update the status of an order.
 * Body: { status: 'confirmed' | 'shipped' | 'delivered' | 'cancelled' }
 */
const updateOrderStatus = async (req, res) => {
  try {
    // 1. Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const orderId = req.params.id;
    const { status } = req.body;

    // 2. Verify the order exists
    const order = await Order.findByIdWithItems(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found.',
      });
    }

    // 3. Update the status
    await Order.updateStatus(orderId, status);

    return res.status(200).json({
      success: true,
      message: `Order status updated to '${status}'.`,
      data: { orderId: parseInt(orderId), status },
    });
  } catch (error) {
    console.error('Update status error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error.',
    });
  }
};

module.exports = {
  placeOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
};
