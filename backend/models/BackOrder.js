const mongoose = require('mongoose');

const backOrderLineSchema = new mongoose.Schema({
  itemCode: { type: String, required: true },
  description: String,
  quantity: { type: Number, required: true },
  suppliedQty: { type: Number, default: 0 }
});

const backOrderSchema = new mongoose.Schema({
  backOrderNumber: { type: String, required: true, unique: true },
  customerCode: { type: String, required: true },
  date: { type: Date, default: Date.now },
  invoiceRef: String,
  status: { type: String, enum: ['pending', 'partially_supplied', 'supplied', 'cancelled'], default: 'pending' },
  
  lineItems: [backOrderLineSchema]
}, { timestamps: true });

module.exports = mongoose.model('BackOrder', backOrderSchema);
