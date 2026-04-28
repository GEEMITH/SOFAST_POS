const GRN = require('../models/GRN');
const DocNumber = require('../models/DocNumber');
const Item = require('../models/Item');
const Supplier = require('../models/Supplier');

// @desc    Get all GRNs
// @route   GET /api/grns
// @access  Private
const getGRNs = async (req, res) => {
  try {
    const grns = await GRN.find().sort({ createdAt: -1 });
    res.json(grns);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new GRN
// @route   POST /api/grns
// @access  Private
const createGRN = async (req, res) => {
  try {
    const { supplierCode, supplierInvoiceNo, lineItems, grnValue, paidBy } = req.body;

    if (!lineItems || lineItems.length === 0) {
      return res.status(400).json({ message: 'No items in GRN' });
    }

    const grnNumber = await DocNumber.generateNextNumber('GRN');

    const grn = new GRN({
      grnNumber,
      supplierCode,
      supplierInvoiceNo,
      lineItems,
      grnValue,
      paidBy,
      isPosted: true // Auto-post for now
    });

    const createdGrn = await grn.save();

    // Increment Stock and update last GRN price
    for (const line of lineItems) {
      await Item.findOneAndUpdate(
        { code: line.itemCode, "locations.0": { $exists: true } },
        { 
          $inc: { "locations.0.quantity": line.quantity },
          $set: { lastGrnPrice: line.unitPrice, priceUpdateDate: new Date() }
        }
      );
    }

    // Update Supplier Balance (Module 6.5)
    if (supplierCode) {
      await Supplier.findOneAndUpdate(
        { code: supplierCode },
        { $inc: { dueAmount: grnValue } }
      );
    }

    res.status(201).json(createdGrn);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
};

// @desc    Bulk Import GRN from Excel Data
// @route   POST /api/grns/bulk
// @access  Private
const importBulkGRN = async (req, res) => {
  try {
    const { supplierCode, data } = req.body; // data is array from Excel

    if (!data || data.length === 0) {
      return res.status(400).json({ message: 'No data to import' });
    }

    const grnNumber = await DocNumber.generateNextNumber('GRN');
    const lineItems = [];
    let totalValue = 0;

    for (const row of data) {
      // Row expected fields: itemCode, description, quantity, unitPrice
      const itemCode = row.itemCode || row.Code;
      const quantity = Number(row.quantity || row.Qty || 0);
      const unitPrice = Number(row.unitPrice || row.Price || 0);
      const description = row.description || row.Description || 'Imported Item';

      if (!itemCode) continue;

      lineItems.push({
        itemCode,
        description,
        quantity,
        unitPrice,
        total: quantity * unitPrice
      });

      totalValue += (quantity * unitPrice);

      // Check if item exists, if not create a skeleton item (Module 4.8)
      let item = await Item.findOne({ code: itemCode });
      if (!item) {
        item = new Item({
          code: itemCode,
          description,
          sellingPrice: unitPrice * 1.2, // Default 20% margin
          locations: [{ locationCode: 'MAIN', quantity: 0 }]
        });
        await item.save();
      }

      // Update Stock
      await Item.findOneAndUpdate(
        { code: itemCode, "locations.0": { $exists: true } },
        { 
          $inc: { "locations.0.quantity": quantity },
          $set: { lastGrnPrice: unitPrice, priceUpdateDate: new Date() }
        }
      );
    }

    const grn = new GRN({
      grnNumber,
      supplierCode,
      lineItems,
      grnValue: totalValue,
      isPosted: true
    });

    const createdGrn = await grn.save();

    // Update Supplier Balance (Module 6.5)
    if (supplierCode) {
      await Supplier.findOneAndUpdate(
        { code: supplierCode },
        { $inc: { dueAmount: totalValue } }
      );
    }

    res.status(201).json({ message: `Successfully imported ${lineItems.length} items`, grn: createdGrn });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getGRNs, createGRN, importBulkGRN };
