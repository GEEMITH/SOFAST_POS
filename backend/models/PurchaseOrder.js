const mongoose = require('mongoose');

const poLineSchema = new mongoose.Schema({
  itemCode: { type: String, required: true },
  description: String,
  quantity: { type: Number, required: true },
  costPrice: { type: Number, required: true },
  receivedQty: { type: Number, default: 0 }
});

const purchaseOrderSchema = new mongoose.Schema({
  poNumber: { type: String, required: true, unique: true },
  supplierCode: { type: String, required: true },
  date: { type: Date, default: Date.now },
  expectedDate: Date,
  remark: String,
  status: { type: String, enum: ['pending', 'partially_received', 'received', 'cancelled'], default: 'pending' },
  
  lineItems: [poLineSchema]
}, { timestamps: true });

module.exports = mongoose.model('PurchaseOrder', purchaseOrderSchema);
