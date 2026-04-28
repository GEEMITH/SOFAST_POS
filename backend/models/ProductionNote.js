const mongoose = require('mongoose');

const productionMaterialSchema = new mongoose.Schema({
  materialProductCode: { type: String, required: true },
  fiQty: { type: Number, default: 0 }, // Finished Item Qty
  rmQty: { type: Number, default: 0 }, // Raw Material Qty
  boqQty: { type: Number, default: 0 },
  cost: { type: Number, default: 0 },
  rtnQty: { type: Number, default: 0 }, // Return Qty
  type: Number,
  transType: Number
});

const productionNoteSchema = new mongoose.Schema({
  pnn: { type: String, required: true, unique: true }, // Production Note Number
  mainProductCode: { type: String, required: true },
  date: { type: Date, default: Date.now },
  userCode: String,
  isCancelled: { type: Boolean, default: false },
  
  materials: [productionMaterialSchema]
}, { timestamps: true });

module.exports = mongoose.model('ProductionNote', productionNoteSchema);
