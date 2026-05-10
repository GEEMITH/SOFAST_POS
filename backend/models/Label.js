const mongoose = require('mongoose');

const labelSchema = new mongoose.Schema({
  product: { type: String, required: true },
  grn: { type: String, required: true },
  noLabels: { type: Number, required: true },
  cost: { type: Number, default: 0 },
  packQty: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Label', labelSchema);
