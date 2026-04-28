const mongoose = require('mongoose');

const damageLineSchema = new mongoose.Schema({
  itemCode: { type: String, required: true },
  description: String,
  quantity: { type: Number, required: true },
  cost: { type: Number, default: 0 },
  reference: String,
  claimRef: String,
  claimQty: { type: Number, default: 0 },
  claimDate: Date,
  creditNote: String,
  creditAmount: { type: Number, default: 0 }
});

const damageSchema = new mongoose.Schema({
  damageNumber: { type: String, required: true, unique: true },
  supplierCode: String,
  date: { type: Date, default: Date.now },
  time: String,
  userCode: String,
  remark: String,
  type: Number,
  
  lineItems: [damageLineSchema]
}, { timestamps: true });

module.exports = mongoose.model('Damage', damageSchema);
