const GTN = require('../models/GTN');
const DocNumber = require('../models/DocNumber');
const Item = require('../models/Item');

// @desc    Get all GTNs
// @route   GET /api/gtns
// @access  Private
const getGTNs = async (req, res) => {
  try {
    const gtns = await GTN.find().sort({ createdAt: -1 });
    res.json(gtns);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create GTN (Module 6)
// @route   POST /api/gtns
// @access  Private
const createGTN = async (req, res) => {
  try {
    const { fromLocation, toLocation, paidBy, lineItems } = req.body;
    
    if (!lineItems || lineItems.length === 0) {
      return res.status(400).json({ message: 'No items to transfer' });
    }

    const gtnNumber = await DocNumber.generateNextNumber('GTN');

    let totalValue = 0;
    const processedLineItems = [];

    for (const item of lineItems) {
      const dbItem = await Item.findOne({ code: item.itemCode });
      const description = dbItem ? dbItem.description : 'Transfer Item';
      const rate = Number(item.sellingRate || item.SellingRate || (dbItem ? dbItem.sellingPrice : 0));
      const discount = Number(item.discount || 0);
      const lineValue = item.quantity * rate * (1 - discount / 100);
      
      totalValue += lineValue;

      processedLineItems.push({
        itemCode: item.itemCode,
        description,
        quantity: item.quantity,
        sellingRate: rate,
        SellingRate: rate,
        discount,
        value: lineValue
      });
    }

    const gtn = new GTN({
      no: gtnNumber,
      fromLocation: fromLocation || 'MAIN',
      customerCode: toLocation,
      paidBy: paidBy || 0,
      totalValue,
      lineItems: processedLineItems
    });

    const savedGtn = await gtn.save();

    // Actual Stock Transfer Logic
    for (const item of processedLineItems) {
      // Deduct from Source
      const sourceUpdate = await Item.findOneAndUpdate(
        { code: item.itemCode, "locations.locationCode": fromLocation },
        { $inc: { "locations.$.quantity": -item.quantity, "locations.$.value": -item.value } },
        { new: true }
      );

      if (!sourceUpdate) {
        // If the location entry doesn't exist for the source, push it as a negative quantity
        await Item.findOneAndUpdate(
          { code: item.itemCode },
          { $push: { locations: { locationCode: fromLocation, quantity: -item.quantity, value: -item.value } } }
        );
      }

      // Add to Destination
      const destItem = await Item.findOne({ code: item.itemCode, "locations.locationCode": toLocation });
      if (destItem) {
        await Item.findOneAndUpdate(
          { code: item.itemCode, "locations.locationCode": toLocation },
          { $inc: { "locations.$.quantity": item.quantity, "locations.$.value": item.value } }
        );
      } else {
        // Create location entry if missing
        await Item.findOneAndUpdate(
          { code: item.itemCode },
          { $push: { locations: { locationCode: toLocation, quantity: item.quantity, value: item.value } } }
        );
      }
    }

    res.status(201).json(savedGtn);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getGTNs, createGTN };
