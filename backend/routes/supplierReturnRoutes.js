const express = require('express');
const router = express.Router();
const { getSupplierReturns, createSupplierReturn } = require('../controllers/supplierReturnController');

router.route('/').get(getSupplierReturns).post(createSupplierReturn);

module.exports = router;
