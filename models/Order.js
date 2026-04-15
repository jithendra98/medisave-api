/**
 * ============================================
 * Order Model
 * ============================================
 * Handles database operations for `orders` and `order_items`.
 * Uses transactions to ensure order + items are created atomically.
 */

const pool = require('../config/db');

const Order = {
  /**
   * Create a new order with its items inside a transaction.
   * @param {number} userId
   * @param {Array}  items - [{ medicine_id, quantity, price }, ...]
   * @returns {Object} - { orderId, totalAmount }
   */
  async create(userId, items) {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      // Calculate total amount from individual items
      const totalAmount = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      // 1. Insert the order header
      const [orderResult] = await connection.execute(
        `INSERT INTO orders (user_id, total_amount, status) VALUES (?, ?, 'pending')`,
        [userId, totalAmount]
      );
      const orderId = orderResult.insertId;

      // 2. Insert each order item
      for (const item of items) {
        await connection.execute(
          `INSERT INTO order_items (order_id, medicine_id, quantity, price) VALUES (?, ?, ?, ?)`,
          [orderId, item.medicine_id, item.quantity, item.price]
        );
      }

      await connection.commit();
      return { orderId, totalAmount };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  },

  /**
   * Get all orders for a specific user, newest first.
   * @param {number} userId
   * @returns {Array}
   */
  async findByUser(userId) {
    const sql = `
      SELECT id, user_id, total_amount, status, created_at
      FROM orders
      WHERE user_id = ?
      ORDER BY created_at DESC
    `;
    const [rows] = await pool.execute(sql, [userId]);
    return rows;
  },

  /**
   * Get a single order with its items and medicine details.
   * @param {number} orderId
   * @returns {Object|null}
   */
  async findByIdWithItems(orderId) {
    // Fetch the order header
    const [orders] = await pool.execute(
      `SELECT * FROM orders WHERE id = ? LIMIT 1`,
      [orderId]
    );

    if (orders.length === 0) return null;

    // Fetch the order items with medicine names
    const [items] = await pool.execute(
      `
      SELECT
        oi.id,
        oi.medicine_id,
        oi.quantity,
        oi.price,
        m.name   AS medicine_name,
        m.brand  AS medicine_brand
      FROM order_items oi
      JOIN medicines m ON m.id = oi.medicine_id
      WHERE oi.order_id = ?
    `,
      [orderId]
    );

    return { ...orders[0], items };
  },

  /**
   * Update the status of an order.
   * @param {number} orderId
   * @param {string} status - One of: pending, confirmed, shipped, delivered, cancelled
   * @returns {Object} - MySQL update result
   */
  async updateStatus(orderId, status) {
    const sql = `UPDATE orders SET status = ? WHERE id = ?`;
    const [result] = await pool.execute(sql, [status, orderId]);
    return result;
  },
};

module.exports = Order;
