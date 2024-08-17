const mongoose = require("mongoose");

const salesOrderSchema = new mongoose.Schema({
  customerName: String,
  salesOrderRef: {
    type: String, // Ensure this matches the type used in your query
    required: true,
    unique: true,
  },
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