const express = require('express');
const router = express.Router();
const {addInvoice, getInvoice} = require('../Controllers/InvoiceController');

router.route('/api/invoices').post(addInvoice);
router.route('/api/invoices').get(getInvoice)

module.exports = router;