const mongoose = require('mongoose');

const employeeAllocationSchema = new mongoose.Schema({
  no: { type: String, required: true },
  itemCode: { type: String, required: true },
  description: String,
  sellingRate: Number,
  discount: Number,
  quantity: Number,
  value: Number,
  workerCode: String, // Worker
  workerAmount: Number, // WorkerAmt
  rate: Number,
  cusWarranty: Number,
  date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('EmployeeAllocation', employeeAllocationSchema);
