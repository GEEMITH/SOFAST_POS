const DamageClaimsClaim = require('../models/DamageClaimsClaim');
const Invoice = require('../models/Invoice');

const getAllClaims = async (req, res) => {
  try {
    const claims = await DamageClaimsClaim.find().sort({ createdAt: -1 });
    res.json(claims);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find().select('invoiceNo _id').sort({ createdAt: -1 });
    res.json(invoices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createClaim = async (req, res) => {
  try {
    const { invoiceNo, code, description, qty, referenceNo, creditNote, amount } = req.body;

    if (!invoiceNo || !code || !description || !qty || !referenceNo || !amount) {
      return res.status(400).json({ message: 'All required fields must be provided' });
    }

    const claim = new DamageClaimsClaim({
      invoiceNo,
      code,
      description,
      qty,
      referenceNo,
      creditNote,
      amount
    });

    const savedClaim = await claim.save();
    res.status(201).json(savedClaim);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateClaim = async (req, res) => {
  try {
    const { id } = req.params;
    const { invoiceNo, code, description, qty, referenceNo, creditNote, amount } = req.body;

    const updated = await DamageClaimsClaim.findByIdAndUpdate(
      id,
      { invoiceNo, code, description, qty, referenceNo, creditNote, amount },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Claim not found' });
    }

    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteClaim = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await DamageClaimsClaim.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: 'Claim not found' });
    }

    res.json({ message: 'Claim deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllClaims, getInvoices, createClaim, updateClaim, deleteClaim };
