const express = require('express');
const router = express.Router();
const {addSalesData,getSalesOrders,getSalesOrdersById} = require('../Controllers/SalesController');


router.route("/api/sales").post(addSalesData);
router.route('/api/sales').get(getSalesOrders);
router.route('/api/sales/:id').get(getSalesOrdersById);

module.exports = router;