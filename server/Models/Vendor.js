const mongoose = require('mongoose');

const VendorSchema = new mongoose.Schema({
    salutation: String,
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    companyName: String,
    vendorDisplayName: String,
    email: { type: String, required: true },
    phone: String,
    mobile: String,
    paymentTerms: { type: String, required: true },
    billingAddress: String,
    shippingAddress: String,
    copyBillingAddress: Boolean,
  });

module.exports = mongoose.model('Vendor', VendorSchema);
