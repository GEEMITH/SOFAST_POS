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
    const { adjType, locationCode, lineItems } = req.body;

    if (!lineItems || lineItems.length === 0) {
      return res.status(400).json({ message: 'No items to adjust' });
    }

    const adjustmentNumber = await DocNumber.generateNextNumber('ADJ');
    
    let computedTotalVariance = 0;
    const processedLineItems = [];

    for (const line of lineItems) {
      const dbItem = await Item.findOne({ code: line.itemCode });
      if (!dbItem) {
        return res.status(404).json({ message: `Item with code ${line.itemCode} not found` });
      }

      // Find system quantity at specific location
      const locEntry = dbItem.locations?.find(loc => loc.locationCode === locationCode);
      const systemQty = locEntry ? Number(locEntry.quantity || 0) : 0;
      const physicalQty = Number(line.physicalQty || 0);
      const varianceQty = physicalQty - systemQty;
      
      const unitValue = Number(dbItem.averageCost || dbItem.lastGrnPrice || dbItem.sellingPrice || 0);
      const lineVarianceValue = varianceQty * unitValue;

      computedTotalVariance += lineVarianceValue;

      processedLineItems.push({
        itemCode: line.itemCode,
        systemQty,
        physicalQty,
        varianceQty,
        unitValue
      });
    }

    const adjustment = new StockAdjustment({
      adjustmentNumber,
      adjType,
      locationCode,
      lineItems: processedLineItems,
      totalVarianceValue: computedTotalVariance,
      isPosted: true
    });

    const createdAdj = await adjustment.save();

    // Update item stock in DB
    for (const line of processedLineItems) {
      const variance = line.varianceQty;
      const valChange = variance * line.unitValue;

      // Update location stock and parent overall stock
      const updateResult = await Item.findOneAndUpdate(
        { code: line.itemCode, "locations.locationCode": locationCode },
        { 
          $set: { "locations.$.quantity": line.physicalQty },
          $inc: { "locations.$.value": valChange, quantity: variance, value: valChange }
        },
        { new: true }
      );

      if (!updateResult) {
        // Location not found, push it with new physical quantity
        await Item.findOneAndUpdate(
          { code: line.itemCode },
          { 
            $push: { locations: { locationCode: locationCode, quantity: line.physicalQty, value: line.physicalQty * line.unitValue } },
            $inc: { quantity: variance, value: valChange }
          }
        );
      }
    }

    res.status(201).json(createdAdj);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getAdjustments, createAdjustment };
