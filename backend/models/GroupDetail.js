const mongoose = require('mongoose');

const groupDetailSchema = new mongoose.Schema({
  groupCode: { type: String, required: true },
  itemCode: { type: String, required: true },
  rate: { type: Number, default: 0 }
}, { timestamps: true });

groupDetailSchema.index({ groupCode: 1, itemCode: 1 }, { unique: true });

module.exports = mongoose.model('GroupDetail', groupDetailSchema);
