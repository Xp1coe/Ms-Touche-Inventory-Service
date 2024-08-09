const express = require('express');
const router = express.Router();
const {addInvoice} = require('../Controllers/InvoiceController');

router.route('/api/invoices').post(addInvoice);

module.exports = router;