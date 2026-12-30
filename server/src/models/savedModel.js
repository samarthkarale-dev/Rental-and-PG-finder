const { pool } = require('../config/db');
const listingModel = require('./listingModel');

async function getSavedByTenant(tenantId) {
  const [rows] = await pool.execute(
    `SELECT l.*
     FROM saved_listings s
     JOIN listings l ON l.id = s.listing_id
     WHERE s.tenant_id = ? AND l.approval_status = 'approved'
     ORDER BY s.created_at DESC`,
    [tenantId]
  );
  return listingModel.attachDetails(rows);
}

async function isSavedByTenant(tenantId, listingId) {
  const [rows] = await pool.execute(
    'SELECT 1 FROM saved_listings WHERE tenant_id = ? AND listing_id = ? LIMIT 1',
    [tenantId, listingId]
  );
  return rows.length > 0;
}

async function saveListing(tenantId, listingId) {
  await pool.execute(
    'INSERT IGNORE INTO saved_listings (tenant_id, listing_id) VALUES (?, ?)',
    [tenantId, listingId]
  );
}

async function removeSavedListing(tenantId, listingId) {
  await pool.execute(
    'DELETE FROM saved_listings WHERE tenant_id = ? AND listing_id = ?',
    [tenantId, listingId]
  );
}

module.exports = {
  getSavedByTenant,
  isSavedByTenant,
  saveListing,
  removeSavedListing,
};
