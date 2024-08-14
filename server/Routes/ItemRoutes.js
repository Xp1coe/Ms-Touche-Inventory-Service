const express = require('express');
const router = express.Router();
const {addItem,getItem,getItemById,updateItem,deleteItem,getStockInfo, getItemDetailsInSalesOrder} = require('../Controllers/ItemsController.js');

router.route("/api/items").post(addItem);   //Add items in db
router.route("/api/inventory/items").get(getItem);    
router.route("/api/items/:id").get(getItemById);
router.route("/api/items/:id").put(updateItem);
router.route("/api/items/:id").delete(deleteItem);
router.route("/api/items/:id").get(getStockInfo);   //get items info at dashboard
router.route("/api/items").get(getItemDetailsInSalesOrder); //Route to item suggestion

module.exports = router;