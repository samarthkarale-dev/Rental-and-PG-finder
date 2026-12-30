const { pool } = require('../config/db');

async function getStats() {
  const [[users]] = await pool.execute('SELECT COUNT(*) AS total FROM users');
  const [[pendingListings]] = await pool.execute(
    "SELECT COUNT(*) AS total FROM listings WHERE approval_status = 'pending'"
  );
  const [[approvedListings]] = await pool.execute(
    "SELECT COUNT(*) AS total FROM listings WHERE approval_status = 'approved'"
  );
  const [[pendingReports]] = await pool.execute(
    "SELECT COUNT(*) AS total FROM reports WHERE status = 'pending'"
  );

  return {
    totalUsers: users.total,
    pendingListings: pendingListings.total,
    approvedListings: approvedListings.total,
    pendingReports: pendingReports.total,
  };
}

async function getListings(status = '') {
  const hasFilter = ['pending', 'approved', 'rejected'].includes(status);
  const sql = `
    SELECT l.id, l.title, l.property_type, l.sharing_type, l.rent, l.deposit,
      l.city, l.locality, l.approval_status, l.rejection_reason, l.created_at,
      u.full_name AS owner_name, u.email AS owner_email
    FROM listings l
    JOIN users u ON u.id = l.owner_id
    ${hasFilter ? 'WHERE l.approval_status = ?' : ''}
    ORDER BY l.created_at DESC
  `;
  const [rows] = await pool.execute(sql, hasFilter ? [status] : []);
  return rows;
}

async function updateListingStatus(id, status, rejectionReason) {
  await pool.execute(
    'UPDATE listings SET approval_status = ?, rejection_reason = ? WHERE id = ?',
    [status, status === 'rejected' ? rejectionReason || null : null, id]
  );
  const [rows] = await pool.execute(
    'SELECT id, title, approval_status, rejection_reason FROM listings WHERE id = ? LIMIT 1',
    [id]
  );
  return rows[0] || null;
}

async function getUsers() {
  const [rows] = await pool.execute(
    `SELECT id, full_name, email, phone, role, is_active, created_at
     FROM users
     ORDER BY created_at DESC`
  );
  return rows.map((row) => ({ ...row, is_active: Boolean(row.is_active) }));
}

async function updateUserActive(id, isActive) {
  await pool.execute('UPDATE users SET is_active = ? WHERE id = ?', [isActive ? 1 : 0, id]);
  const [rows] = await pool.execute(
    'SELECT id, full_name, email, role, is_active FROM users WHERE id = ? LIMIT 1',
    [id]
  );
  if (!rows[0]) return null;
  return { ...rows[0], is_active: Boolean(rows[0].is_active) };
}

async function getReports(status = '') {
  const hasFilter = ['pending', 'reviewed', 'dismissed'].includes(status);
  const sql = `
    SELECT r.id, r.listing_id, r.reason, r.details, r.status, r.admin_note, r.created_at,
      l.title AS listing_title, l.city, l.locality,
      u.full_name AS reporter_name
    FROM reports r
    JOIN listings l ON l.id = r.listing_id
    JOIN users u ON u.id = r.reporter_id
    ${hasFilter ? 'WHERE r.status = ?' : ''}
    ORDER BY r.created_at DESC
  `;
  const [rows] = await pool.execute(sql, hasFilter ? [status] : []);
  return rows;
}

async function updateReportStatus(id, status, adminNote) {
  await pool.execute(
    'UPDATE reports SET status = ?, admin_note = ? WHERE id = ?',
    [status, adminNote || null, id]
  );
  const [rows] = await pool.execute(
    'SELECT id, status, admin_note FROM reports WHERE id = ? LIMIT 1',
    [id]
  );
  return rows[0] || null;
}

module.exports = {
  getStats,
  getListings,
  updateListingStatus,
  getUsers,
  updateUserActive,
  getReports,
  updateReportStatus,
};
