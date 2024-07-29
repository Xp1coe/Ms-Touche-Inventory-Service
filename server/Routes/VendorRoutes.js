const express = require('express');
const router = express.Router();
const {addVendor, getVendor, getVendorById, updateVendor, deleteVendor} = require('../Controllers/VendorController');

router.route("/api/vendors").post(addVendor);
router.route("/api/vendors").get(getVendor);
router.route("/api/vendors/:id").get(getVendorById);
router.route("/api/vendors/:id").put(updateVendor);
router.route("/api/vendors/:id").delete(deleteVendor);

module.exports = router;