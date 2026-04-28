const mongoose = require('mongoose');

const locationSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  isMain: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Location', locationSchema);
