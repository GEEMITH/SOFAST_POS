const mongoose = require('mongoose');

const systemConfigSchema = new mongoose.Schema({
  setup: [{
    key: String,
    value: String,
    description: String
  }],
  controls: [String], // Control ID list
  printers: [String],
  companyInfo: {
    name: String,
    address: String,
    telephone: String,
    email: String
  }
}, { timestamps: true });

module.exports = mongoose.model('SystemConfig', systemConfigSchema);
