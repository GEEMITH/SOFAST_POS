const ExpiryDamage = require('../models/ExpiryDamage');
const DocNumber = require('../models/DocNumber');
const Item = require('../models/Item');

// @desc    Get all damage/expiry entries
// @route   GET /api/damages
// @access  Private
const getDamages = async (req, res) => {
  try {
    const damages = await ExpiryDamage.find().sort({ createdAt: -1 });
    res.json(damages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create damage entry (Module 8)
// @route   POST /api/damages
// @access  Private
const createDamage = async (req, res) => {
  try {
    const { itemCode, quantity, reason, type } = req.body;
    
    const refNumber = await DocNumber.generateNextNumber('DMG');

    const damage = new ExpiryDamage({
      refNumber,
      itemCode,
      quantity,
      reason,
      type // 'expiry' or 'damage'
    });

    const savedDamage = await damage.save();

    // Update Stock (Deduct from stock)
    await Item.findOneAndUpdate(
      { code: itemCode, "locations.0": { $exists: true } },
      { $inc: { "locations.0.quantity": -quantity } }
    );

    res.status(201).json(savedDamage);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getDamages, createDamage };
