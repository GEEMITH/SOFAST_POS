const mongoose = require('mongoose');

const warrantyNoteSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  remark: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('WarrantyNote', warrantyNoteSchema);
