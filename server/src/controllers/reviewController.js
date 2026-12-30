const AppError = require('../utils/appError');
const listingModel = require('../models/listingModel');
const reviewModel = require('../models/reviewModel');

function validateReviewInput(body = {}) {
  const rating = Number(body.rating);
  const comment = typeof body.comment === 'string' ? body.comment.trim() : '';

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new AppError(400, 'Rating must be a whole number between 1 and 5.');
  }
  if (comment.length < 5 || comment.length > 1000) {
    throw new AppError(400, 'Comment must be between 5 and 1000 characters.');
  }

  return { rating, comment };
}

async function getByListing(req, res, next) {
  try {
    const listingId = Number(req.params.id);
    if (!Number.isInteger(listingId) || listingId <= 0) {
      throw new AppError(400, 'Invalid listing ID.');
    }

    const result = await reviewModel.findByListing(listingId);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const listingId = Number(req.params.id);
    if (!Number.isInteger(listingId) || listingId <= 0) {
      throw new AppError(400, 'Invalid listing ID.');
    }

    const listing = await listingModel.findById(listingId);
    if (!listing || listing.approval_status !== 'approved') {
      throw new AppError(404, 'Approved listing not found.');
    }

    const { rating, comment } = validateReviewInput(req.body);
    const review = await reviewModel.createReview({
      listingId,
      tenantId: req.user.id,
      rating,
      comment,
    });
    res.status(201).json({ review });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return next(new AppError(409, 'You have already reviewed this listing. Edit your existing review instead.'));
    }
    return next(err);
  }
}

async function update(req, res, next) {
  try {
    const id = Number(req.params.id);
    const existing = await reviewModel.findById(id);
    if (!existing) {
      throw new AppError(404, 'Review not found.');
    }
    if (existing.tenant_id !== req.user.id) {
      throw new AppError(403, 'You can only edit your own review.');
    }

    const { rating, comment } = validateReviewInput(req.body);
    const review = await reviewModel.updateReview(id, { rating, comment });
    res.status(200).json({ review });
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    const id = Number(req.params.id);
    const existing = await reviewModel.findById(id);
    if (!existing) {
      throw new AppError(404, 'Review not found.');
    }
    if (existing.tenant_id !== req.user.id) {
      throw new AppError(403, 'You can only delete your own review.');
    }

    await reviewModel.deleteReview(id);
    res.status(200).json({ message: 'Review deleted.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getByListing,
  create,
  update,
  remove,
};
