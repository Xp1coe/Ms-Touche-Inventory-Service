const mongoose = require("mongoose");

const salesOrderSchema = new mongoose.Schema({
  customerName: String,
  salesOrderRef: String,
  salesOrderDate: Date,
  expectedShipmentDate: Date,
  paymentTerms: String,
  deliveryMethod: String,
  salesPerson: String,
  items: [{
    itemName: String,
    quantity: Number
  }]
});

const Salesorder = mongoose.model("Salesorder", salesOrderSchema);

module.exports = Salesorder;