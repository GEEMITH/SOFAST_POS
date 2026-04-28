const mongoose = require('mongoose');

const bankSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  balance: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Bank', bankSchema);
