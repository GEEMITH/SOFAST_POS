const StockAdjustment = require('../models/StockAdjustment');
const DocNumber = require('../models/DocNumber');
const Item = require('../models/Item');

// @desc    Get all Stock Adjustments
// @route   GET /api/adjustments
// @access  Private
const getAdjustments = async (req, res) => {
  try {
    const adjustments = await StockAdjustment.find().sort({ createdAt: -1 });
    res.json(adjustments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new Stock Adjustment
// @route   POST /api/adjustments
// @access  Private
const createAdjustment = async (req, res) => {
  try {
    const { adjType, locationCode, lineItems, totalVarianceValue } = req.body;

    if (!lineItems || lineItems.length === 0) {
      return res.status(400).json({ message: 'No items to adjust' });
    }

    const adjustmentNumber = await DocNumber.generateNextNumber('ADJ');

    const adjustment = new StockAdjustment({
      adjustmentNumber,
      adjType,
      locationCode,
      lineItems,
      totalVarianceValue,
      isPosted: true // Auto-post for now
    });

    const createdAdj = await adjustment.save();

    // Update stock to match physical quantity
    for (const line of lineItems) {
      await Item.findOneAndUpdate(
        { code: line.itemCode, "locations.0": { $exists: true } },
        { $set: { "locations.0.quantity": line.physicalQty } } // Absolute update, simulating variance correction
      );
    }

    res.status(201).json(createdAdj);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getAdjustments, createAdjustment };
