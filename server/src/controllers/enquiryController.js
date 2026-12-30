const AppError = require('../utils/appError');
const listingModel = require('../models/listingModel');
const enquiryModel = require('../models/enquiryModel');

async function create(req, res, next) {
  try {
    const listingId = Number(req.body?.listingId);
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (!Number.isInteger(listingId) || listingId <= 0) {
      throw new AppError(400, 'Valid listing ID is required.');
    }
    if (message.length < 5 || message.length > 1000) {
      throw new AppError(400, 'Message must be between 5 and 1000 characters.');
    }

    const listing = await listingModel.findById(listingId);
    if (!listing || listing.approval_status !== 'approved') {
      throw new AppError(404, 'Approved listing not found.');
    }

    const enquiry = await enquiryModel.createEnquiry({
      listingId,
      tenantId: req.user.id,
      message,
    });
    res.status(201).json({ enquiry });
  } catch (err) {
    next(err);
  }
}

async function getSent(req, res, next) {
  try {
    const enquiries = await enquiryModel.findSentByTenant(req.user.id);
    res.status(200).json({ enquiries });
  } catch (err) {
    next(err);
  }
}

async function getReceived(req, res, next) {
  try {
    const enquiries = await enquiryModel.findReceivedByOwner(req.user.id);
    res.status(200).json({ enquiries });
  } catch (err) {
    next(err);
  }
}

async function reply(req, res, next) {
  try {
    const id = Number(req.params.id);
    const replyText = typeof req.body?.reply === 'string' ? req.body.reply.trim() : '';

    if (!Number.isInteger(id) || id <= 0) {
      throw new AppError(400, 'Invalid enquiry ID.');
    }
    if (replyText.length < 2 || replyText.length > 1000) {
      throw new AppError(400, 'Reply must be between 2 and 1000 characters.');
    }

    const existing = await enquiryModel.findById(id);
    if (!existing) {
      throw new AppError(404, 'Enquiry not found.');
    }
    if (existing.owner_id !== req.user.id) {
      throw new AppError(403, 'You can only reply to enquiries on your own listings.');
    }

    const enquiry = await enquiryModel.replyToEnquiry(id, replyText);
    res.status(200).json({ enquiry });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  create,
  getSent,
  getReceived,
  reply,
};
