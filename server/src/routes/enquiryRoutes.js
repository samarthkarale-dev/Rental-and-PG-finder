const express = require('express');
const enquiryController = require('../controllers/enquiryController');
const { requireAuth } = require('../middleware/auth');
const requireRole = require('../middleware/role');

const router = express.Router();

router.post('/', requireAuth, requireRole('tenant'), enquiryController.create);
router.get('/sent', requireAuth, requireRole('tenant'), enquiryController.getSent);
router.get('/received', requireAuth, requireRole('owner'), enquiryController.getReceived);
router.patch('/:id/reply', requireAuth, requireRole('owner'), enquiryController.reply);

module.exports = router;
