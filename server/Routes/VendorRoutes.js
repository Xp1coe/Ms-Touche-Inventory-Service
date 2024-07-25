const express = require('express');
const router = express.Router();
const {addVendor, getVendor} = require('../Controllers/VendorController');

router.route("/api/vendors").post(addVendor);
router.route("/api/vendors").get(getVendor);

module.exports = router;