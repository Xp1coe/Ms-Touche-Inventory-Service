const express = require('express');
const router = express.Router();
const {addVendor, getVendor, getVendorById} = require('../Controllers/VendorController');

router.route("/api/vendors").post(addVendor);
router.route("/api/vendors").get(getVendor);
router.route("/api/vendors/:id").get(getVendorById);

module.exports = router;