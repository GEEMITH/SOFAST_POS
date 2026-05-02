const mongoose = require('mongoose');

const catalogSchema = new mongoose.Schema({
  catlogDesc: { type: String, required: true, unique: true },
  image: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Catalog', catalogSchema);
