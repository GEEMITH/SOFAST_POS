const mongoose = require('mongoose');

const itemSupplierSchema = new mongoose.Schema({
  code: { type: String, required: true },
  suppCode: { type: String, required: true }
}, { timestamps: true });

itemSupplierSchema.index({ code: 1, suppCode: 1 }, { unique: true });

module.exports = mongoose.model('ItemSupplier', itemSupplierSchema);
