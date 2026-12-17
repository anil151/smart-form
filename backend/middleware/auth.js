const jwt = require('jsonwebtoken');
const env = require('../config/env');
const ApiError = require('../utils/ApiError');

function requireAuth(req, _res, next) {
  const header = req.get('authorization');
  const token = header && header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return next(new ApiError(401, 'Authentication required'));
  try {
    req.user = jwt.verify(token, env.JWT_SECRET);
    return next();
  } catch (_error) {
    return next(new ApiError(401, 'Invalid or expired access token'));
  }
}

module.exports = { requireAuth };
