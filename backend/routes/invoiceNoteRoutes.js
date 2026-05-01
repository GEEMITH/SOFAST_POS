const express = require('express');
const router = express.Router();
const { getInvoiceNotes, createInvoiceNote } = require('../controllers/invoiceNoteController');

router.route('/').get(getInvoiceNotes).post(createInvoiceNote);

module.exports = router;
