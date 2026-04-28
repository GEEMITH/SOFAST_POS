const mongoose = require('mongoose');

const locationStockSchema = new mongoose.Schema({
  locationCode: { type: String, required: true },
  quantity: { type: Number, default: 0 },
  value: { type: Number, default: 0 }
});

const itemSchema = new mongoose.Schema({
  // Basic Info
  code: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  nameSinhala: String,
  barcode: String,
  genericCode: String,
  genCode: String, // from SQL 'gencode'
  suppCode: String, // from SQL 'suppcode'
  bikeNames: [String], // from 'bikename' to 'bikename3'
  
  // Categorization
  category: String,
  subCategory: String,
  productGroup: Number, // Changed to Number to match numeric(18,0)
  productLine: String,
  catId: Number,
  catRef: Number,
  itmType: { type: String, enum: ['stock', 'service', 'other'], default: 'stock' },
  brand: String,
  generic: String,
  interchange: String, // SQL 'IntChange'
  replacementCode: String, // SQL 'Replace'
  
  // Pricing
  sellingPrice: { type: Number, required: true },
  sellingPrice1: Number,
  sellingPrice2: Number,
  oldPrice: Number,
  averageCost: { type: Number, default: 0 },
  lastGrnPrice: { type: Number, default: 0 },
  lastGrnNo: Number,
  lastGrnDate: Date,
  lastGrnQty: Number,
  lastInvNo: Number,
  lastInvDate: Date,
  lastInvQty: Number,
  priceUpdateDate: Date,
  mpCost: Number, // Master Pack Cost
  
  // Stock Tracking
  locations: [locationStockSchema],
  
  // Reorder & Constraints
  reorderLevel: { type: Number, default: 0 },
  reorderQuantity: { type: Number, default: 0 },
  maxQuantity: { type: Number, default: 0 },
  reqQty1: Number,
  reqQty2: Number,
  rleDate: Date,
  
  // Supplier & Warranty
  primarySupplier: String, // supcode
  itemSuppliers: [String],
  cusWarrantyMonths: { type: Number, default: 0 },
  supWarrantyMonths: { type: Number, default: 0 },
  
  // Configuration
  roundOffDirection: { type: String, enum: ['up', 'down', 'nearest', 'none'], default: 'none' },
  roundDirection: Number, // SQL 'RoundDirection'
  roundOffValue: Number,
  roundOffApply: Number,
  incentiveAmount: { type: Number, default: 0 },
  freeIssueQty: { type: Number, default: 0 },
  packSize: String, // String to match nvarchar(10)
  masterPack: Number, // SQL 'MasterPack'
  masterPackQty: { type: Number, default: 1 },
  status: { type: String, enum: ['A', 'Y', 'N'], default: 'A' },
  
  // Tracking & Flags
  altLoc: String,
  itmCostChange: Number,
  lstStkTake: Date,
  stk0PO: Number,
  bulkItem: Number,
  linkCompany: String,
  changeProductGroup: Number,
  canInvBelowCost: Number,
  decimalNotAllow: Number,
  color: Number,
  colorRemark: String,
  
  notes: String,
  remark: String
}, { timestamps: true });

module.exports = mongoose.model('Item', itemSchema);
