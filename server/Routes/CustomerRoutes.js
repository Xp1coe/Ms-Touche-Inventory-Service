const express = require('express');
const router = express.Router();
const {createCustomer,getCustomer,getCustomerById,getCustomerDetailsInSalesOrder,editCustomerDetailsByID,deletingCustomerDetailsById} = require('../Controllers/CustomerController');

router.route("/").post()