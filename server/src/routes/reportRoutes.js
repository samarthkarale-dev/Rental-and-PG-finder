const express = require('express');
const reportController = require('../controllers/reportController');
const { requireAuth } = require('../middleware/auth');
const requireRole = require('../middleware/role');

const router = express.Router();

router.post('/', requireAuth, requireRole('tenant'), reportController.create);

module.exports = router;
