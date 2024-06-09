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
  mobile: Number,
  paymentTerms: String,
  customerId: String,
  billingAttention: String,
  billingStreet1: String,
  billingStreet2: String,
  billingCity: String,
  billingState: String,
  billingZipCode: Number,
  shippingAttention: String,
  shippingStreet1: String,
  shippingStreet2: String,
  shippingCity: String,
  shippingState: String,
  shippingZipCode: Number,
});

const Customer = mongoose.model("Customer", customerSchema)

module.exports = Customer;
