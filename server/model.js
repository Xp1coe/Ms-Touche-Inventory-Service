const mongoose = require('mongoose');

// Define the customer schema
const customerSchema = new mongoose.Schema({
  customerType: String,
  salutation: String,
  firstName: String,
  lastName: String,
  companyName: String,
  customerDisplayName: String,
  email: String,
  phone: String,
  mobile: String,
  paymentTerms: String,
  customerId: String,
});

// Create the Customer model
const Customer = mongoose.model('Customer', customerSchema);

module.exports = Customer;
