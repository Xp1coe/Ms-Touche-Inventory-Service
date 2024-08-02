const express = require('express');
const router = express.Router();
const {addSalesData,getSalesOrders,getSalesOrdersById} = require('../Controllers/SalesController');
const {getCustomerDetailsInSalesOrder} = require('../Controllers/customerController');


router.route("/api/sales").post(addSalesData);
router.route('/api/sales').get(getSalesOrders);
router.route('/api/sales/:id').get(getSalesOrdersById);
router.route("/api/customers").get(getCustomerDetailsInSalesOrder);


module.exports = router;