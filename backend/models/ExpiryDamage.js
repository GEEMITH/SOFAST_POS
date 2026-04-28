const mongoose = require('mongoose');

const lineItemSchema = new mongoose.Schema({
  itemCode: { type: String, required: true },
  quantity: { type: Number, required: true },
  unitCost: { type: Number, required: true }
});

const expiryDamageSchema = new mongoose.Schema({
  referenceNo: { type: String, required: true, unique: true },
  type: { type: String, enum: ['expiry', 'damage'], required: true },
  
  lineItems: [lineItemSchema],
  
  // Supplier Claim Management
  supplierCode: String,
  claimReference: String,
  claimDate: Date,
  creditNoteNumber: String,
  creditAmount: { type: Number, default: 0 },
  
  isPosted: { type: Boolean, default: false },
  date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('ExpiryDamage', expiryDamageSchema);
