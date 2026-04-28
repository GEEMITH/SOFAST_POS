const mongoose = require('mongoose');

const invoiceLineSchema = new mongoose.Schema({
  itemCode: { type: String, required: true },
  description: String,
  quantity: { type: Number, required: true },
  unitPrice: { type: Number, required: true },
  
  // Discounts
  discount: { type: Number, default: 0 },
  discount1: { type: Number, default: 0 },
  discount2: { type: Number, default: 0 }, // from SQL 'discount2'
  discount2Type: String,
  
  // Worker Allocation (up to 3)
  worker1: String,
  workerAmt1: { type: Number, default: 0 },
  worker2: String,
  workerAmt2: { type: Number, default: 0 },
  worker3: String,
  workerAmt3: { type: Number, default: 0 },
  
  // Tracking
  serialNo: String,
  isCompleted: { type: Boolean, default: false },
  total: { type: Number, required: true },
  
  // Additional SQL Fields
  entryType: Number,
  groupCode: String,
  boxNo: String,
  roNo: String,
  machineNo: String,
  tankNo: String,
  incentive: { type: Number, default: 0 },
  freeIssue: { type: Number, default: 0 },
  recDate: Date
});

const invoiceSchema = new mongoose.Schema({
  invoiceNumber: { type: String, required: true, unique: true },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
  customerName: String, // Denormalized for walk-ins
  
  // Invoice Metadata
  invType: { type: String, enum: ['normal', 'POS', 'insurance', 'other'], default: 'normal' },
  invMode: String,
  date: { type: Date, default: Date.now },
  
  // Line Items
  lineItems: [invoiceLineSchema],
  
  // Totals & Discounts
  subTotal: { type: Number, required: true },
  discountTotalBill: { type: Number, default: 0 },
  setDiscount: { type: Number, default: 0 },
  netTotal: { type: Number, required: true },
  jobDone1: String, // from SQL 'jobdone1'
  
  // Payment
  paidAmount: { type: Number, default: 0 },
  paymentMethod: { type: String, default: 'cash' }, // paidby
  cashReceived: { type: Number, default: 0 },
  
  // Workshop / Service
  meterReading: String,
  jobSheetLink: String,
  
  // Tracking & Status
  isLocked: { type: Boolean, default: false },
  printCopyCount: { type: Number, default: 0 },
  customerPoRef: String,
  masterPoRef: String,
  isCompleted: { type: Boolean, default: false },
  
  computer: String, // from SQL 'Computer'
  invMode: Number, // from SQL 'InvMode'
  
  // Temporary State
  isTemporary: { type: Boolean, default: false } // For invoiceTmp / invtraTmp equivalents
}, { timestamps: true });

module.exports = mongoose.model('Invoice', invoiceSchema);
