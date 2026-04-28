const mongoose = require('mongoose');

const jobGroupSchema = new mongoose.Schema({
  jg: { type: String, required: true }, // Job Group Code
  description: { type: String, required: true },
  itemCode: { type: String, required: true },
  quantity: { type: Number, default: 1 },
  discount: { type: Number, default: 0 },
  type: Number
}, { timestamps: true });

module.exports = mongoose.model('JobGroup', jobGroupSchema);
