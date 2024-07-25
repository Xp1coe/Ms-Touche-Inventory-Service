const express = require('express');
const router = express.Router();
const {addVendor} = require('../Controllers/VendorController');

router.route("/api/vendors").post(addVendor);

module.exports = router;