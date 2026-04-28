const mongoose = require('mongoose');

const expiryLineSchema = new mongoose.Schema({
  itemCode: { type: String, required: true },
  description: String,
  quantity: { type: Number, required: true },
  cost: { type: Number, default: 0 },
  rate: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  returnQty: { type: Number, default: 0 }, // rqty
  value: { type: Number, default: 0 }
});

const expirySchema = new mongoose.Schema({
  expiryNumber: { type: String, required: true, unique: true },
  supplierCode: String,
  date: { type: Date, default: Date.now },
  time: String,
  expiryValue: { type: Number, default: 0 },
  setValue: { type: Number, default: 0 },
  returnValue: { type: Number, default: 0 },
  
  lineItems: [expiryLineSchema]
}, { timestamps: true });

module.exports = mongoose.model('Expiry', expirySchema);
