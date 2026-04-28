const express = require('express');
const router = express.Router();
const { getDebtorsReport, getCreditorsReport, getStockSummary, getSalesHistory } = require('../controllers/reportController');

router.get('/debtors', getDebtorsReport);
router.get('/creditors', getCreditorsReport);
router.get('/stock', getStockSummary);
router.get('/sales', getSalesHistory);

module.exports = router;
