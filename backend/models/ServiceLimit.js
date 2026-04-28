const mongoose = require('mongoose');

const serviceLimitSchema = new mongoose.Schema({
  limit: { type: Number, required: true },
  itemCode: { type: String, required: true },
  type: Number
}, { timestamps: true });

module.exports = mongoose.model('ServiceLimit', serviceLimitSchema);
