const mongoose = require('mongoose');

const cashHandleSchema = new mongoose.Schema({
  reference: { type: String, required: true, unique: true },
  date: { type: Date, default: Date.now },
  amount: { type: Number, required: true },
  paymentMethod: { type: Number, required: true }, // method
  chequeNo: String,
  realisedDate: Date,
  description: String,
  type: Number, // type
  refundAmount: { type: Number, default: 0 },
  bankCode: String,
  receiptNo: String,
  expenseType: String,
  category: String,
  invoiceType: Number,
  cashReceived: Number,
  isDeposited: { type: Boolean, default: false },
  depositedOn: Date,
  docId: String
}, { timestamps: true });

module.exports = mongoose.model('CashHandle', cashHandleSchema);
