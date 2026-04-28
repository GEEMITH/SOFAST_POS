const mongoose = require('mongoose');

const boqComponentSchema = new mongoose.Schema({
  subProductCode: { type: String, required: true },
  quantity: { type: Number, required: true },
  value: { type: Number, default: 0 }
});

const boqSchema = new mongoose.Schema({
  mainProductCode: { type: String, required: true, unique: true },
  description: String,
  components: [boqComponentSchema],
  status: { type: String, enum: ['active', 'inactive'], default: 'active' }
}, { timestamps: true });

module.exports = mongoose.model('BOQ', boqSchema);
