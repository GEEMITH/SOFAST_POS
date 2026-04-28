const ProductionNote = require('../models/ProductionNote');
const DocNumber = require('../models/DocNumber');
const Item = require('../models/Item');

// @desc    Get all Production Notes
// @route   GET /api/production
// @access  Private
const getProductionNotes = async (req, res) => {
  try {
    const notes = await ProductionNote.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new Production Note (BOQ processing)
// @route   POST /api/production
// @access  Private
const createProductionNote = async (req, res) => {
  try {
    const { finishedGoodsItemCode, producedQuantity, rawMaterials } = req.body;

    if (!rawMaterials || rawMaterials.length === 0) {
      return res.status(400).json({ message: 'Raw materials are required' });
    }

    const productionNo = await DocNumber.generateNextNumber('PRD');

    // Calculate total cost from raw materials
    const totalCostCalculation = rawMaterials.reduce((sum, rm) => sum + rm.costValue, 0);

    const note = new ProductionNote({
      productionNo,
      finishedGoodsItemCode,
      producedQuantity,
      rawMaterials,
      totalCostCalculation,
      isPosted: true
    });

    const createdNote = await note.save();

    // 1. Reduce Raw Material Stock
    for (const rm of rawMaterials) {
      await Item.findOneAndUpdate(
        { code: rm.itemCode, "locations.0": { $exists: true } },
        { $inc: { "locations.0.quantity": -rm.quantityConsumed } }
      );
    }

    // 2. Increase Finished Goods Stock
    await Item.findOneAndUpdate(
      { code: finishedGoodsItemCode, "locations.0": { $exists: true } },
      { $inc: { "locations.0.quantity": producedQuantity } }
    );

    res.status(201).json(createdNote);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getProductionNotes, createProductionNote };
