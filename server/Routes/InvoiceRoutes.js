const express = require('express');
const router = express.Router();
const {addInvoice, getInvoice} = require('../Controllers/InvoiceController');

router.route('/api/invoice').post(addInvoice);
router.route('/api/invoice').get(getInvoice)

module.exports = router;