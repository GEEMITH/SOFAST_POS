const express = require('express');
const router = express.Router();
const { getAllClaims, getInvoices, createClaim, updateClaim, deleteClaim } = require('../controllers/claimController');

router.get('/', getAllClaims);
router.get('/invoices/list', getInvoices);
router.post('/', createClaim);
router.put('/:id', updateClaim);
router.delete('/:id', deleteClaim);

module.exports = router;
