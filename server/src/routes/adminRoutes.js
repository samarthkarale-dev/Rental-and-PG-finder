const express = require('express');
const adminController = require('../controllers/adminController');
const { requireAuth } = require('../middleware/auth');
const requireRole = require('../middleware/role');

const router = express.Router();

router.use(requireAuth, requireRole('admin'));

router.get('/stats', adminController.getStats);
router.get('/listings', adminController.getListings);
router.patch('/listings/:id/status', adminController.updateListingStatus);
router.get('/users', adminController.getUsers);
router.patch('/users/:id/status', adminController.updateUserStatus);
router.get('/reports', adminController.getReports);
router.patch('/reports/:id/status', adminController.updateReportStatus);

module.exports = router;
