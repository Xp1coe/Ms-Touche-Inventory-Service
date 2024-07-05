const express = require('express');
const router = express.Router();
const {addItem,getItem,getItemById,updateItem,deleteItem,getStockInfo} = require('../Controllers/ItemController');

router.route("/").post(addItem);
router.route("/").get(getItem);
router.route("/:id").get(getItemById);
router.route("/:id").put(updateItem);
router.route("/:id").delete(deleteItem);
router.route("/:id").get(getStockInfo);

module.exports = router;