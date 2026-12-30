const AppError = require('../utils/appError');
const { verifyToken } = require('../utils/jwt');
const userModel = require('../models/userModel');

function extractBearerToken(req) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return null;
  }
  return header.slice(7).trim();
}

async function requireAuth(req, _res, next) {
  try {
    const token = extractBearerToken(req);
    if (!token) {
      throw new AppError(401, 'Authentication required. Please log in.');
    }

    const decoded = verifyToken(token);
    const user = await userModel.findById(decoded.id);

    if (!user || !user.is_active) {
      throw new AppError(401, 'Account not found or has been disabled.');
    }

    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
}

// Attaches req.user when a valid token is sent, otherwise continues as guest.
async function optionalAuth(req, _res, next) {
  try {
    const token = extractBearerToken(req);
    if (!token) {
      req.user = null;
      return next();
    }

    const decoded = verifyToken(token);
    const user = await userModel.findById(decoded.id);
    req.user = user && user.is_active ? user : null;
    return next();
  } catch (_err) {
    req.user = null;
    return next();
  }
}

module.exports = {
  requireAuth,
  optionalAuth,
};
