const mongoose = require('mongoose');

const subCategorySchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  discount: { type: Number, default: 0 },
  parentCategory: { type: String, required: true } // code of the parent category
}, { timestamps: true });

module.exports = mongoose.model('SubCategory', subCategorySchema);
