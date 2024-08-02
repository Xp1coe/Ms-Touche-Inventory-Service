const express = require('express');
const router = express.Router();
const {createCustomer,getCustomer,getCustomerById,getCustomerDetailsInSalesOrder,editCustomerDetailsByID,deletingCustomerDetailsById} = require('../Controllers/customerController');

router.route("/api/customers/").post(createCustomer);
router.route("/api/customers").get(getCustomer);
router.route("/api/customers/suggestions").get(getCustomerDetailsInSalesOrder);
router.route("/api/customers/:id").get(getCustomerById);
router.route("/api/customers/:id").put(editCustomerDetailsByID);
router.route("/api/customers/:id").delete(deletingCustomerDetailsById);

module.exports = router;
    