/**
 * ============================================
 * Schema Runner — Executes schema.sql against MySQL
 * ============================================
 * Usage: npm run schema
 * Reads the SQL file and executes each statement.
 */

const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config();

async function runSchema() {
  // Connect WITHOUT specifying a database (schema creates it)
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,  // Allow running multiple SQL statements
  });

  try {
    const schemaPath = path.join(__dirname, 'schema.sql');
    const sql = fs.readFileSync(schemaPath, 'utf-8');

    console.log('🗄️  Running database schema...');
    await connection.query(sql);
    console.log('✅ Schema created successfully!');
  } catch (error) {
    console.error('❌ Schema error:', error.message);
    process.exit(1);
  } finally {
    await connection.end();
    process.exit(0);
  }
}

runSchema();
