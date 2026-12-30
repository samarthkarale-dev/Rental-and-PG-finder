const express = require('express');
const reviewController = require('../controllers/reviewController');
const { requireAuth } = require('../middleware/auth');
const requireRole = require('../middleware/role');

const router = express.Router();

router.put('/:id', requireAuth, requireRole('tenant'), reviewController.update);
router.delete('/:id', requireAuth, requireRole('tenant'), reviewController.remove);

module.exports = router;
