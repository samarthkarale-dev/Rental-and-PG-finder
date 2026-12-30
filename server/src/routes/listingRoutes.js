const express = require('express');
const listingController = require('../controllers/listingController');
const reviewController = require('../controllers/reviewController');
const { requireAuth, optionalAuth } = require('../middleware/auth');
const requireRole = require('../middleware/role');
const { uploadListingImages } = require('../middleware/upload');

const router = express.Router();

// Public search & reference list
router.get('/', listingController.getPublicListings);
router.get('/amenities', listingController.getAmenities);

// Owner listing management (must stay before /:id so "owner" isn't treated as an ID)
router.get('/owner/mine', requireAuth, requireRole('owner'), listingController.getMyListings);
router.get('/owner/:id', requireAuth, requireRole('owner'), listingController.getOwnerListingById);

// Public listing detail (optionalAuth hides owner phone from guests)
router.get('/:id', optionalAuth, listingController.getPublicListingById);

// Listing reviews
router.get('/:id/reviews', reviewController.getByListing);
router.post('/:id/reviews', requireAuth, requireRole('tenant'), reviewController.create);
router.post('/', requireAuth, requireRole('owner'), listingController.createListing);
router.put('/:id', requireAuth, requireRole('owner'), listingController.updateListing);
router.delete('/:id', requireAuth, requireRole('owner'), listingController.deleteListing);

// Image upload and removal
router.post(
  '/:id/images',
  requireAuth,
  requireRole('owner'),
  uploadListingImages.array('images', 5),
  listingController.uploadImages
);
router.delete(
  '/:id/images/:imageId',
  requireAuth,
  requireRole('owner'),
  listingController.deleteImage
);

module.exports = router;
