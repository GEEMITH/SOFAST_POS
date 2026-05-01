const express = require('express');
const router = express.Router();
const masterController = require('../controllers/masterController');

// Import all related models
const Color = require('../models/Color');
const JobGroup = require('../models/JobGroup');
const JobType = require('../models/JobType');
const CusCategory = require('../models/CusCategory');
const AdjType = require('../models/AdjType');
const Brand = require('../models/Brand');
const Model = require('../models/Model');
const ServiceLimit = require('../models/ServiceLimit');
const Location = require('../models/Location');
const Bank = require('../models/Bank');
const Banks = require('../models/Banks');
const PaymentType = require('../models/PaymentType');
const PaymentTypeGroup = require('../models/PaymentTypeGroup');

// Model Map for generic routing
const modelMap = {
  '/api/colors': Color,
  '/api/job-groups': JobGroup,
  '/api/job-types': JobType,
  '/api/cus-categories': CusCategory,
  '/api/adj-types': AdjType,
  '/api/brands': Brand,
  '/api/models': Model,
  '/api/service-limits': ServiceLimit,
  '/api/locations': Location,
  '/api/banks': Banks,
  '/api/payment-types': PaymentType,
  '/api/payment-type-groups': PaymentTypeGroup
};

// Middleware to attach the correct model based on base URL
router.use((req, res, next) => {
  const model = modelMap[req.baseUrl];
  if (!model) {
    return res.status(404).json({ message: `No model found for ${req.baseUrl}` });
  }
  req.Model = model;
  next();
});

router.route('/')
  .get(masterController.getAll)
  .post(masterController.create);

router.route('/:id')
  .delete(masterController.remove);

module.exports = router;
