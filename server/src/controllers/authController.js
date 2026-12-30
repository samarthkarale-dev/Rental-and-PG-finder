const bcrypt = require('bcrypt');
const AppError = require('../utils/appError');
const { signToken } = require('../utils/jwt');
const userModel = require('../models/userModel');
const { validateRegister, validateLogin } = require('../validators/authValidator');

function formatUser(user) {
  return {
    id: user.id,
    fullName: user.full_name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    createdAt: user.created_at,
  };
}

async function register(req, res, next) {
  try {
    const { errors, data } = validateRegister(req.body);
    if (errors.length > 0) {
      throw new AppError(400, 'Validation failed.', errors);
    }

    const existing = await userModel.findByEmail(data.email);
    if (existing) {
      throw new AppError(409, 'An account with this email already exists.');
    }

    const passwordHash = await bcrypt.hash(data.password, 10);
    const user = await userModel.createUser({
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      passwordHash,
      role: data.role,
    });

    const token = signToken({ id: user.id, role: user.role });

    res.status(201).json({
      token,
      user: formatUser(user),
    });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { errors, data } = validateLogin(req.body);
    if (errors.length > 0) {
      throw new AppError(400, 'Validation failed.', errors);
    }

    const user = await userModel.findByEmail(data.email);
    if (!user) {
      throw new AppError(401, 'Invalid email or password.');
    }

    if (!user.is_active) {
      throw new AppError(403, 'Your account has been disabled. Please contact admin.');
    }

    const isMatch = await bcrypt.compare(data.password, user.password_hash);
    if (!isMatch) {
      throw new AppError(401, 'Invalid email or password.');
    }

    const token = signToken({ id: user.id, role: user.role });

    res.status(200).json({
      token,
      user: formatUser(user),
    });
  } catch (err) {
    next(err);
  }
}

function getMe(req, res) {
  res.status(200).json({ user: formatUser(req.user) });
}

module.exports = {
  register,
  login,
  getMe,
};
