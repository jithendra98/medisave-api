/**
 * ============================================
 * User Model
 * ============================================
 * Handles all database operations for the `users` table.
 * Passwords are hashed with bcryptjs before storage.
 */

const pool = require('../config/db');
const bcrypt = require('bcryptjs');

const User = {
  /**
   * Create a new user with hashed password.
   * @param {Object} data - { name, email, password, phone }
   * @returns {Object} - MySQL insert result
   */
  async create({ name, email, password, phone }) {
    // Hash the password with 12 salt rounds
    const hashedPassword = await bcrypt.hash(password, 12);

    const sql = `INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)`;
    const [result] = await pool.execute(sql, [name, email, hashedPassword, phone || null]);
    return result;
  },

  /**
   * Find a user by email address.
   * @param {string} email
   * @returns {Object|null} - User row or null
   */
  async findByEmail(email) {
    const sql = `SELECT * FROM users WHERE email = ? LIMIT 1`;
    const [rows] = await pool.execute(sql, [email]);
    return rows[0] || null;
  },

  /**
   * Find a user by their ID.
   * @param {number} id
   * @returns {Object|null} - User row or null
   */
  async findById(id) {
    const sql = `SELECT id, name, email, phone, created_at FROM users WHERE id = ? LIMIT 1`;
    const [rows] = await pool.execute(sql, [id]);
    return rows[0] || null;
  },

  /**
   * Compare a plain-text password against the stored hash.
   * @param {string} plainPassword
   * @param {string} hashedPassword
   * @returns {boolean}
   */
  async comparePassword(plainPassword, hashedPassword) {
    return bcrypt.compare(plainPassword, hashedPassword);
  },
};

module.exports = User;
