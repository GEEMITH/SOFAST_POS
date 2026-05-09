const mongoose = require('mongoose');

const jobTypeSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  cost: { type: Number, default: 0 },
  rate: { type: Number, default: 0 },
  type: { type: String, enum: ['mechanical', 'service'], default: 'mechanical' }
}, { timestamps: true });

module.exports = mongoose.model('JobType', jobTypeSchema);
