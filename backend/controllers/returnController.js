const ReturnNote = require('../models/ReturnNote');
const DocNumber = require('../models/DocNumber');
const Item = require('../models/Item');

// @desc    Get all return notes
// @route   GET /api/returns
// @access  Private
const getReturns = async (req, res) => {
  try {
    const returns = await ReturnNote.find().sort({ createdAt: -1 });
    res.json(returns);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create customer return (Module 7)
// @route   POST /api/returns
// @access  Private
const createReturn = async (req, res) => {
  try {
    const { customerName, invoiceNumber, lineItems, returnType } = req.body;
    
    const returnNumber = await DocNumber.generateNextNumber('RTN');

    const returnNote = new ReturnNote({
      returnNumber,
      customerName,
      originalInvoiceNo: invoiceNumber,
      lineItems,
      returnType,
      isPosted: true
    });

    const savedReturn = await returnNote.save();

    // Update Stock (Add back to stock)
    for (const item of lineItems) {
      await Item.findOneAndUpdate(
        { code: item.itemCode, "locations.0": { $exists: true } },
        { $inc: { "locations.0.quantity": item.quantity } }
      );
    }

    res.status(201).json(savedReturn);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getReturns, createReturn };
