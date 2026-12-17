const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  mobile: { type: String, required: true, unique: true, trim: true, index: true },
  passwordHash: { type: String, required: true, select: false },
  name: { type: String, required: true, trim: true, maxlength: 80 },
  role: { type: String, enum: ['Farmer', 'Admin'], default: 'Farmer' },
  language: { type: String, enum: ['Telugu', 'English', 'Hindi'], default: 'English' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
