const mongoose = require('mongoose');

const discountItemSchema = new mongoose.Schema({
  code: { type: String, required: true },
  qty: { type: Number, default: 0 },
  qty1: { type: Number, default: 0 },
  type: { type: Number, default: 0 },
  discount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('DiscountItem', discountItemSchema);
