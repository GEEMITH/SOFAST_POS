const mongoose = require('mongoose');

const gtnLineSchema = new mongoose.Schema({
  itemCode: { type: String, required: true },
  description: String,
  quantity: { type: Number, required: true },
  sellingRate: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  value: { type: Number, default: 0 },
  grnRate: { type: Number, default: 0 },
  returnQty: { type: Number, default: 0 },
  serialTransactions: [{
    serialNo: String,
    qty: Number,
    qtyRtn: Number
  }],
  SellingRate: { type: Number, default: 0 },
  discount1: { type: Number, default: 0 },
  type: Number,
  grnRate: { type: Number, default: 0 },
  couponNo: { type: Number, default: 0 },
  trdate: Date,
  lock: { type: Number, default: 0 }
});

const gtnSchema = new mongoose.Schema({
  no: { type: String, required: true, unique: true },
  fromLocation: String,
  customerCode: String, // Destination customer/location code
  customerName: String,
  date: { type: Date, default: Date.now },
  totalValue: { type: Number, default: 0 }, // value
  paidAmount: { type: Number, default: 0 }, // paid
  isRegisteredCustomer: { type: Number, default: 0 }, // regcus
  systemRef: String,
  paidBy: { type: Number, default: 0 }, // paidby
  userCode: String,
  isLocked: { type: Number, default: 0 }, // lock
  
  lineItems: [gtnLineSchema]
}, { timestamps: true });

module.exports = mongoose.model('GTN', gtnSchema);
