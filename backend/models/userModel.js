const { getPool } = require('./db');
const bcrypt = require('bcryptjs');

const createUser = async (username, email, password) => {
  const pool = getPool();
  const hashedPassword = await bcrypt.hash(password, 10);
  const [result] = await pool.query(
    'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
    [username, email, hashedPassword]
  );
  return result.insertId;
};

const getUserByEmail = async (email) => {
  const pool = getPool();
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];
};

const getUserByUsername = async (username) => {
  const pool = getPool();
  const [rows] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);
  return rows[0];
};

const getUserById = async (userId) => {
  const pool = getPool();
  const [rows] = await pool.query('SELECT user_id, username, email, created_at FROM users WHERE user_id = ?', [userId]);
  return rows[0];
};

const verifyPassword = async (password, hashedPassword) => {
  return await bcrypt.compare(password, hashedPassword);
};

module.exports = {
  createUser,
  getUserByEmail,
  getUserByUsername,
  getUserById,
  verifyPassword,
};

