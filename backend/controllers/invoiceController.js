const Invoice = require('../models/Invoice');
const DocNumber = require('../models/DocNumber');
const Item = require('../models/Item');
const Customer = require('../models/Customer');
const Worker = require('../models/Worker');

const normalizeLineItem = (item) => {
  const data = { ...item };

  if (data.code && !data.itemCode) {
    data.itemCode = data.code;
  }
  if (data.itemCode && !data.code) {
    data.code = data.itemCode;
  }

  if (data.qty !== undefined && data.quantity === undefined) {
    data.quantity = data.qty;
  }
  if (data.quantity !== undefined && data.qty === undefined) {
    data.qty = data.quantity;
  }

  if (data.sellingRate !== undefined && data.unitPrice === undefined) {
    data.unitPrice = data.sellingRate;
  }
  if (data.unitPrice !== undefined && data.sellingRate === undefined) {
    data.sellingRate = data.unitPrice;
  }

  if (data.rate !== undefined && data.unitPrice === undefined) {
    data.unitPrice = data.rate;
  }
  if (data.unitPrice !== undefined && data.rate === undefined) {
    data.rate = data.unitPrice;
  }

  if (data.value !== undefined && data.total === undefined) {
    data.total = data.value;
  }
  if (data.total !== undefined && data.value === undefined) {
    data.value = data.total;
  }

  if (data.total === undefined && data.value === undefined) {
    const qty = Number(data.quantity || 0);
    const rate = Number(data.unitPrice || 0);
    data.total = qty * rate;
    data.value = data.total;
  }

  if (data.return !== undefined && data.returnQty === undefined) {
    data.returnQty = data.return;
  }
  if (data.returnQty !== undefined && data.return === undefined) {
    data.return = data.returnQty;
  }

  return data;
};

const normalizeInvoicePayload = (payload) => {
  const data = { ...payload };

  if (data.cuscode && !data.customerCode) {
    data.customerCode = data.cuscode;
  }

  if (data.cusname && !data.customerName) {
    data.customerName = data.cusname;
  }
  if (data.customerName && !data.cusname) {
    data.cusname = data.customerName;
  }

  if (data.paid !== undefined && data.paidAmount === undefined) {
    data.paidAmount = data.paid;
  }
  if (data.paidAmount !== undefined && data.paid === undefined) {
    data.paid = data.paidAmount;
  }

  if (data.cashRec !== undefined && data.cashReceived === undefined) {
    data.cashReceived = data.cashRec;
  }
  if (data.cashReceived !== undefined && data.cashRec === undefined) {
    data.cashRec = data.cashReceived;
  }

  if (data.value !== undefined && data.netTotal === undefined) {
    data.netTotal = data.value;
  }
  if (data.netTotal !== undefined && data.value === undefined) {
    data.value = data.netTotal;
  }

  if (data.invTypeCode !== undefined && data.invType === undefined) {
    data.invType = String(data.invTypeCode);
  }

  return data;
};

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
    const normalized = normalizeInvoicePayload(req.body);
    const {
      no,
      cuscode,
      customerId,
      customerName,
      invType,
      invTypeCode,
      invMode,
      date,
      meter,
      jobdone,
      jobdone1,
      lineItems,
      subTotal,
      discountTotalBill,
      setDiscount,
      netTotal,
      paidAmount,
      paidby,
      paymentMethod,
      cashReceived,
      cashRec,
      systemref,
      jobsheet,
      lock,
      user,
      remark,
      printCopy,
      masterPO,
      cusPO,
      completed,
      computer,
      regcus,
      isTemporary
    } = normalized;

    if (!lineItems || lineItems.length === 0) {
      return res.status(400).json({ message: 'No invoice items provided' });
    }

    let invoiceNumber = normalized.invoiceNumber || 'TEMP';
    let invoiceNo = no;
    if (!isTemporary) {
      const doc = await DocNumber.findOneAndUpdate(
        { docType: 'INV' },
        { $inc: { currentNumber: 1 } },
        { new: true, upsert: true, setDefaultsOnInsert: true }
      );
      const formattedNumber = doc.currentNumber.toString().padStart(doc.padding, '0');
      invoiceNumber = `${doc.prefix || 'INV'}-${formattedNumber}`;
      invoiceNo = doc.currentNumber;
    }

    const normalizedLines = lineItems.map(normalizeLineItem);

    const invoice = new Invoice({
      no: invoiceNo,
      cuscode,
      invoiceNumber,
      customerId,
      customerName,
      cusname: customerName,
      invType,
      invTypeCode,
      invMode,
      date,
      meter,
      jobdone,
      jobdone1,
      lineItems: normalizedLines,
      subTotal,
      discountTotalBill,
      setDiscount,
      netTotal,
      value: netTotal,
      paidAmount,
      paidby,
      paymentMethod,
      cashReceived,
      cashRec,
      systemref,
      jobsheet,
      lock,
      user,
      remark,
      printCopy,
      masterPO,
      cusPO,
      completed,
      computer,
      regcus,
      isTemporary
    });

    const createdInvoice = await invoice.save();

    // If not temporary, deduct stock and update customer balances
    if (!isTemporary) {
      for (const item of normalizedLines) {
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
