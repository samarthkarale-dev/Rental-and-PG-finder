const { pool } = require('../config/db');

async function createReport({ listingId, reporterId, reason, details }) {
  const [result] = await pool.execute(
    'INSERT INTO reports (listing_id, reporter_id, reason, details) VALUES (?, ?, ?, ?)',
    [listingId, reporterId, reason, details || null]
  );
  return { id: result.insertId, listingId, reporterId, reason, details, status: 'pending' };
}

module.exports = {
  createReport,
};
