const express = require('express');
const router = express.Router();
const { getPurchaseOrders, createPurchaseOrder } = require('../controllers/poController');

router.route('/').get(getPurchaseOrders).post(createPurchaseOrder);

module.exports = router;
