const express = require('express');
const router = express.Router();
const {addItemGroup,  getItemGroup} = require('../Controllers/ItemGroupController');

router.route('/api/itemgroup').post(addItemGroup);
router.route('/api/itemgroup').get( getItemGroup);

module.exports = router;
