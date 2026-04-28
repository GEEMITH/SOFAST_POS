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
    const { fromLocation, toLocation, lineItems } = req.body;
    
    const gtnNumber = await DocNumber.generateNextNumber('GTN');

    const gtn = new GTN({
      no: gtnNumber,
      customerCode: toLocation, // Mapping to cuscode in SQL
      lineItems
    });

    const savedGtn = await gtn.save();

    // Actual Stock Transfer Logic (Module 6.5)
    for (const item of lineItems) {
      // Deduct from Source
      await Item.findOneAndUpdate(
        { code: item.itemCode, "locations.locationCode": fromLocation },
        { $inc: { "locations.$.quantity": -item.quantity } }
      );

      // Add to Destination
      const destItem = await Item.findOne({ code: item.itemCode, "locations.locationCode": toLocation });
      if (destItem) {
        await Item.findOneAndUpdate(
          { code: item.itemCode, "locations.locationCode": toLocation },
          { $inc: { "locations.$.quantity": item.quantity } }
        );
      } else {
        // Create location entry if missing
        await Item.findOneAndUpdate(
          { code: item.itemCode },
          { $push: { locations: { locationCode: toLocation, quantity: item.quantity } } }
        );
      }
    }

    res.status(201).json(savedGtn);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getGTNs, createGTN };
