const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const multer = require('multer');
const env = require('../config/env');
const ApiError = require('../utils/ApiError');

fs.mkdirSync(env.uploadPath, { recursive: true });

const allowedMimeTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);
const extensionByMime = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' };
const storage = multer.diskStorage({
  destination: (_req, _file, callback) => callback(null, env.uploadPath),
  filename: (_req, file, callback) => callback(null, `${crypto.randomUUID()}${extensionByMime[file.mimetype] || path.extname(file.originalname).toLowerCase()}`)
});

function imageFileFilter(_req, file, callback) {
  if (!allowedMimeTypes.has(file.mimetype)) return callback(new ApiError(422, 'Only JPG, PNG, and WEBP images are allowed'));
  return callback(null, true);
}

const imageUpload = multer({ storage, fileFilter: imageFileFilter, limits: { fileSize: env.MAX_UPLOAD_BYTES, files: 1 } });

module.exports = { imageUpload, allowedMimeTypes };
