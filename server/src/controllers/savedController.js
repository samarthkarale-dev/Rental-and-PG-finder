const AppError = require('../utils/appError');
const listingModel = require('../models/listingModel');
const savedModel = require('../models/savedModel');

function parseListingId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError(400, 'Invalid listing ID.');
  }
  return id;
}

async function getSaved(req, res, next) {
  try {
    const listings = await savedModel.getSavedByTenant(req.user.id);
    res.status(200).json({ listings });
  } catch (err) {
    next(err);
  }
}

async function save(req, res, next) {
  try {
    const listingId = parseListingId(req.params.listingId);
    const listing = await listingModel.findById(listingId);
    if (!listing || listing.approval_status !== 'approved') {
      throw new AppError(404, 'Approved listing not found.');
    }

    await savedModel.saveListing(req.user.id, listingId);
    res.status(201).json({ message: 'Listing saved.' });
  } catch (err) {
    next(err);
  }
}

async function unsave(req, res, next) {
  try {
    const listingId = parseListingId(req.params.listingId);
    await savedModel.removeSavedListing(req.user.id, listingId);
    res.status(200).json({ message: 'Listing removed from saved.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getSaved,
  save,
  unsave,
};
