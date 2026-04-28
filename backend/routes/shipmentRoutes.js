const express = require('express');
const router = express.Router();
const ShipmentOrder = require('../models/ShipmentOrder');

// @desc    Get all shipments
router.get('/', async (req, res) => {
  try {
    const shipments = await ShipmentOrder.find().sort({ createdAt: -1 });
    res.json(shipments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Create shipment
router.post('/', async (req, res) => {
  try {
    const shipment = new ShipmentOrder(req.body);
    const created = await shipment.save();
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
