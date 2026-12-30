const express = require('express');
const listingController = require('../controllers/listingController');
const { requireAuth } = require('../middleware/auth');
const requireRole = require('../middleware/role');
const { uploadListingImages } = require('../middleware/upload');

const router = express.Router();

// Public reference list
router.get('/amenities', listingController.getAmenities);

// Owner listing management
router.get('/owner/mine', requireAuth, requireRole('owner'), listingController.getMyListings);
router.get('/owner/:id', requireAuth, requireRole('owner'), listingController.getOwnerListingById);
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
