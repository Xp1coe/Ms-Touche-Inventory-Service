const express = require('express');
const router = express.Router();
const {addSettings,getSettingsInCustomer,deleteSettings} = require('../Controllers/SettingsController');


router.route("/").post(addSettings);
router.route("/").get(getSettingsInCustomer);
router.route("/delete/:id").delete(deleteSettings);

module.exports = {addSettings,getSettingsInCustomer,deleteSettings};
