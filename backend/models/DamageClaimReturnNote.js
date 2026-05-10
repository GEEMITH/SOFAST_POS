const mongoose = require('mongoose');

const noteLineSchema = new mongoose.Schema({
  itemCode: { type: String, required: true },
  description: { type: String, default: '' },
  reference: { type: String, default: '' },
  qty: { type: Number, required: true },
  cost: { type: Number, default: 0 }
}, { _id: false });

const damageClaimReturnNoteSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  supplierCode: { type: String, required: true },
  damageNo: { type: String, required: true, unique: true },
  notes: { type: [noteLineSchema], default: [] }
}, { timestamps: true });

module.exports = mongoose.model('DamageClaimReturnNote', damageClaimReturnNoteSchema);
