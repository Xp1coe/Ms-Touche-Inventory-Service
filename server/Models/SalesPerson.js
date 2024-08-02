const mongoose = require('mongoose');

// Define the customer schema
const salesPersonSchema = new mongoose.Schema({
    name: String,
    contactNumber: Number,
    employeeId: String,
    rateOfCommission: String,
    company: String,
    emailId: String,
    paymentTerms: String,
    role: String
});

const SalesPerson = mongoose.model("SalesPerson", salesPersonSchema)

module.exports = SalesPerson;
