const mongoose = require('mongoose');

const genericSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  description: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Generic', genericSchema);
