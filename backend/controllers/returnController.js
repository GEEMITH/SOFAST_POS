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
      returnNo: returnNumber,
      customerName,
      originalInvoiceNo: invoiceNumber,
      lineItems,
      returnType,
      isActiveInStock: true
    });

    const savedReturn = await returnNote.save();

    // Update Stock (Add back to stock to MAIN location and increment overall quantity)
    for (const item of lineItems) {
      const locCode = 'MAIN';
      const qty = Number(item.quantity || 0);
      const rate = Number(item.unitPrice || 0);
      const val = qty * rate;

      const updateResult = await Item.findOneAndUpdate(
        { code: item.itemCode, "locations.locationCode": locCode },
        { 
          $inc: { 
            "locations.$.quantity": qty, 
            "locations.$.value": val,
            quantity: qty,
            value: val
          } 
        },
        { new: true }
      );

      if (!updateResult) {
        // Location MAIN not found, push it
        await Item.findOneAndUpdate(
          { code: item.itemCode },
          { 
            $push: { locations: { locationCode: locCode, quantity: qty, value: val } },
            $inc: { quantity: qty, value: val }
          }
        );
      }
    }

    res.status(201).json(savedReturn);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getReturns, createReturn };
