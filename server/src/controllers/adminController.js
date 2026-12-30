const AppError = require('../utils/appError');
const adminModel = require('../models/adminModel');

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError(400, 'Invalid ID.');
  }
  return id;
}

async function getStats(_req, res, next) {
  try {
    const stats = await adminModel.getStats();
    res.status(200).json({ stats });
  } catch (err) {
    next(err);
  }
}

async function getListings(req, res, next) {
  try {
    const status = typeof req.query.status === 'string' ? req.query.status.trim() : '';
    const listings = await adminModel.getListings(status);
    res.status(200).json({ listings });
  } catch (err) {
    next(err);
  }
}

async function updateListingStatus(req, res, next) {
  try {
    const id = parseId(req.params.id);
    const status = typeof req.body?.status === 'string' ? req.body.status.trim().toLowerCase() : '';
    const rejectionReason =
      typeof req.body?.rejectionReason === 'string' ? req.body.rejectionReason.trim() : '';

    if (!['approved', 'rejected', 'pending'].includes(status)) {
      throw new AppError(400, 'Status must be approved, rejected, or pending.');
    }

    const updated = await adminModel.updateListingStatus(id, status, rejectionReason);
    if (!updated) {
      throw new AppError(404, 'Listing not found.');
    }
    res.status(200).json({ listing: updated });
  } catch (err) {
    next(err);
  }
}

async function getUsers(_req, res, next) {
  try {
    const users = await adminModel.getUsers();
    res.status(200).json({ users });
  } catch (err) {
    next(err);
  }
}

async function updateUserStatus(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (id === req.user.id) {
      throw new AppError(400, 'You cannot disable your own admin account.');
    }
    if (typeof req.body?.isActive !== 'boolean') {
      throw new AppError(400, 'isActive must be true or false.');
    }

    const updated = await adminModel.updateUserActive(id, req.body.isActive);
    if (!updated) {
      throw new AppError(404, 'User not found.');
    }
    res.status(200).json({ user: updated });
  } catch (err) {
    next(err);
  }
}

async function getReports(req, res, next) {
  try {
    const status = typeof req.query.status === 'string' ? req.query.status.trim() : '';
    const reports = await adminModel.getReports(status);
    res.status(200).json({ reports });
  } catch (err) {
    next(err);
  }
}

async function updateReportStatus(req, res, next) {
  try {
    const id = parseId(req.params.id);
    const status = typeof req.body?.status === 'string' ? req.body.status.trim().toLowerCase() : '';
    const adminNote = typeof req.body?.adminNote === 'string' ? req.body.adminNote.trim() : '';

    if (!['reviewed', 'dismissed'].includes(status)) {
      throw new AppError(400, 'Report status must be reviewed or dismissed.');
    }

    const updated = await adminModel.updateReportStatus(id, status, adminNote);
    if (!updated) {
      throw new AppError(404, 'Report not found.');
    }
    res.status(200).json({ report: updated });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getStats,
  getListings,
  updateListingStatus,
  getUsers,
  updateUserStatus,
  getReports,
  updateReportStatus,
};
