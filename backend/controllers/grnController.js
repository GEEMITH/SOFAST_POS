const GRN = require('../models/GRN');
const DocNumber = require('../models/DocNumber');
const Item = require('../models/Item');
const Supplier = require('../models/Supplier');

const normalizeGrnLine = (line) => {
  const data = { ...line };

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

  if (data.rate !== undefined && data.unitPrice === undefined) {
    data.unitPrice = data.rate;
  }
  if (data.unitPrice !== undefined && data.rate === undefined) {
    data.rate = data.unitPrice;
  }

  if (data.value !== undefined && data.totalValue === undefined) {
    data.totalValue = data.value;
  }
  if (data.totalValue !== undefined && data.value === undefined) {
    data.value = data.totalValue;
  }

  if (data.totalValue === undefined && data.value === undefined) {
    const qty = Number(data.quantity || 0);
    const rate = Number(data.unitPrice || 0);
    data.totalValue = qty * rate;
    data.value = data.totalValue;
  }

  return data;
};

const normalizeGrnPayload = (payload) => {
  const data = { ...payload };

  if (data.supplier && !data.supplierCode) {
    data.supplierCode = data.supplier;
  }
  if (data.supplierCode && !data.supplier) {
    data.supplier = data.supplierCode;
  }

  if (data.invoice && !data.supplierInvoiceNo) {
    data.supplierInvoiceNo = data.invoice;
  }
  if (data.supplierInvoiceNo && !data.invoice) {
    data.invoice = data.supplierInvoiceNo;
  }

  if (data.masterPO && !data.masterPoRef) {
    data.masterPoRef = data.masterPO;
  }
  if (data.masterPoRef && !data.masterPO) {
    data.masterPO = data.masterPoRef;
  }

  return data;
};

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

// @desc    Get GRN Head view
// @route   GET /api/grns/head
// @access  Private
const getGrnHead = async (req, res) => {
  try {
    const grns = await GRN.find().sort({ createdAt: -1 });
    const suppliers = await Supplier.find({}).select('code name').lean();
    const supplierMap = suppliers.reduce((acc, s) => {
      acc[s.code] = s.name;
      return acc;
    }, {});

    const head = grns.map((g) => ({
      grn: `GRN${g.no || ''}`,
      date: g.date,
      supplier: g.supplierCode,
      paidby: g.paidBy,
      invoice: g.supplierInvoiceNo || g.invoice,
      time: g.time,
      grnvalue: g.grnValue,
      returnvalue: g.returnValue,
      name: supplierMap[g.supplierCode] || '',
      setvalue: g.setValue,
      lineItems: g.lineItems || []
    }));

    res.json(head);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get GRN Query view (flattened lines)
// @route   GET /api/grns/query
// @access  Private
const getGrnQuery = async (req, res) => {
  try {
    const grns = await GRN.find().sort({ createdAt: -1 }).lean();
    const suppliers = await Supplier.find({}).select('code name').lean();
    const supplierMap = suppliers.reduce((acc, s) => {
      acc[s.code] = s.name;
      return acc;
    }, {});

    const items = await Item.find({}).select('code description category supcode selling').lean();
    const itemMap = items.reduce((acc, i) => {
      acc[i.code] = i;
      return acc;
    }, {});

    const rows = [];
    for (const g of grns) {
      for (const line of g.lineItems || []) {
        const item = itemMap[line.itemCode] || {};
        rows.push({
          no: g.no,
          code: line.itemCode,
          qty: line.quantity,
          rate: line.unitPrice,
          tqty: line.tqty,
          discount: line.discount,
          supplier: g.supplierCode,
          paidby: g.paidBy,
          invoice: g.supplierInvoiceNo || g.invoice,
          date: g.date,
          value: line.totalValue,
          name: supplierMap[g.supplierCode] || '',
          grntra_no: g.no,
          stockmaster_description: item.description || '',
          catagory_description: item.category || '',
          reference: `GRN${g.no || ''}`,
          grnvalue: g.grnValue,
          returnvalue: g.returnValue,
          TVAL: line.TVAL,
          supcode: item.supcode || '',
          setvalue: g.setValue,
          selling: item.selling,
          MasterPO: g.masterPO,
          UserCode: g.userCode
        });
      }
    }

    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new GRN
// @route   POST /api/grns
// @access  Private
const createGRN = async (req, res) => {
  try {
    const normalized = normalizeGrnPayload(req.body);
    const {
      no,
      supplierCode,
      supplierInvoiceNo,
      invoice,
      masterPoRef,
      masterPO,
      lineItems,
      grnValue,
      setValue,
      returnValue,
      paidBy,
      userCode,
      time,
      date
    } = normalized;

    if (!lineItems || lineItems.length === 0) {
      return res.status(400).json({ message: 'No items in GRN' });
    }

    const doc = await DocNumber.findOneAndUpdate(
      { docType: 'GRN' },
      { $inc: { currentNumber: 1 } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );
    const formattedNumber = doc.currentNumber.toString().padStart(doc.padding, '0');
    const grnNumber = `${doc.prefix || 'GRN'}-${formattedNumber}`;
    const grnNo = no || doc.currentNumber;

    const normalizedLines = lineItems.map(normalizeGrnLine);
    const computedValue = normalizedLines.reduce((sum, line) => sum + Number(line.totalValue || 0), 0);
    const grnTotal = grnValue ?? computedValue;

    const grn = new GRN({
      no: grnNo,
      grnNumber,
      supplierCode,
      supplier: supplierCode,
      supplierInvoiceNo,
      invoice: invoice || supplierInvoiceNo,
      masterPoRef,
      masterPO,
      lineItems: normalizedLines,
      grnValue: grnTotal,
      setValue: setValue || 0,
      returnValue: returnValue || 0,
      paidBy,
      userCode,
      time,
      date,
      isPosted: true // Auto-post for now
    });

    const createdGrn = await grn.save();

    // Increment Stock and update last GRN price and optional sellPrice — handle location-aware updates
    for (const line of normalizedLines) {
      const locCode = line.locationCode || 'MAIN';
      const qty = Number(line.quantity || 0);
      const rate = Number(line.unitPrice || 0);
      const value = qty * rate;

      // Update the matching location quantity if exists, otherwise push a new location entry
      const updateResult = await Item.findOneAndUpdate(
        { code: line.itemCode, "locations.locationCode": locCode },
        {
          $inc: { ["locations.$.quantity"]: qty, ["locations.$.value"]: value, quantity: qty, value: value },
          $set: {
            lastGrnPrice: rate,
            lastGrnNo: grnNo,
            lastGrnDate: date || new Date(),
            lastGrnQty: qty,
            priceUpdateDate: new Date()
          }
        },
        { new: true }
      );

      if (!updateResult) {
        // location not found — push new location
        await Item.findOneAndUpdate(
          { code: line.itemCode },
          {
            $push: { locations: { locationCode: locCode, quantity: qty, value } },
            $inc: { quantity: qty, value },
            $set: {
              lastGrnPrice: rate,
              lastGrnNo: grnNo,
              lastGrnDate: date || new Date(),
              lastGrnQty: qty,
              priceUpdateDate: new Date()
            }
          }
        );
      }

      // Optionally update selling price when provided
      if (typeof line.sellPrice === 'number' && line.sellPrice > 0) {
        await Item.findOneAndUpdate({ code: line.itemCode }, { $set: { sellingPrice: line.sellPrice } });
      }
    }

    // Update Supplier Balance (Module 6.5)
    if (supplierCode) {
      await Supplier.findOneAndUpdate(
        { code: supplierCode },
        { $inc: { dueAmount: grnTotal } }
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

    const doc = await DocNumber.findOneAndUpdate(
      { docType: 'GRN' },
      { $inc: { currentNumber: 1 } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );
    const formattedNumber = doc.currentNumber.toString().padStart(doc.padding, '0');
    const grnNumber = `${doc.prefix || 'GRN'}-${formattedNumber}`;
    const grnNo = doc.currentNumber;
    const lineItems = [];
    let totalValue = 0;

    for (const row of data) {
      // Row expected fields: itemCode, description, quantity, unitPrice
      const itemCode = row.itemCode || row.Code;
      const quantity = Number(row.quantity || row.Qty || 0);
      const unitPrice = Number(row.unitPrice || row.Price || 0);
      const description = row.description || row.Description || 'Imported Item';

      if (!itemCode) continue;

      const lineValue = quantity * unitPrice;
      lineItems.push(normalizeGrnLine({
        itemCode,
        description,
        quantity,
        unitPrice,
        value: lineValue
      }));

      totalValue += lineValue;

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
      const locCode = 'MAIN';
      const updateResult = await Item.findOneAndUpdate(
        { code: itemCode, "locations.locationCode": locCode },
        { 
          $inc: { "locations.$.quantity": quantity, "locations.$.value": lineValue, quantity, value: lineValue },
          $set: { lastGrnPrice: unitPrice, lastGrnNo: grnNo, lastGrnDate: new Date(), lastGrnQty: quantity, priceUpdateDate: new Date() }
        },
        { new: true }
      );

      if (!updateResult) {
        await Item.findOneAndUpdate(
          { code: itemCode },
          {
            $push: { locations: { locationCode: locCode, quantity, value: lineValue } },
            $inc: { quantity, value: lineValue },
            $set: { lastGrnPrice: unitPrice, lastGrnNo: grnNo, lastGrnDate: new Date(), lastGrnQty: quantity, priceUpdateDate: new Date() }
          }
        );
      }
    }

    const grn = new GRN({
      no: grnNo,
      grnNumber,
      supplierCode,
      supplier: supplierCode,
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

// @desc    Get unsettled GRNs
// @route   GET /api/grns/unsettled
// @access  Private
const getUnsettledGRNs = async (req, res) => {
  try {
    // Find GRNs where setValue is strictly less than grnValue (unpaid or partially paid)
    // We use $expr to compare two fields in the same document
    const grns = await GRN.find({ $expr: { $lt: ["$setValue", "$grnValue"] } }).sort({ createdAt: -1 });
    res.json(grns);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Settle a GRN (add payment)
// @route   POST /api/grns/:id/settle
// @access  Private
const settleGRN = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;
    
    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid settlement amount' });
    }

    const grn = await GRN.findById(id);
    if (!grn) return res.status(404).json({ message: 'GRN not found' });

    const balance = grn.grnValue - (grn.setValue || 0);
    if (amount > balance) {
      return res.status(400).json({ message: `Amount exceeds balance of ${balance}` });
    }

    grn.setValue = (grn.setValue || 0) + Number(amount);
    await grn.save();

    // Decrease the due amount for the supplier since we paid them
    if (grn.supplierCode) {
      await Supplier.findOneAndUpdate(
        { code: grn.supplierCode },
        { $inc: { dueAmount: -Number(amount) } }
      );
    }

    res.json({ message: 'Settlement successful', grn });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getGRNs, getGrnHead, getGrnQuery, createGRN, importBulkGRN, getUnsettledGRNs, settleGRN };
