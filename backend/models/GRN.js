const mongoose = require('mongoose');

const grnLineSchema = new mongoose.Schema({
  no: Number,
  code: String,
  itemCode: { type: String, required: true },
  description: String,
  quantity: { type: Number, required: true },
  qty: Number,
  unitPrice: { type: Number, required: true },
  rate: Number,
  sellPrice: { type: Number },
  locationCode: { type: String, default: 'MAIN' },
  totalValue: { type: Number, required: true },
  value: Number,
  tqty: Number, // Total Qty
  TVAL: Number, // Total Value (Rate * Qty)
  iqty: Number, // Issued Qty
  bqty: Number, // Balance Qty
  discount: { type: Number, default: 0 },
  id: Number
});

const grnSchema = new mongoose.Schema({
  no: Number,
  grnNumber: { type: String, required: true, unique: true },
  supplierCode: { type: String, required: true },
  supplier: String,
  supplierInvoiceNo: String,
  invoice: String,
  
  // Linkages
  masterPoRef: String,
  masterPO: String,
  
  // Valuation
  grnValue: { type: Number, required: true },
  setValue: { type: Number, default: 0 },
  returnValue: { type: Number, default: 0 },
  
  lineItems: [grnLineSchema],
  
  // Status
  isPosted: { type: Boolean, default: false }, // Triggers stock update
  paymentStatus: { type: String, enum: ['pending', 'partial', 'paid'], default: 'pending' },
  
  userCode: String, // from SQL 'UserCode'
  time: String, // from SQL 'time'
  paidBy: Number, // from SQL 'paidby'
  
  date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('GRN', grnSchema);
