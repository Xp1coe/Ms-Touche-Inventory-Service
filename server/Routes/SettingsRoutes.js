const express = require('express');
const router = express.Router();
const {
    addSettings,
    getSettingsInCustomer,
    deleteSettings,
    getSettingsInSalesOrder,
    addDeliveryMethods,
    getDeliveryMethods,
    deleteDeliveryMethod,
    addUnits,
    getUnits,
    deleteUnit
} = require('../Controllers/SettingsController');


router.route("/api/settings").post(addSettings);
router.route("/api/delivery-methods").post(addDeliveryMethods);
router.route('/api/units').post(addUnits).get(getUnits);
router.route("/api/settings").get(getSettingsInCustomer);
router.route("/api/delivery-methods").get(getDeliveryMethods);
router.route("/api/settings/delete/:id").delete(deleteSettings);
router.route("/api/delivery-methods/delete/:id").delete(deleteDeliveryMethod);
router.route('/api/units/delete/:id').delete(deleteUnit);
router.route("/api/settings").get(getSettingsInSalesOrder);


module.exports = router;