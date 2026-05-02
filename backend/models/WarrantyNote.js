const mongoose = require('mongoose');

const warrantyNoteSchema = new mongoose.Schema({
  remark: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('WarrantyNote', warrantyNoteSchema);
