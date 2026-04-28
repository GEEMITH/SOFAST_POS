const mongoose = require('mongoose');

const paymentTypeSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  groupCode: String // from SQL 'Group'
}, { timestamps: true });

module.exports = mongoose.model('PaymentType', paymentTypeSchema);
