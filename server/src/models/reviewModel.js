const { pool } = require('../config/db');

async function findByListing(listingId) {
  const [rows] = await pool.execute(
    `SELECT r.id, r.listing_id, r.tenant_id, r.rating, r.comment, r.created_at, r.updated_at,
       u.full_name AS tenant_name
     FROM reviews r
     JOIN users u ON u.id = r.tenant_id
     WHERE r.listing_id = ?
     ORDER BY r.created_at DESC`,
    [listingId]
  );

  const [summary] = await pool.execute(
    `SELECT ROUND(AVG(rating), 1) AS average_rating, COUNT(*) AS review_count
     FROM reviews
     WHERE listing_id = ?`,
    [listingId]
  );

  return {
    reviews: rows,
    averageRating: summary[0].average_rating ? Number(summary[0].average_rating) : null,
    reviewCount: Number(summary[0].review_count || 0),
  };
}

async function findById(id) {
  const [rows] = await pool.execute('SELECT * FROM reviews WHERE id = ? LIMIT 1', [id]);
  return rows[0] || null;
}

async function createReview({ listingId, tenantId, rating, comment }) {
  const [result] = await pool.execute(
    'INSERT INTO reviews (listing_id, tenant_id, rating, comment) VALUES (?, ?, ?, ?)',
    [listingId, tenantId, rating, comment]
  );
  return findById(result.insertId);
}

async function updateReview(id, { rating, comment }) {
  await pool.execute(
    'UPDATE reviews SET rating = ?, comment = ? WHERE id = ?',
    [rating, comment, id]
  );
  return findById(id);
}

async function deleteReview(id) {
  await pool.execute('DELETE FROM reviews WHERE id = ?', [id]);
}

module.exports = {
  findByListing,
  findById,
  createReview,
  updateReview,
  deleteReview,
};
