const mongoose = require('mongoose');

const insuranceCompanySchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  address: String,
  telephone: String,
  telephone1: String
}, { timestamps: true });

module.exports = mongoose.model('InsuranceCompany', insuranceCompanySchema);
