const jwt = require('jsonwebtoken');
const env = require('../config/env');
const AppError = require('./appError');

function ensureJwtSecret() {
  if (!env.jwt.secret) {
    throw new AppError(500, 'Server JWT_SECRET is not configured.');
  }
}

function signToken(payload) {
  ensureJwtSecret();
  return jwt.sign(payload, env.jwt.secret, { expiresIn: env.jwt.expiresIn });
}

function verifyToken(token) {
  ensureJwtSecret();
  return jwt.verify(token, env.jwt.secret);
}

module.exports = {
  signToken,
  verifyToken,
};
