const AppError = require('../utils/appError');
const listingModel = require('../models/listingModel');
const reportModel = require('../models/reportModel');

async function create(req, res, next) {
  try {
    const listingId = Number(req.body?.listingId);
    const reason = typeof req.body?.reason === 'string' ? req.body.reason.trim() : '';
    const details = typeof req.body?.details === 'string' ? req.body.details.trim() : '';

    if (!Number.isInteger(listingId) || listingId <= 0) {
      throw new AppError(400, 'Valid listing ID is required.');
    }
    if (reason.length < 3 || reason.length > 100) {
      throw new AppError(400, 'Please provide a reason (3–100 characters).');
    }

    const listing = await listingModel.findById(listingId);
    if (!listing || listing.approval_status !== 'approved') {
      throw new AppError(404, 'Approved listing not found.');
    }

    const report = await reportModel.createReport({
      listingId,
      reporterId: req.user.id,
      reason,
      details,
    });
    res.status(201).json({ report, message: 'Report submitted for admin review.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  create,
};
