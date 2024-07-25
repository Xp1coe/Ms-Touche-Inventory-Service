const express = require('express');
const router = express.Router();
const {createOrders} = require('../Controllers/PurchaseController');

router.route('/api/purchaseorders').post(createOrders);

module.exports = router;