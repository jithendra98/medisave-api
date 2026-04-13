/**
 * ============================================
 * Database Configuration — MySQL Connection Pool
 * ============================================
 * Creates a reusable connection pool using mysql2/promise.
 * All models use this pool for async/await based queries.
 */

const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT, 10) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'medisave_db',
  waitForConnections: true,
  connectionLimit: 10,       // Max simultaneous connections
  queueLimit: 0,             // Unlimited queue (waits if pool is full)
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
});

module.exports = pool;
