const mongoose = require('mongoose');

const returnLineSchema = new mongoose.Schema({
  itemCode: { type: String, required: true },
  quantity: { type: Number, required: true },
  unitPrice: { type: Number, required: true }, // Rate
  costPrice: { type: Number, default: 0 }, // Cost
  serialNo: String,
  isDamage: { type: Boolean, default: false },
  damageCode: String, // CodeDamage
  remark: String
});

const returnNoteSchema = new mongoose.Schema({
  returnNo: { type: String, required: true, unique: true },
  originalInvoiceNo: String,
  customerCode: String,
  customerName: String,
  date: { type: Date, default: Date.now },
  time: String,
  
  returnType: { type: String, default: 'Customer Return' }, // Type
  
  // Supplier Return linkage
  supplierCode: String,
  supplierReturnNo: String, // SupRtnNo
  
  lineItems: [returnLineSchema],
  
  totalValue: { type: Number, default: 0 },
  isActiveInStock: { type: Boolean, default: true }, // Active
  groupId: Number,
  invTraId: Number,
  
  userCode: String
}, { timestamps: true });

module.exports = mongoose.model('ReturnNote', returnNoteSchema);
