const Job = require('../models/Job');
const DocNumber = require('../models/DocNumber');

// @desc    Get all jobs
// @route   GET /api/jobs
// @access  Private
const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new job entry
// @route   POST /api/jobs
// @access  Private
const createJob = async (req, res) => {
  try {
    const { customerCode, customerName, address, telephone, vehicleNo, jobType, transactions } = req.body;
    
    const jobNo = await DocNumber.generateNextNumber('JOB');

    const job = new Job({
      jobNo,
      customerCode,
      customerName,
      address,
      telephone,
      vehicleNo,
      jobType,
      transactions: transactions || []
    });

    const savedJob = await job.save();
    res.status(201).json(savedJob);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getJobs, createJob };
