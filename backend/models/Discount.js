const mongoose = require('mongoose');

const discountSchema = new mongoose.Schema({
  from: { type: Number, default: 0 },
  to: { type: Number, default: 0 },
  rate: { type: Number, default: 0 },
  type: { type: Number, default: 0 },
  type1: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Discount', discountSchema);
