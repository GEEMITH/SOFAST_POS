const Worker = require('../models/Worker');

// @desc    Get all workers
// @route   GET /api/workers
// @access  Private
const getWorkers = async (req, res) => {
  try {
    const workers = await Worker.find({ isActive: true });
    res.json(workers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a worker
// @route   POST /api/workers
// @access  Private
const createWorker = async (req, res) => {
  try {
    const worker = new Worker(req.body);
    const createdWorker = await worker.save();
    res.status(201).json(createdWorker);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getWorkers, createWorker };
