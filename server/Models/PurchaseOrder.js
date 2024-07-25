const mongoose = require('mongoose');

const purchaseOrderSchema = new mongoose.Schema({
    vendorName: String,
    purchaseOrderRef: String,
    reference: String,
    date: Date,
    expectedDeliveryDate: Date,
    paymentTerms: String,
    remarks: String,
  });
  
  const PurchaseOrder = mongoose.model("PurchaseOrder", purchaseOrderSchema);

module.exports = PurchaseOrder;