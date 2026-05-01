const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  brand: String,
  model: String,
  vehicleNo: String,
  engineNo: String,
  chassisNo: String,
  yearOfMake: Number,
  color: String
});

const customerSchema = new mongoose.Schema({
  // Basic Info
  code: String,
  customerCode: { type: String, unique: true },
  name: { type: String, required: true },
  address: String,
  telephone: String,
  telephoneNumbers: [String],
  telephone1: String,
  dob: Date,
  dobText: String,
  vatNumber: String,
  vatNo: String,
  loyaltyId: String,
  
  // Categorization
  category: String, // CusCategory
  route: String,
  salesRep: String,
  rep: String, // Specifically from SQL 'Rep'
  
  // Workshop / Service Tracking
  meter1: Number, // from '1Meter'
  serviceDate1: Date, // from '1Service'
  datePurchased: Date,
  lastEntry: Date,
  accNo: String,
  yearMake: Number,
  brand: String,
  model: String,
  vehicleNo: String,
  engineNo: String,
  chassisNo: String,
  color: String,
  
  // Vehicles
  vehicles: [vehicleSchema],
  
  // Credit Management
  creditLimit: { type: Number, default: 0 },
  creditPeriod: { type: Number, default: 0 }, // in days
  dueAmount: { type: Number, default: 0 },
  outstandingBalance: { type: Number, default: 0 },
  isBadDebtor: { type: Boolean, default: false },
  badDebtorNote: String,
  
  // Loyalty & Discounts
  discountRate: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  targetAmount: { type: Number, default: 0 },
  cusGtn: { type: Number, default: 0 },
  use2Price: { type: Number, default: 0 },
  completed: { type: Number, default: 0 },
  
  // Status
  completedStatus: { type: Number, default: 0 }, // from 'Completed'
  notVisible: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Customer', customerSchema);
