const mongoose = require('mongoose');

const damageClaimsClaimSchema = new mongoose.Schema({
  invoiceNo: { type: String, required: true },
  code: { type: String, required: true },
  description: { type: String, required: true },
  qty: { type: Number, required: true },
  referenceNo: { type: String, required: true },
  creditNote: String,
  amount: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('DamageClaimsClaim', damageClaimsClaimSchema);
