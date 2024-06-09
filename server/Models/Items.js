const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    itemType: String,
    itemName: String,
    sku: String,
    quantity: Number,
    unit: String,
    sellingPrice: Number,
    stock: Number,
    category: String,
    image: String,
  });
  
  const Item = mongoose.model("Item", itemSchema);

module.exports = Item;