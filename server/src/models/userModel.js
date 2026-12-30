const { pool } = require('../config/db');

async function findByEmail(email) {
  const [rows] = await pool.execute(
    `SELECT id, full_name, email, phone, password_hash, role, is_active, created_at
     FROM users
     WHERE email = ?
     LIMIT 1`,
    [email]
  );
  return rows[0] || null;
}

async function findById(id) {
  const [rows] = await pool.execute(
    `SELECT id, full_name, email, phone, role, is_active, created_at
     FROM users
     WHERE id = ?
     LIMIT 1`,
    [id]
  );
  return rows[0] || null;
}

async function createUser({ fullName, email, phone, passwordHash, role }) {
  const [result] = await pool.execute(
    `INSERT INTO users (full_name, email, phone, password_hash, role)
     VALUES (?, ?, ?, ?, ?)`,
    [fullName, email, phone, passwordHash, role]
  );
  return findById(result.insertId);
}

module.exports = {
  findByEmail,
  findById,
  createUser,
};
