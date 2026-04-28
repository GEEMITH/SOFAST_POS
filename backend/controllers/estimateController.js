const Estimate = require('../models/Estimate');
const DocNumber = require('../models/DocNumber');

// @desc    Get all estimates
// @route   GET /api/estimates
// @access  Private
const getEstimates = async (req, res) => {
  try {
    const estimates = await Estimate.find().sort({ createdAt: -1 });
    res.json(estimates);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new estimate
// @route   POST /api/estimates
// @access  Private
const createEstimate = async (req, res) => {
  try {
    const { customerId, customerName, lineItems, subTotal, netTotal } = req.body;

    const estimateNumber = await DocNumber.generateNextNumber('EST');

    const estimate = new Estimate({
      estimateNumber,
      customerId,
      customerName,
      lineItems,
      subTotal,
      netTotal
    });

    const createdEstimate = await estimate.save();
    res.status(201).json(createdEstimate);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getEstimates, createEstimate };
