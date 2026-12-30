const path = require('path');
const crypto = require('crypto');
const multer = require('multer');
const AppError = require('../utils/appError');

const UPLOAD_DIR = path.join(__dirname, '..', '..', 'uploads');
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_FILES_PER_LISTING = 5;

const MIME_TO_EXT = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = MIME_TO_EXT[file.mimetype] || '.jpg';
    const uniqueId = crypto.randomBytes(8).toString('hex');
    cb(null, `listing-${Date.now()}-${uniqueId}${ext}`);
  },
});

function fileFilter(_req, file, cb) {
  if (!MIME_TO_EXT[file.mimetype]) {
    return cb(new AppError(400, 'Only JPG, PNG, and WebP images are allowed.'));
  }
  return cb(null, true);
}

const uploadListingImages = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE_BYTES,
    files: MAX_FILES_PER_LISTING,
  },
});

module.exports = {
  UPLOAD_DIR,
  MAX_FILES_PER_LISTING,
  uploadListingImages,
};
