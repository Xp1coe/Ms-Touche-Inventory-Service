const express = require('express');
const router = express.Router();
const {createOrders, getOrders, getOrdersById} = require('../Controllers/PurchaseController');

router.route('/api/purchaseorders').post(createOrders);
router.route('/api/purchaseorders').get(getOrders);
router.route('/api/purchaseorders/:id').get(getOrdersById);

module.exports = router;