const fs = require('fs');
const path = require('path');
const AppError = require('../utils/appError');
const listingModel = require('../models/listingModel');
const { validateListing } = require('../validators/listingValidator');
const { UPLOAD_DIR, MAX_FILES_PER_LISTING } = require('../middleware/upload');

function removeFileQuietly(fileName) {
  const fullPath = path.join(UPLOAD_DIR, fileName);
  fs.unlink(fullPath, (err) => {
    if (err && err.code !== 'ENOENT') {
      console.error('Could not delete file:', fullPath, err.message);
    }
  });
}

function cleanupUploadedFiles(files = []) {
  for (const file of files) {
    removeFileQuietly(file.filename);
  }
}

function parsePositiveId(value, label = 'ID') {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError(400, `Invalid ${label}.`);
  }
  return id;
}

function parseOptionalInt(value) {
  if (value === undefined || value === null || value === '') return null;
  const num = Number(value);
  return Number.isInteger(num) && num >= 0 ? num : null;
}

async function getPublicListings(req, res, next) {
  try {
    const q = req.query;
    const page = Math.max(1, parseOptionalInt(q.page) || 1);
    const limit = Math.min(24, Math.max(1, parseOptionalInt(q.limit) || 9));
    const amenityIds = typeof q.amenities === 'string' && q.amenities.trim()
      ? q.amenities
          .split(',')
          .map(Number)
          .filter((id) => Number.isInteger(id) && id > 0)
      : [];

    const result = await listingModel.searchApprovedListings({
      city: typeof q.city === 'string' ? q.city.trim() : '',
      locality: typeof q.locality === 'string' ? q.locality.trim() : '',
      minRent: parseOptionalInt(q.minRent),
      maxRent: parseOptionalInt(q.maxRent),
      propertyType: typeof q.propertyType === 'string' ? q.propertyType.trim() : '',
      sharingType: typeof q.sharingType === 'string' ? q.sharingType.trim() : '',
      genderPreference: typeof q.genderPreference === 'string' ? q.genderPreference.trim() : '',
      furnishing: typeof q.furnishing === 'string' ? q.furnishing.trim() : '',
      foodAvailable: typeof q.foodAvailable === 'string' ? q.foodAvailable.trim() : '',
      amenityIds,
      sort: typeof q.sort === 'string' ? q.sort.trim() : 'newest',
      page,
      limit,
    });

    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

async function getPublicListingById(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id, 'listing ID');
    const listing = await listingModel.findById(id);
    if (!listing) {
      throw new AppError(404, 'Listing not found.');
    }

    const canViewUnapproved =
      req.user && (req.user.role === 'admin' || req.user.id === listing.owner_id);
    if (listing.approval_status !== 'approved' && !canViewUnapproved) {
      throw new AppError(404, 'Listing not found.');
    }

    // Only expose the owner's phone number to logged-in users.
    const { owner_name, owner_phone, ...rest } = listing;
    res.status(200).json({
      listing: {
        ...rest,
        owner: {
          name: owner_name,
          phone: req.user ? owner_phone : null,
        },
      },
    });
  } catch (err) {
    next(err);
  }
}

async function getAmenities(_req, res, next) {
  try {
    const amenities = await listingModel.getAllAmenities();
    res.status(200).json({ amenities });
  } catch (err) {
    next(err);
  }
}

async function getMyListings(req, res, next) {
  try {
    const listings = await listingModel.findOwnerListings(req.user.id);
    res.status(200).json({ listings });
  } catch (err) {
    next(err);
  }
}

async function getOwnerListingById(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id, 'listing ID');
    const listing = await listingModel.findById(id);
    if (!listing) {
      throw new AppError(404, 'Listing not found.');
    }
    if (listing.owner_id !== req.user.id) {
      throw new AppError(403, 'You can only view your own listings here.');
    }
    res.status(200).json({ listing });
  } catch (err) {
    next(err);
  }
}

async function createListing(req, res, next) {
  try {
    const { errors, data } = validateListing(req.body);
    if (errors.length > 0) {
      throw new AppError(400, 'Validation failed.', errors);
    }

    const listing = await listingModel.createListing(req.user.id, data);
    res.status(201).json({ listing });
  } catch (err) {
    next(err);
  }
}

async function updateListing(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id, 'listing ID');
    const existing = await listingModel.findById(id);
    if (!existing) {
      throw new AppError(404, 'Listing not found.');
    }
    if (existing.owner_id !== req.user.id) {
      throw new AppError(403, 'You can only edit your own listings.');
    }

    const { errors, data } = validateListing(req.body);
    if (errors.length > 0) {
      throw new AppError(400, 'Validation failed.', errors);
    }

    const listing = await listingModel.updateListing(id, data);
    res.status(200).json({ listing });
  } catch (err) {
    next(err);
  }
}

async function deleteListing(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id, 'listing ID');
    const existing = await listingModel.findById(id);
    if (!existing) {
      throw new AppError(404, 'Listing not found.');
    }
    if (existing.owner_id !== req.user.id) {
      throw new AppError(403, 'You can only delete your own listings.');
    }

    await listingModel.deleteListing(id);
    for (const img of existing.images) {
      removeFileQuietly(img.file_name);
    }

    res.status(200).json({ message: 'Listing deleted successfully.' });
  } catch (err) {
    next(err);
  }
}

async function uploadImages(req, res, next) {
  const files = req.files || [];
  try {
    const id = parsePositiveId(req.params.id, 'listing ID');
    if (files.length === 0) {
      throw new AppError(400, 'Please select at least one image to upload.');
    }

    const existing = await listingModel.findById(id);
    if (!existing) {
      cleanupUploadedFiles(files);
      throw new AppError(404, 'Listing not found.');
    }
    if (existing.owner_id !== req.user.id) {
      cleanupUploadedFiles(files);
      throw new AppError(403, 'You can only upload images to your own listings.');
    }

    const currentCount = await listingModel.countImages(id);
    if (currentCount + files.length > MAX_FILES_PER_LISTING) {
      cleanupUploadedFiles(files);
      throw new AppError(400, `A listing can have at most ${MAX_FILES_PER_LISTING} images.`);
    }

    const images = await listingModel.addImages(id, files, currentCount);
    res.status(201).json({ images });
  } catch (err) {
    next(err);
  }
}

async function deleteImage(req, res, next) {
  try {
    const listingId = parsePositiveId(req.params.id, 'listing ID');
    const imageId = parsePositiveId(req.params.imageId, 'image ID');

    const listing = await listingModel.findById(listingId);
    if (!listing) {
      throw new AppError(404, 'Listing not found.');
    }
    if (listing.owner_id !== req.user.id) {
      throw new AppError(403, 'You can only delete images from your own listings.');
    }

    const image = await listingModel.findImageById(listingId, imageId);
    if (!image) {
      throw new AppError(404, 'Image not found.');
    }

    await listingModel.deleteImage(imageId);
    removeFileQuietly(image.file_name);

    res.status(200).json({ message: 'Image deleted successfully.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getPublicListings,
  getPublicListingById,
  getAmenities,
  getMyListings,
  getOwnerListingById,
  createListing,
  updateListing,
  deleteListing,
  uploadImages,
  deleteImage,
};
