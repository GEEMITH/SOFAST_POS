const express = require('express');
const router = express.Router();
const { getGRNs, getGrnHead, getGrnQuery, createGRN, importBulkGRN, getUnsettledGRNs, settleGRN } = require('../controllers/grnController');

router.route('/').get(getGRNs).post(createGRN);
router.route('/head').get(getGrnHead);
router.route('/query').get(getGrnQuery);
router.route('/bulk').post(importBulkGRN);
router.route('/unsettled').get(getUnsettledGRNs);
router.route('/:id/settle').post(settleGRN);

module.exports = router;
