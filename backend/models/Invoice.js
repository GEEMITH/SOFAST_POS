const mongoose = require('mongoose');

const invoiceLineSchema = new mongoose.Schema({
  no: Number,
  code: String,
  itemCode: { type: String, required: true },
  description: String,
  quantity: { type: Number, required: true },
  qty: Number,
  unitPrice: { type: Number, required: true },
  sellingRate: Number,
  rate: Number,
  
  // Discounts
  discount: { type: Number, default: 0 },
  discount1: { type: Number, default: 0 },
  discount2: { type: Number, default: 0 }, // from SQL 'discount2'
  discount2Type: Number,
  
  // Worker Allocation (up to 3)
  worker1: String,
  workerAmt1: { type: Number, default: 0 },
  worker2: String,
  workerAmt2: { type: Number, default: 0 },
  worker3: String,
  workerAmt3: { type: Number, default: 0 },
  worker: String,
  workerAmt: { type: Number, default: 0 },
  
  // Tracking
  serialNo: String,
  isCompleted: { type: Boolean, default: false },
  completed: Number,
  total: { type: Number, required: true },
  value: Number,
  
  // Additional SQL Fields
  entryType: Number,
  groupCode: String,
  boxNo: String,
  roNo: String,
  machineNo: String,
  tankNo: String,
  incentive: { type: Number, default: 0 },
  freeIssue: { type: Number, default: 0 },
  recDate: Date,
  grnRate: Number,
  returnQty: Number,
  lock: Number,
  couponNo: String,
  trDate: Date,
  cusWaranty: Number,
  id: Number
});

const invoiceSchema = new mongoose.Schema({
  no: Number,
  cuscode: String,
  invoiceNumber: { type: String, required: true, unique: true },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
  customerName: String, // Denormalized for walk-ins
  cusname: String,
  
  // Invoice Metadata
  invType: { type: String, enum: ['normal', 'POS', 'insurance', 'other'], default: 'normal' },
  invTypeCode: Number,
  invMode: Number,
  date: { type: Date, default: Date.now },
  meter: Number,
  jobdone: String,
  jobdone1: String,
  
  // Line Items
  lineItems: [invoiceLineSchema],
  
  // Totals & Discounts
  subTotal: { type: Number, required: true },
  discountTotalBill: { type: Number, default: 0 },
  setDiscount: { type: Number, default: 0 },
  netTotal: { type: Number, required: true },
  value: Number,
  
  // Payment
  paidAmount: { type: Number, default: 0 },
  paid: Number,
  paymentMethod: { type: String, default: 'cash' }, // paidby
  paidby: Number,
  cashReceived: { type: Number, default: 0 },
  cashRec: Number,
  
  // Workshop / Service
  meterReading: String,
  jobSheetLink: String,
  jobsheet: Number,
  
  // Tracking & Status
  isLocked: { type: Boolean, default: false },
  lock: Number,
  printCopyCount: { type: Number, default: 0 },
  printCopy: Number,
  customerPoRef: String,
  masterPoRef: String,
  cusPO: String,
  masterPO: String,
  isCompleted: { type: Boolean, default: false },
  completed: Number,
  
  computer: String, // from SQL 'Computer'
  systemref: String,
  regcus: Number,
  user: String,
  remark: String,
  
  // Temporary State
  isTemporary: { type: Boolean, default: false } // For invoiceTmp / invtraTmp equivalents
}, { timestamps: true });

module.exports = mongoose.model('Invoice', invoiceSchema);
