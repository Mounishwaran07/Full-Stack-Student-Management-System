const path = require('path');
const mysql = require('mysql2/promise');

const envPath = path.resolve(__dirname, '../.env');
require('dotenv').config({ path: envPath });

const REQUIRED_ENV_VARS = ['DB_HOST', 'DB_USER', 'DB_NAME'];

/**
 * Validates that required database environment variables are present.
 * Allows an empty string for DB_PASSWORD (for local MySQL accounts with no password),
 * while still verifying that the DB_PASSWORD variable exists.
 */
function validateDbEnv() {
  const missing = REQUIRED_ENV_VARS.filter(
    (key) => !process.env[key] || !process.env[key].trim()
  );

  if (!Object.prototype.hasOwnProperty.call(process.env, 'DB_PASSWORD')) {
    missing.push('DB_PASSWORD');
  }

  if (missing.length > 0) {
    throw new Error(
      `Missing required database environment variables (${envPath}): ${missing.join(', ')}`
    );
  }
}

validateDbEnv();

const pool = mysql.createPool({
  host: process.env.DB_HOST.trim(),
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER.trim(),
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME.trim(),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

/**
 * Verifies connectivity to the existing MySQL database and confirms the students table is reachable.
 */
async function testConnection() {
  const connection = await pool.getConnection();
  try {
    await connection.ping();
    await connection.query('SELECT 1 FROM students LIMIT 1');
  } finally {
    connection.release();
  }
}

module.exports = {
  pool,
  testConnection,
};
