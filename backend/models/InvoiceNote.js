const mongoose = require('mongoose');

const invoiceNoteSchema = new mongoose.Schema({
  remark: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('InvoiceNote', invoiceNoteSchema);
