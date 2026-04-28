const express = require('express');
const router = express.Router();
const { getCustomers, createCustomer, updateCustomer } = require('../controllers/customerController');

// We would normally add JWT protection middleware here, e.g. router.route('/').get(protect, getCustomers)
router.route('/').get(getCustomers).post(createCustomer);
router.route('/:id').put(updateCustomer);

module.exports = router;
