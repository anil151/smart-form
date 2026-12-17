const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const env = require('../config/env');
const { requireAuth } = require('../middleware/auth');
const ApiError = require('../utils/ApiError');
const { sendSuccess } = require('../utils/response');

const router = express.Router();
const credentials = [body('mobile').trim().isMobilePhone('any').withMessage('A valid mobile number is required'), body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')];
function validate(req) { const errors = validationResult(req); if (!errors.isEmpty()) throw new ApiError(422, 'Validation failed', errors.array()); }
function tokenFor(user) { return jwt.sign({ sub: user.id, role: user.role, name: user.name }, env.JWT_SECRET, { expiresIn: env.ACCESS_TOKEN_EXPIRES_IN }); }
function publicUser(user) { return { id: user.id, mobile: user.mobile, name: user.name, role: user.role, language: user.language }; }

router.post('/register', [...credentials, body('name').trim().isLength({ min: 2, max: 80 }).withMessage('Name is required'), body('language').optional().isIn(['Telugu', 'English', 'Hindi'])], async (req, res, next) => {
  try { validate(req); const { mobile, password, name, language = 'English' } = req.body; const exists = await User.exists({ mobile }); if (exists) throw new ApiError(409, 'A farmer with this mobile number already exists'); const user = await User.create({ mobile, passwordHash: await bcrypt.hash(password, 12), name, language }); return sendSuccess(res, { statusCode: 201, message: 'Registration successful', data: { user: publicUser(user), accessToken: tokenFor(user) } }); } catch (error) { return next(error); }
});

router.post('/login', credentials, async (req, res, next) => {
  try { validate(req); const user = await User.findOne({ mobile: req.body.mobile }).select('+passwordHash'); if (!user || !(await bcrypt.compare(req.body.password, user.passwordHash))) throw new ApiError(401, 'Invalid mobile number or password'); return sendSuccess(res, { message: 'Login successful', data: { user: publicUser(user), accessToken: tokenFor(user) } }); } catch (error) { return next(error); }
});

router.get('/me', requireAuth, async (req, res, next) => { try { const user = await User.findById(req.user.sub); if (!user) throw new ApiError(404, 'User not found'); return sendSuccess(res, { data: publicUser(user) }); } catch (error) { return next(error); } });

module.exports = router;
