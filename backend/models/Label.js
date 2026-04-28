const mongoose = require('mongoose');

const labelSchema = new mongoose.Schema({
  itemCode: { type: String, required: true },
  packQty: { type: Number, default: 1 },
  cost: Number,
  suppCode: String,
  grnDate: Date,
  grnRecAmount: Number,
  grnDisc: Number
}, { timestamps: true });

module.exports = mongoose.model('Label', labelSchema);
