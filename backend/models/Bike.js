const mongoose = require('mongoose');

const bikeSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  description: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Bike', bikeSchema);
