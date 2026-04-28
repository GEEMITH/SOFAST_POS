const Invoice = require('../models/Invoice');
const DocNumber = require('../models/DocNumber');
const Item = require('../models/Item');
const Customer = require('../models/Customer');
const Worker = require('../models/Worker');

// @desc    Get all invoices
// @route   GET /api/invoices
// @access  Private
const getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find().sort({ createdAt: -1 });
    res.json(invoices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new invoice
// @route   POST /api/invoices
// @access  Private
const createInvoice = async (req, res) => {
  try {
    const {
      customerId,
      customerName,
      invType,
      lineItems,
      subTotal,
      discountTotalBill,
      setDiscount,
      netTotal,
      paidAmount,
      paymentMethod,
      isTemporary
    } = req.body;

    if (!lineItems || lineItems.length === 0) {
      return res.status(400).json({ message: 'No invoice items provided' });
    }

    // Generate Invoice Number atomically
    // Ensure the docType 'INV' has a prefix setup in the DB, or upsert handles it
    let invoiceNumber = 'TEMP';
    if (!isTemporary) {
      invoiceNumber = await DocNumber.generateNextNumber('INV');
    }

    const invoice = new Invoice({
      invoiceNumber,
      customerId,
      customerName,
      invType,
      lineItems,
      subTotal,
      discountTotalBill,
      setDiscount,
      netTotal,
      paidAmount,
      paymentMethod,
      isTemporary
    });

    const createdInvoice = await invoice.save();

    // If not temporary, deduct stock and update customer balances
    if (!isTemporary) {
      for (const item of lineItems) {
        // Find the item and reduce quantity
        await Item.findOneAndUpdate(
          { code: item.itemCode, "locations.0": { $exists: true } },
          { $inc: { "locations.0.quantity": -item.quantity } }
        );
      }

      // Update Customer Due Amount (Module 1.5)
      if (customerId && netTotal > paidAmount) {
        const outstanding = netTotal - paidAmount;
        await Customer.findByIdAndUpdate(customerId, {
          $inc: { dueAmount: outstanding, outstandingBalance: outstanding },
          $set: { lastEntry: new Date() }
        });
      }
    }

    res.status(201).json(createdInvoice);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getInvoices, createInvoice };
