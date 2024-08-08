const mongoose = require('mongoose');

// Define the customer schema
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

const Customer = mongoose.model("Invoice", invoiceSchema)

module.exports = Customer;
