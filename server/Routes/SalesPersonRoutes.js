const express = require('express');
const router = express.Router();
const {addSalesPerson, getSalesPersons} = require('../Controllers/SalesPersonController');

router.route('/api/sales-person').post(addSalesPerson);
router.route('/api/salespersons').get(getSalesPersons);


module.exports = router;