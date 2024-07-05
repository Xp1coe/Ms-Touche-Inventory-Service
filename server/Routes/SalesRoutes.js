const express = require('express');
const router = express.Router();
const {addSalesData,getSalesOrders,getSalesOrdersById} = require('../Controllers/SalesController');


router.route("/").post(addSalesData);
router.route('/').get(getSalesOrders);
router.route('/:id').get(getSalesOrdersById);