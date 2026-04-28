const mongoose = require('mongoose');

const docNumberSchema = new mongoose.Schema({
  docType: { type: String, required: true, unique: true }, // e.g., 'INV', 'GRN', 'PO'
  prefix: { type: String, required: true },
  currentNumber: { type: Number, default: 0 },
  padding: { type: Number, default: 4 } // e.g., 4 -> '0001'
});

docNumberSchema.statics.generateNextNumber = async function (docType) {
  // Find the document and atomically increment the currentNumber
  const doc = await this.findOneAndUpdate(
    { docType },
    { $inc: { currentNumber: 1 } },
    { new: true, upsert: true, setDefaultsOnInsert: true } // upsert creates it if it doesn't exist
  );

  // If upserted, we need to ensure prefix is set based on type
  if (doc.currentNumber === 1 && !doc.prefix) {
    doc.prefix = docType; // fallback prefix
    await doc.save();
  }

  // Format with padding (e.g., INV-0001)
  const formattedNumber = doc.currentNumber.toString().padStart(doc.padding, '0');
  return `${doc.prefix}-${formattedNumber}`;
};

module.exports = mongoose.model('DocNumber', docNumberSchema);
