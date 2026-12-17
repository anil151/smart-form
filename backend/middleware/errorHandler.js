const mongoose = require('mongoose');
const { sendError } = require('../utils/response');

function notFoundHandler(req, _res, next) {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
}

function errorHandler(error, req, res, _next) {
  let statusCode = error.statusCode || 500;
  let message = error.message || 'Internal server error';
  let data = error.details || null;

  if (error instanceof mongoose.Error.ValidationError) {
    statusCode = 422;
    message = 'Database validation failed';
    data = Object.values(error.errors).map((item) => ({ path: item.path, message: item.message }));
  } else if (error.code === 11000) {
    statusCode = 409;
    message = 'A record with that value already exists';
    data = { fields: Object.keys(error.keyPattern || {}) };
  } else if (error.type === 'entity.too.large') {
    statusCode = 413;
    message = 'Request payload is too large';
  }

  if (statusCode >= 500) console.error(error);
  return sendError(res, { statusCode, message, data });
}

module.exports = { notFoundHandler, errorHandler };
