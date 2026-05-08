const mongoose = require('mongoose');

const discountItemSchema = new mongoose.Schema({
  code: { type: String, required: true },
  description: { type: String, default: '' },
  quantity: { type: Number, default: 0 },
  from: { type: Number, default: 0 },
  to: { type: Number, default: 0 },
  qty: { type: Number, default: 0 },
  qty1: { type: Number, default: 0 },
  type: { type: Number, default: 0 },
  discount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('DiscountItem', discountItemSchema);
