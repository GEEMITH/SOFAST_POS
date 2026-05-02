const mongoose = require('mongoose');

const catalogItemSchema = new mongoose.Schema({
  code: { type: String, required: true },
  catId: { type: Number, default: 0 },
  catRef: { type: Number, default: 0 },
  reqQty1: { type: Number, default: 0 },
  reqQty2: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('CatalogItem', catalogItemSchema);
