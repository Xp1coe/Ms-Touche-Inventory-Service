const express = require('express');
const router = express.Router();
const {addInvoice, getInvoice, getInvoiceById} = require('../Controllers/InvoiceController');

router.route('/api/invoice').post(addInvoice);
router.route('/api/invoice').get(getInvoice)
router.route('/api/invoice/:id').get(getInvoiceById);

module.exports = router;