const PurchaseOrder = require('../models/PurchaseOrder');
const DocNumber = require('../models/DocNumber');

// @desc    Get all POs
// @route   GET /api/pos
// @access  Private
const getPurchaseOrders = async (req, res) => {
  try {
    const pos = await PurchaseOrder.find().sort({ createdAt: -1 });
    res.json(pos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new PO
// @route   POST /api/pos
// @access  Private
const createPurchaseOrder = async (req, res) => {
  try {
    const { supplierCode, lineItems, totalValue } = req.body;

    const poNumber = await DocNumber.generateNextNumber('PO');

    const po = new PurchaseOrder({
      poNumber,
      supplierCode,
      lineItems,
      totalValue
    });

    const createdPo = await po.save();
    res.status(201).json(createdPo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getPurchaseOrders, createPurchaseOrder };
