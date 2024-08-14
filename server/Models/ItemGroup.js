const mongoose = require('mongoose');

const itemGroupSchema = mongoose.Schema({
    groupName : String,
    description: String,
    unit: String,
    items: [{
        itemName: String,
        sku: String,
        costPrice: Number,
        sellingPrice: Number,
        stock: Number,
      }]

})

const ItemGroup = mongoose.model("ItemGroup", itemGroupSchema);

module.exports = ItemGroup;