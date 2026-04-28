const mongoose = require('mongoose');

const cashTransactionSchema = new mongoose.Schema({
  transactionNo: { type: String, required: true, unique: true },
  
  // Linkages
  documentType: { type: String, enum: ['INVOICE', 'GRN', 'EXPENSE', 'BANK_DEPOSIT', 'REFUND'], required: true },
  documentRef: { type: String, required: true }, // e.g. Invoice Number or GRN Number
  
  // Amounts
  amountIn: { type: Number, default: 0 },
  amountOut: { type: Number, default: 0 },
  refundAmount: { type: Number, default: 0 },
  
  // Payment Details
  paymentMethod: { type: String, required: true }, // cash, cheque, card, bank_transfer
  paymentTypeGroup: String, // e.g. Expense categorisation
  
  // Cheque & Bank specifics
  chequeNo: String,
  bankName: String,
  realisationDate: Date,
  isDeposited: { type: Boolean, default: false }, // For cash/cheque deposits
  
  date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('CashTransaction', cashTransactionSchema);
