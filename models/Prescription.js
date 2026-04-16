/**
 * ============================================
 * Prescription Model
 * ============================================
 * Handles database operations for the `prescriptions` table.
 * Stores file paths of uploaded prescription images.
 */

const pool = require('../config/db');

const Prescription = {
  /**
   * Create a new prescription record.
   * @param {number} userId
   * @param {string} imageUrl - File path or URL of the uploaded image
   * @returns {Object} - MySQL insert result
   */
  async create(userId, imageUrl) {
    const sql = `INSERT INTO prescriptions (user_id, image_url) VALUES (?, ?)`;
    const [result] = await pool.execute(sql, [userId, imageUrl]);
    return result;
  },

  /**
   * Get all prescriptions for a specific user, newest first.
   * @param {number} userId
   * @returns {Array}
   */
  async findByUser(userId) {
    const sql = `
      SELECT id, user_id, image_url, status, uploaded_at
      FROM prescriptions
      WHERE user_id = ?
      ORDER BY uploaded_at DESC
    `;
    const [rows] = await pool.execute(sql, [userId]);
    return rows;
  },

  /**
   * Get a single prescription by its ID.
   * @param {number} id
   * @returns {Object|null}
   */
  async findById(id) {
    const sql = `SELECT * FROM prescriptions WHERE id = ? LIMIT 1`;
    const [rows] = await pool.execute(sql, [id]);
    return rows[0] || null;
  },
};

module.exports = Prescription;
