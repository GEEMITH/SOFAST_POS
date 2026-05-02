const mongoose = require('mongoose');

const discountPriceSchema = new mongoose.Schema({
  price: { type: Number, default: 0 },
  price1: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  roundValue: { type: Number, default: 0 },
  roundDirection: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('DiscountPrice', discountPriceSchema);
