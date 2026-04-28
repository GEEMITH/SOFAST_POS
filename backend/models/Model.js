const mongoose = require('mongoose');

const modelSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  description: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Model', modelSchema);
