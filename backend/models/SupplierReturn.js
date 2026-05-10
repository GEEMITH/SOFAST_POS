const mongoose = require('mongoose');

const supplierReturnLineSchema = new mongoose.Schema({
  itemCode: { type: String, required: true },
  description: { type: String },
  quantity: { type: Number, required: true, min: 1 },
  unitPrice: { type: Number, default: 0 },
  totalValue: { type: Number, default: 0 }
});

const supplierReturnSchema = new mongoose.Schema({
  returnNumber: {
    type: String,
    required: true,
    unique: true
  },
  supplierCode: {
    type: String,
    required: true
  },
  supplierName: {
    type: String
  },
  date: {
    type: Date,
    default: Date.now
  },
  lineItems: [supplierReturnLineSchema],
  returnTotal: {
    type: Number,
    default: 0
  },
  isPosted: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('SupplierReturn', supplierReturnSchema);
