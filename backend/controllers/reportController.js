const Invoice = require('../models/Invoice');
const GRN = require('../models/GRN');
const Item = require('../models/Item');
const SerialNo = require('../models/SerialNo');
const BOQ = require('../models/BOQ');

// @desc    Get Debtors Report (Outstanding Invoices)
// @route   GET /api/reports/debtors
// @access  Private
const getDebtorsReport = async (req, res) => {
  try {
    // Aggregation equivalent to sp_DebtotFlag
    const debtors = await Invoice.aggregate([
      {
        $addFields: {
          outstandingAmount: { $subtract: ["$netTotal", "$paidAmount"] }
        }
      },
      {
        $match: {
          outstandingAmount: { $gt: 0 }
        }
      },
      {
        $lookup: {
          from: 'customers',
          localField: 'customerId',
          foreignField: '_id',
          as: 'customerDetails'
        }
      },
      {
        $unwind: { path: "$customerDetails", preserveNullAndEmptyArrays: true }
      },
      {
        $project: {
          invoiceNumber: 1,
          date: 1,
          customerName: { $ifNull: ["$customerDetails.name", "$customerName"] },
          telephone: { $arrayElemAt: ["$customerDetails.telephoneNumbers", 0] },
          netTotal: 1,
          paidAmount: 1,
          outstandingAmount: 1
        }
      },
      { $sort: { date: 1 } } // Oldest first
    ]);

    res.json(debtors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get Creditors Report (Outstanding GRNs)
// @route   GET /api/reports/creditors
// @access  Private
const getCreditorsReport = async (req, res) => {
  try {
    // Equivalent to creditors view
    const creditors = await GRN.aggregate([
      {
        $match: {
          paymentStatus: { $ne: 'paid' }
        }
      },
      {
        $project: {
          grnNumber: 1,
          supplierCode: 1,
          supplierInvoiceNo: 1,
          date: 1,
          grnValue: 1,
          paymentStatus: 1
        }
      },
      { $sort: { date: 1 } }
    ]);

    res.json(creditors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get Stock Summary (Module 3.9)
// @route   GET /api/reports/stock
// @access  Private
const getStockSummary = async (req, res) => {
  try {
    const items = await Item.find({}, 'code description locations sellingPrice category');
    const summary = items.map(item => ({
      code: item.code,
      description: item.description,
      category: item.category,
      totalQty: item.locations.reduce((sum, loc) => sum + loc.quantity, 0),
      totalValue: item.locations.reduce((sum, loc) => sum + (loc.quantity * item.sellingPrice), 0)
    }));
    res.json(summary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get Sales History (Module 15.1)
// @route   GET /api/reports/sales
// @access  Private
const getSalesHistory = async (req, res) => {
  try {
    const sales = await Invoice.find().sort({ date: -1 }).limit(100);
    res.json(sales);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get Serial History (vwSerialDetails)
// @route   GET /api/reports/serial/:serialNo
// @access  Private
const getSerialHistory = async (req, res) => {
  try {
    const { serialNo } = req.params;
    const history = await SerialNo.findOne({ serialNo });
    if (!history) {
      return res.status(404).json({ message: 'Serial number not found' });
    }
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get Reorder Alerts (vwDataforPo)
// @route   GET /api/reports/reorder-alerts
// @access  Private
const getReorderAlerts = async (req, res) => {
  try {
    const items = await Item.aggregate([
      {
        $addFields: {
          totalQty: { $sum: "$locations.quantity" }
        }
      },
      {
        $match: {
          $expr: { $lte: ["$totalQty", "$reorderLevel"] },
          reorderLevel: { $gt: 0 }
        }
      },
      {
        $project: {
          code: 1,
          description: 1,
          totalQty: 1,
          reorderLevel: 1,
          reorderQuantity: 1,
          primarySupplier: 1
        }
      }
    ]);
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get BOQ Expansion (vwBOQ)
// @route   GET /api/reports/boq/:mainProductCode
// @access  Private
const getBOQExpansion = async (req, res) => {
  try {
    const { mainProductCode } = req.params;
    const boq = await BOQ.findOne({ mainProductCode });
    if (!boq) {
      return res.status(404).json({ message: 'BOQ not found' });
    }
    res.json(boq);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { 
  getDebtorsReport, 
  getCreditorsReport, 
  getStockSummary, 
  getSalesHistory,
  getSerialHistory,
  getReorderAlerts,
  getBOQExpansion
};
