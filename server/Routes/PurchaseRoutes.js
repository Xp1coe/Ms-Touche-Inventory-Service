const express = require('express');
const router = express.Router();
const {createOrders, getOrders} = require('../Controllers/PurchaseController');

router.route('/api/purchaseorders').post(createOrders);
router.route('/api/purchaseorders').get(getOrders);

module.exports = router;