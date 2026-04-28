const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  address: String,
  telephone: String,
  telephone1: String,
  email: String,
  contactPerson: String,
  dueAmount: { type: Number, default: 0 },
  status: { type: String, enum: ['A', 'I'], default: 'A' } // Active/Inactive
}, { timestamps: true });

module.exports = mongoose.model('Supplier', supplierSchema);
