const mongoose = require('mongoose');

const estimateLineSchema = new mongoose.Schema({
  itemCode: { type: String, required: true },
  description: String,
  quantity: { type: Number, required: true },
  unitPrice: { type: Number, required: true }, // SellingRate
  discount: { type: Number, default: 0 },
  group: Number,
  fixedCharges: { type: Number, default: 0 }, // FixCharges
  approvedAmount: { type: Number, default: 0 }, // Approved
  originalSellingPrice: { type: Number, default: 0 }, // OrgSel
  type: Number
});

const estimateSchema = new mongoose.Schema({
  estimateNumber: { type: String, required: true, unique: true },
  customerCode: String,
  customerName: String,
  date: { type: Date, default: Date.now },
  time: String,
  isRegisteredCustomer: { type: Boolean, default: false }, // regcus
  insuranceCompanyCode: String, // InsCom
  remark: String,
  type: Number,
  
  lineItems: [estimateLineSchema],
  
  status: { type: String, enum: ['draft', 'sent', 'approved', 'rejected', 'invoiced'], default: 'draft' }
}, { timestamps: true });

module.exports = mongoose.model('Estimate', estimateSchema);
