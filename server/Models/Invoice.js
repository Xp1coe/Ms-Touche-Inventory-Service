const mongoose = require('mongoose');

// Define the invoice schema
const invoiceSchema = new mongoose.Schema({
    vendorName: String,
    purchaseOrderRef: String,
    reference: String,
    date: Date,
    expectedDeliveryDate: Date,
    paymentTerms: String,
    remarks: String,
    items: Array,
    totalAmount: Number,
});

const Invoice = mongoose.model("Invoice", invoiceSchema)

module.exports = Invoice;
