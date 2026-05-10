const SupplierReturn = require('../models/SupplierReturn');
const DocNumber = require('../models/DocNumber');
const Item = require('../models/Item');
const Supplier = require('../models/Supplier');

// @desc    Get all supplier returns
// @route   GET /api/supplier-returns
// @access  Private
const getSupplierReturns = async (req, res) => {
  try {
    const returns = await SupplierReturn.find().sort({ createdAt: -1 });
    res.json(returns);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new supplier return
// @route   POST /api/supplier-returns
// @access  Private
const createSupplierReturn = async (req, res) => {
  try {
    const { supplierCode, supplierName, lineItems, returnTotal } = req.body;

    if (!lineItems || lineItems.length === 0) {
      return res.status(400).json({ message: 'No items to return' });
    }

    // Generate Document Number
    const doc = await DocNumber.findOneAndUpdate(
      { docType: 'SUP_RTN' },
      { $inc: { currentNumber: 1 } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );
    const formattedNumber = doc.currentNumber.toString().padStart(doc.padding || 4, '0');
    const returnNumber = `${doc.prefix || 'SR'}-${formattedNumber}`;

    const computedTotal = lineItems.reduce((sum, line) => sum + (line.quantity * line.unitPrice), 0);
    const finalTotal = returnTotal || computedTotal;

    const supplierReturn = new SupplierReturn({
      returnNumber,
      supplierCode,
      supplierName,
      lineItems,
      returnTotal: finalTotal,
      isPosted: true
    });

    const savedReturn = await supplierReturn.save();

    // 1. Deduct Stock (Return to supplier means we have less stock)
    for (const item of lineItems) {
      const qtyToDeduct = Number(item.quantity);
      // We assume returning from MAIN location or just the first location
      await Item.findOneAndUpdate(
        { code: item.itemCode, "locations.0": { $exists: true } },
        { 
          $inc: { 
            "locations.0.quantity": -qtyToDeduct,
            quantity: -qtyToDeduct
          } 
        }
      );
    }

    // 2. Adjust Supplier Balance
    // Since we owe the supplier for GRNs, returning goods decreases what we owe them
    if (supplierCode) {
      await Supplier.findOneAndUpdate(
        { code: supplierCode },
        { $inc: { dueAmount: -finalTotal } }
      );
    }

    res.status(201).json(savedReturn);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getSupplierReturns, createSupplierReturn };
