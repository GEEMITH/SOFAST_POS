const mongoose = require('mongoose');

const adjustmentLineSchema = new mongoose.Schema({
  itemCode: { type: String, required: true },
  systemQty: { type: Number, required: true },
  physicalQty: { type: Number, required: true },
  varianceQty: { type: Number, required: true },
  unitValue: { type: Number, required: true }
});

const stockAdjustmentSchema = new mongoose.Schema({
  adjustmentNumber: { type: String, required: true, unique: true },
  adjType: { type: String, enum: ['write-off', 'damage', 'transfer', 'physical-count'], required: true },
  locationCode: { type: String, required: true },
  
  lineItems: [adjustmentLineSchema],
  
  totalVarianceValue: { type: Number, default: 0 },
  
  isPosted: { type: Boolean, default: false },
  date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('StockAdjustment', stockAdjustmentSchema);
