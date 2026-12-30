const express = require('express');
const savedController = require('../controllers/savedController');
const { requireAuth } = require('../middleware/auth');
const requireRole = require('../middleware/role');

const router = express.Router();

router.use(requireAuth, requireRole('tenant'));

router.get('/', savedController.getSaved);
router.post('/:listingId', savedController.save);
router.delete('/:listingId', savedController.unsave);

module.exports = router;
