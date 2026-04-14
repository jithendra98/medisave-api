/**
 * ============================================
 * Medicine Model
 * ============================================
 * Handles all database operations for the `medicines` table.
 * Supports search, filtering by category, and substitute lookups.
 */

const pool = require('../config/db');

const Medicine = {
  /**
   * Get all medicines with optional search and category filter.
   * @param {Object} filters - { search, category }
   * @returns {Array} - List of medicine rows
   */
  async findAll({ search, category } = {}) {
    let sql = `SELECT * FROM medicines WHERE 1=1`;
    const params = [];

    // Full-text-style search on name, brand, and generic_name
    if (search) {
      sql += ` AND (name LIKE ? OR brand LIKE ? OR generic_name LIKE ?)`;
      const term = `%${search}%`;
      params.push(term, term, term);
    }

    // Filter by category
    if (category) {
      sql += ` AND category = ?`;
      params.push(category);
    }

    sql += ` ORDER BY name ASC`;

    const [rows] = await pool.execute(sql, params);
    return rows;
  },

  /**
   * Get a single medicine by ID.
   * @param {number} id
   * @returns {Object|null}
   */
  async findById(id) {
    const sql = `SELECT * FROM medicines WHERE id = ? LIMIT 1`;
    const [rows] = await pool.execute(sql, [id]);
    return rows[0] || null;
  },

  /**
   * Get all generic substitutes for a branded medicine.
   * Joins through the `substitutes` table to return the
   * substitute medicine details along with savings percentage.
   * @param {number} medicineId - The branded medicine ID
   * @returns {Array} - List of substitute objects
   */
  async findSubstitutes(medicineId) {
    const sql = `
      SELECT
        s.id            AS substitute_link_id,
        s.savings_percent,
        m.id            AS substitute_medicine_id,
        m.name,
        m.brand,
        m.generic_name,
        m.price,
        m.category,
        m.stock
      FROM substitutes s
      JOIN medicines m ON m.id = s.substitute_id
      WHERE s.medicine_id = ?
      ORDER BY s.savings_percent DESC
    `;
    const [rows] = await pool.execute(sql, [medicineId]);
    return rows;
  },

  /**
   * Get all distinct categories (for filter dropdowns).
   * @returns {Array} - List of category strings
   */
  async getCategories() {
    const sql = `SELECT DISTINCT category FROM medicines ORDER BY category ASC`;
    const [rows] = await pool.execute(sql);
    return rows.map((r) => r.category);
  },
};

module.exports = Medicine;
