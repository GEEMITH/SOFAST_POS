const mongoose = require('mongoose');

const serialNoSchema = new mongoose.Schema({
  serialNo: { type: String, required: true, unique: true },
  itemCode: { type: String, required: true },
  
  // Linkages
  grnNo: String,
  invoiceNo: String,
  gtnNo: String,
  returnNo: String,
  
  // Tracking
  status: { type: Number, default: 0 }, // 0: In Stock, 1: Sold, 2: Returned, etc.
  primarySerialNo: String,
  
  // Warranty & Customer Info
  customerTelephone: String,
  vehicleModel: String,
  vehicleNo: String,
  saleDate: Date,
  mileage: String,
  warrantyExpiryDate: Date,
  warrantyClaimDate: Date,
  warrantyClaimMode: Number,
  
  // Flags
  isWarrantyCardUploaded: { type: Boolean, default: false },
  isWarrantyUploaded: { type: Boolean, default: false },
  isSerialUploaded: { type: Boolean, default: false },
  isSalesUploaded: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('SerialNo', serialNoSchema);
