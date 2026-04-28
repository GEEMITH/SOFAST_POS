const mongoose = require('mongoose');

const customerPoLineSchema = new mongoose.Schema({
  itemCode: { type: String, required: true },
  description: String,
  quantity: { type: Number, required: true },
  sellingPrice: { type: Number, required: true }
});

const customerPoSchema = new mongoose.Schema({
  poNumber: { type: String, required: true, unique: true },
  customerCode: { type: String, required: true },
  date: { type: Date, default: Date.now },
  requiredDate: Date,
  remark: String,
  status: { type: String, enum: ['pending', 'invoiced', 'cancelled'], default: 'pending' },
  
  lineItems: [customerPoLineSchema]
}, { timestamps: true });

module.exports = mongoose.model('CustomerPO', customerPoSchema);
