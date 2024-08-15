const mongoose = require('mongoose');

// Define the invoice schema
const invoiceSchema = new mongoose.Schema({
    customerName: String,
    salesOrderNumber: String,
    invoiceOrderNumber: String,
    date: Date,
    expectedDeliveryDate: Date,
    paymentTerms: String,
    remarks: String,
    items: Array,
    totalAmount: Number,
});

const Invoice = mongoose.model("Invoice", invoiceSchema)

module.exports = Invoice;
