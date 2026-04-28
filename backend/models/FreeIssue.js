const mongoose = require('mongoose');

const freeIssueLineSchema = new mongoose.Schema({
  itemCode: { type: String, required: true },
  description: String,
  quantity: { type: Number, required: true },
  sellingRate: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  discount1: { type: Number, default: 0 },
  value: { type: Number, default: 0 },
  grnRate: { type: Number, default: 0 },
  claimRef: String,
  claimQty: { type: Number, default: 0 },
  trdate: Date
});

const freeIssueSchema = new mongoose.Schema({
  no: { type: String, required: true, unique: true },
  customerCode: String,
  customerName: String,
  date: { type: Date, default: Date.now },
  time: String,
  totalValue: { type: Number, default: 0 },
  paidAmount: { type: Number, default: 0 },
  isRegisteredCustomer: { type: Number, default: 0 },
  systemRef: String,
  isLocked: { type: Number, default: 0 },
  paidBy: { type: Number, default: 0 },
  userCode: String,
  jobSheetNo: String,
  remark: String,
  type: Number,
  
  lineItems: [freeIssueLineSchema]
}, { timestamps: true });

module.exports = mongoose.model('FreeIssue', freeIssueSchema);
