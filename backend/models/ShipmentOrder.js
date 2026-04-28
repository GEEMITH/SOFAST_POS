const mongoose = require('mongoose');

const shipmentOrderItemSchema = new mongoose.Schema({
  itemCode: { type: String, required: true },
  description: String,
  quantity: { type: Number, required: true },
  sellingRate: Number,
  status: String
});

const shipmentOrderSchema = new mongoose.Schema({
  orderRef: { type: String, required: true, unique: true },
  createdDate: { type: Date, default: Date.now },
  orderType: String,
  items: [shipmentOrderItemSchema]
}, { timestamps: true });

module.exports = mongoose.model('ShipmentOrder', shipmentOrderSchema);
