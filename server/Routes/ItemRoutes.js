const express = require('express');
const router = express.Router();
const {addItem,getItem,getItemById,updateItem,deleteItem,getStockInfo} = require('../Controllers/ItemsController.js');

router.route("/api/items").post(addItem);
router.route("/api/items").get(getItem);
router.route("/api/items/:id").get(getItemById);
router.route("/api/items/:id").put(updateItem);
router.route("/api/items/:id").delete(deleteItem);
router.route("/api/items/:id").get(getStockInfo);

module.exports = router;