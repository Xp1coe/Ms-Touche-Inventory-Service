const express = require('express');
const router = express.Router();
const {addSettings,getSettingsInCustomer,deleteSettings,getSettingsInSalesOrder} = require('../Controllers/SettingsController');


router.route("/api/settings").post(addSettings);
router.route("/api/settings").get(getSettingsInCustomer);
router.route("/api/settings/delete/:id").delete(deleteSettings);
router.route("/api/settings").get(getSettingsInSalesOrder);

module.exports = router;