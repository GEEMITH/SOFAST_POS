const mongoose = require('mongoose');

const workerSchema = new mongoose.Schema({
  workerId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  contactNumber: String,
  role: { type: String, enum: ['technician', 'sales', 'other'], default: 'technician' },
  
  // Job Allocation Tracking
  isActive: { type: Boolean, default: true },
  isDefault: { type: Boolean, default: false },
  
  // Commission config
  commissionRate: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Worker', workerSchema);
