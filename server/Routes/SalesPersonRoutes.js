const express = require('express');
const router = express.Router();
const {addSalesPerson} = require('../Controllers/SalesPersonController');

router.route('/api/sales-person').post(addSalesPerson);

module.exports = router;