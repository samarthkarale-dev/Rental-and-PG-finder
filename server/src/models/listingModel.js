const { pool } = require('../config/db');

async function getAllAmenities() {
  const [rows] = await pool.execute('SELECT id, name FROM amenities ORDER BY name ASC');
  return rows;
}

async function getImagesByListingIds(listingIds) {
  if (listingIds.length === 0) return {};
  const placeholders = listingIds.map(() => '?').join(',');
  const [rows] = await pool.execute(
    `SELECT id, listing_id, file_name, file_path, is_primary, sort_order
     FROM listing_images
     WHERE listing_id IN (${placeholders})
     ORDER BY is_primary DESC, sort_order ASC, id ASC`,
    listingIds
  );

  const grouped = {};
  for (const row of rows) {
    if (!grouped[row.listing_id]) grouped[row.listing_id] = [];
    grouped[row.listing_id].push(row);
  }
  return grouped;
}

async function getAmenitiesByListingIds(listingIds) {
  if (listingIds.length === 0) return {};
  const placeholders = listingIds.map(() => '?').join(',');
  const [rows] = await pool.execute(
    `SELECT la.listing_id, a.id, a.name
     FROM listing_amenities la
     JOIN amenities a ON a.id = la.amenity_id
     WHERE la.listing_id IN (${placeholders})
     ORDER BY a.name ASC`,
    listingIds
  );

  const grouped = {};
  for (const row of rows) {
    if (!grouped[row.listing_id]) grouped[row.listing_id] = [];
    grouped[row.listing_id].push({ id: row.id, name: row.name });
  }
  return grouped;
}

async function attachDetails(rows) {
  if (rows.length === 0) return [];
  const ids = rows.map((row) => row.id);
  const [imagesMap, amenitiesMap] = await Promise.all([
    getImagesByListingIds(ids),
    getAmenitiesByListingIds(ids),
  ]);

  return rows.map((row) => ({
    ...row,
    is_available: Boolean(row.is_available),
    images: imagesMap[row.id] || [],
    amenities: amenitiesMap[row.id] || [],
  }));
}

async function findById(id) {
  const [rows] = await pool.execute(
    `SELECT l.*, u.full_name AS owner_name, u.phone AS owner_phone,
       ROUND(AVG(r.rating), 1) AS average_rating,
       COUNT(DISTINCT r.id) AS review_count
     FROM listings l
     JOIN users u ON u.id = l.owner_id
     LEFT JOIN reviews r ON r.listing_id = l.id
     WHERE l.id = ?
     GROUP BY l.id, u.full_name, u.phone
     LIMIT 1`,
    [id]
  );
  if (rows.length === 0) return null;
  const enriched = await attachDetails(rows);
  return {
    ...enriched[0],
    average_rating: enriched[0].average_rating ? Number(enriched[0].average_rating) : null,
    review_count: Number(enriched[0].review_count || 0),
  };
}

const SORT_MAP = {
  newest: 'l.created_at DESC',
  rent_asc: 'l.rent ASC, l.created_at DESC',
  rent_desc: 'l.rent DESC, l.created_at DESC',
};

async function searchApprovedListings(filters = {}) {
  const conditions = ["l.approval_status = 'approved'"];
  const params = [];

  if (filters.city) {
    conditions.push('l.city LIKE ?');
    params.push(`%${filters.city}%`);
  }
  if (filters.locality) {
    conditions.push('(l.locality LIKE ? OR l.city LIKE ? OR l.title LIKE ?)');
    params.push(`%${filters.locality}%`, `%${filters.locality}%`, `%${filters.locality}%`);
  }
  if (filters.minRent !== null) {
    conditions.push('l.rent >= ?');
    params.push(filters.minRent);
  }
  if (filters.maxRent !== null) {
    conditions.push('l.rent <= ?');
    params.push(filters.maxRent);
  }
  if (filters.propertyType) {
    conditions.push('l.property_type = ?');
    params.push(filters.propertyType);
  }
  if (filters.sharingType) {
    conditions.push('l.sharing_type = ?');
    params.push(filters.sharingType);
  }
  if (filters.genderPreference) {
    conditions.push('l.gender_preference = ?');
    params.push(filters.genderPreference);
  }
  if (filters.furnishing) {
    conditions.push('l.furnishing = ?');
    params.push(filters.furnishing);
  }
  if (filters.foodAvailable) {
    conditions.push('l.food_available = ?');
    params.push(filters.foodAvailable);
  }
  if (filters.amenityIds.length > 0) {
    const placeholders = filters.amenityIds.map(() => '?').join(',');
    conditions.push(
      `l.id IN (
        SELECT listing_id FROM listing_amenities
        WHERE amenity_id IN (${placeholders})
        GROUP BY listing_id
        HAVING COUNT(DISTINCT amenity_id) = ?
      )`
    );
    params.push(...filters.amenityIds, filters.amenityIds.length);
  }

  const whereClause = conditions.join(' AND ');
  const orderBy = SORT_MAP[filters.sort] || SORT_MAP.newest;
  const page = filters.page;
  const limit = filters.limit;
  const offset = (page - 1) * limit;

  const [countRows] = await pool.execute(
    `SELECT COUNT(*) AS total FROM listings l WHERE ${whereClause}`,
    params
  );
  const total = countRows[0].total;

  // MySQL prepared statements require integer LIMIT/OFFSET literals safely validated above.
  const [rows] = await pool.execute(
    `SELECT l.id, l.owner_id, l.title, l.property_type, l.sharing_type,
       l.gender_preference, l.furnishing, l.food_available,
       l.rent, l.deposit, l.city, l.locality, l.available_from,
       l.is_available, l.approval_status, l.created_at,
       ROUND(AVG(r.rating), 1) AS average_rating,
       COUNT(DISTINCT r.id) AS review_count
     FROM listings l
     LEFT JOIN reviews r ON r.listing_id = l.id
     WHERE ${whereClause}
     GROUP BY l.id
     ORDER BY ${orderBy}
     LIMIT ${limit} OFFSET ${offset}`,
    params
  );

  const enriched = await attachDetails(rows);
  const items = enriched.map((item) => ({
    ...item,
    average_rating: item.average_rating ? Number(item.average_rating) : null,
    review_count: Number(item.review_count || 0),
  }));

  return {
    listings: items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  };
}

async function findOwnerListings(ownerId) {
  const [rows] = await pool.execute(
    `SELECT * FROM listings
     WHERE owner_id = ?
     ORDER BY created_at DESC`,
    [ownerId]
  );
  return attachDetails(rows);
}

async function replaceAmenities(listingId, amenityIds) {
  await pool.execute('DELETE FROM listing_amenities WHERE listing_id = ?', [listingId]);
  if (amenityIds.length === 0) return;

  const values = amenityIds.map(() => '(?, ?)').join(', ');
  const params = amenityIds.flatMap((amenityId) => [listingId, amenityId]);
  await pool.execute(
    `INSERT IGNORE INTO listing_amenities (listing_id, amenity_id) VALUES ${values}`,
    params
  );
}

async function createListing(ownerId, data) {
  const [result] = await pool.execute(
    `INSERT INTO listings (
      owner_id, title, description, property_type, sharing_type, gender_preference,
      furnishing, food_available, rent, deposit, city, locality, address,
      available_from, is_available, approval_status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`,
    [
      ownerId,
      data.title,
      data.description,
      data.propertyType,
      data.sharingType,
      data.genderPreference,
      data.furnishing,
      data.foodAvailable,
      data.rent,
      data.deposit,
      data.city,
      data.locality,
      data.address,
      data.availableFrom,
      data.isAvailable ? 1 : 0,
    ]
  );

  await replaceAmenities(result.insertId, data.amenityIds);
  return findById(result.insertId);
}

async function updateListing(id, data) {
  await pool.execute(
    `UPDATE listings SET
      title = ?, description = ?, property_type = ?, sharing_type = ?,
      gender_preference = ?, furnishing = ?, food_available = ?,
      rent = ?, deposit = ?, city = ?, locality = ?, address = ?,
      available_from = ?, is_available = ?
     WHERE id = ?`,
    [
      data.title,
      data.description,
      data.propertyType,
      data.sharingType,
      data.genderPreference,
      data.furnishing,
      data.foodAvailable,
      data.rent,
      data.deposit,
      data.city,
      data.locality,
      data.address,
      data.availableFrom,
      data.isAvailable ? 1 : 0,
      id,
    ]
  );

  await replaceAmenities(id, data.amenityIds);
  return findById(id);
}

async function deleteListing(id) {
  await pool.execute('DELETE FROM listings WHERE id = ?', [id]);
}

async function countImages(listingId) {
  const [rows] = await pool.execute(
    'SELECT COUNT(*) AS total FROM listing_images WHERE listing_id = ?',
    [listingId]
  );
  return rows[0].total;
}

async function addImages(listingId, files, startingCount) {
  const created = [];
  for (let i = 0; i < files.length; i += 1) {
    const file = files[i];
    const filePath = `/uploads/${file.filename}`;
    const isPrimary = startingCount === 0 && i === 0 ? 1 : 0;
    const sortOrder = startingCount + i;

    const [result] = await pool.execute(
      `INSERT INTO listing_images (listing_id, file_name, file_path, is_primary, sort_order)
       VALUES (?, ?, ?, ?, ?)`,
      [listingId, file.filename, filePath, isPrimary, sortOrder]
    );
    created.push({
      id: result.insertId,
      listing_id: listingId,
      file_name: file.filename,
      file_path: filePath,
      is_primary: Boolean(isPrimary),
      sort_order: sortOrder,
    });
  }
  return created;
}

async function findImageById(listingId, imageId) {
  const [rows] = await pool.execute(
    'SELECT * FROM listing_images WHERE id = ? AND listing_id = ? LIMIT 1',
    [imageId, listingId]
  );
  return rows[0] || null;
}

async function deleteImage(imageId) {
  await pool.execute('DELETE FROM listing_images WHERE id = ?', [imageId]);
}

module.exports = {
  getAllAmenities,
  attachDetails,
  findById,
  searchApprovedListings,
  findOwnerListings,
  createListing,
  updateListing,
  deleteListing,
  countImages,
  addImages,
  findImageById,
  deleteImage,
};
