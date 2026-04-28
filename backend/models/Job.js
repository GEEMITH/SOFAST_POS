const mongoose = require('mongoose');

const jobTransSchema = new mongoose.Schema({
  code: { type: String, required: true },
  description: String,
  qty: { type: Number, default: 1 },
  rate: { type: Number, default: 0 },
  value: { type: Number, default: 0 },
  worker1: String,
  worker2: String,
  worker3: String,
  status: Number,
  statusDate: Date
});

const jobSchema = new mongoose.Schema({
  jobNo: { type: String, required: true, unique: true },
  date: { type: Date, default: Date.now },
  customerCode: String,
  customerName: String,
  address: String,
  telephone: String,
  vehicleNo: String, // VehNo
  jobType: String, // JobType
  status: { type: String, default: 'Open' }, // Status
  isCompleted: { type: Boolean, default: false },
  
  transactions: [jobTransSchema]
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);
