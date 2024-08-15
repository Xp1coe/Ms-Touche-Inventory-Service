const express = require('express');
const router = express.Router();
const { addSalesData, getSalesOrders, getSalesOrdersById, getSalesOrderIdByRef, getSalesOrderDetailsById } = require('../Controllers/SalesController');
const { getCustomerDetailsInSalesOrder } = require('../Controllers/customerController');

// Routes for sales orders
router.route("/api/sales").post(addSalesData).get(getSalesOrders);
router.route('/api/sales/:id').get(getSalesOrdersById);
// router.route('/api/sales/ref/:salesOrderRef').get(getSalesOrderByRef);
router.route('/api/sales/id/:salesOrderRef').get(getSalesOrderIdByRef);
router.route('/api/sales/details/:id').get(getSalesOrderDetailsById);

// Route for customer details
router.route("/api/customers").get(getCustomerDetailsInSalesOrder);

module.exports = router;