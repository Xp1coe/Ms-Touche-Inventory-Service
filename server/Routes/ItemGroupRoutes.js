const express = require('express');
const router = express.Router();
const {addItemGroup} = require('../Controllers/ItemGroupController');

router.route('/api/itemgroup').post(addItemGroup);

module.exports = router;
