const mongoose = require('mongoose');

const bankDepositSchema = new mongoose.Schema({
  bankCode: { type: String, required: true },
  date: { type: Date, default: Date.now },
  chequeNo: String,
  amount: { type: Number, required: true },
  type: Number,
  realizedOn: Date,
  chequeBankAccount: String
}, { timestamps: true });

module.exports = mongoose.model('BankDeposit', bankDepositSchema);
