const { pool } = require('../config/db');

async function createEnquiry({ listingId, tenantId, message }) {
  const [result] = await pool.execute(
    'INSERT INTO enquiries (listing_id, tenant_id, message) VALUES (?, ?, ?)',
    [listingId, tenantId, message]
  );
  return findById(result.insertId);
}

async function findById(id) {
  const [rows] = await pool.execute(
    `SELECT e.*, l.title AS listing_title, l.owner_id, l.city, l.locality,
       t.full_name AS tenant_name, t.phone AS tenant_phone
     FROM enquiries e
     JOIN listings l ON l.id = e.listing_id
     JOIN users t ON t.id = e.tenant_id
     WHERE e.id = ?
     LIMIT 1`,
    [id]
  );
  return rows[0] || null;
}

async function findSentByTenant(tenantId) {
  const [rows] = await pool.execute(
    `SELECT e.*, l.title AS listing_title, l.city, l.locality,
       o.full_name AS owner_name, o.phone AS owner_phone
     FROM enquiries e
     JOIN listings l ON l.id = e.listing_id
     JOIN users o ON o.id = l.owner_id
     WHERE e.tenant_id = ?
     ORDER BY e.created_at DESC`,
    [tenantId]
  );
  return rows;
}

async function findReceivedByOwner(ownerId) {
  const [rows] = await pool.execute(
    `SELECT e.*, l.title AS listing_title, l.city, l.locality,
       t.full_name AS tenant_name, t.phone AS tenant_phone
     FROM enquiries e
     JOIN listings l ON l.id = e.listing_id
     JOIN users t ON t.id = e.tenant_id
     WHERE l.owner_id = ?
     ORDER BY e.created_at DESC`,
    [ownerId]
  );
  return rows;
}

async function replyToEnquiry(id, replyText) {
  await pool.execute(
    `UPDATE enquiries
     SET owner_reply = ?, status = 'replied', replied_at = NOW()
     WHERE id = ?`,
    [replyText, id]
  );
  return findById(id);
}

module.exports = {
  createEnquiry,
  findById,
  findSentByTenant,
  findReceivedByOwner,
  replyToEnquiry,
};
