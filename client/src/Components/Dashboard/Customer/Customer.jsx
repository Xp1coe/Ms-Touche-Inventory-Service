import React, { useState, useEffect } from "react";
import Nav from "../Nav";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { IoMdSettings } from "react-icons/io";

const Customer = () => {
  const [formData, setFormData] = useState({
    customerType: "Individual",
    salutation: "Mr",
    firstName: "",
    lastName: "",
    companyName: "",
    customerDisplayName: "",
    email: "",
    phone: "",
    mobile: "",
    paymentTerms: "Due on Receipt",
    customerId: "",
    billingAttention: "",
    billingStreet1: "",
    billingStreet2: "",
    billingCity: "",
    billingState: "",
    billingZipCode: "",
    shippingAttention: "",
    shippingStreet1: "",
    shippingStreet2: "",
    shippingCity: "",
    shippingState: "",
    shippingZipCode: "",
  });
  const [existingFields, setExistingFields] = useState([]);

  useEffect(() => {
    // Fetch existing payment terms when component mounts
    fetchExistingPaymentTerms();
  }, []);

  const fetchExistingPaymentTerms = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/settings");
      if (!response.ok) {
        throw new Error("Failed to fetch existing payment terms");
      }
      const data = await response.json();
      const existingFields = data.additionalFields || [];
      // Optionally, you can log the existing payment terms
      console.log("Existing Payment Terms:", existingFields);
      // Set the existing payment terms to state
      setExistingFields(existingFields);
    } catch (error) {
      console.error("Error fetching existing payment terms:", error.message);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const generateCustomerId = async () => {
    let unique = false;
    let newCustomerId = "";
    while (!unique) {
      newCustomerId = `#CO${Math.floor(10000 + Math.random() * 90000)}`;
      const response = await fetch(
        `http://localhost:5000/api/customers/checkId/${newCustomerId}`,
      );
      const data = await response.json();
      if (!data.exists) {
        unique = true;
      }
    }
    setFormData((prevData) => ({
      ...prevData,
      customerId: newCustomerId,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/customers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const customer = await response.json();
        console.log("Customer added:", customer);
        toast.success("Customer added successfully"); // Show toast notification
        setFormData({
          // Reset form data after successful submission
          customerType: "Individual", // Reset to default 'Individual'
          salutation: "Mr",
          firstName: "",
          lastName: "",
          companyName: "",
          customerDisplayName: "",
          email: "",
          phone: "",
          mobile: "",
          paymentTerms: "Due on Receipt",
          customerId: "", // Reset customer ID field
          billingAttention: "",
          billingStreet1: "",
          billingStreet2: "",
          billingCity: "",
          billingState: "",
          billingZipCode: "",
          shippingAttention: "",
          shippingStreet1: "",
          shippingStreet2: "",
          shippingCity: "",
          shippingState: "",
          shippingZipCode: "",
        });
      } else {
        console.error("Failed to add customer");
        toast.error("Failed to add customer"); // Show error toast notification
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Error occurred while adding customer"); // Show error toast notification
    }
  };

  useEffect(() => {
    setFormData((prevData) => ({
      ...prevData,
      customerDisplayName:
        `${prevData.salutation} ${prevData.firstName} ${prevData.lastName}`.trim(),
    }));
  }, [formData.salutation, formData.firstName, formData.lastName]); // Include only necessary dependencies in the array

  const copyBillingAddress = () => {
    setFormData((prevData) => ({
      ...prevData,
      shippingAttention: prevData.billingAttention,
      shippingStreet1: prevData.billingStreet1,
      shippingStreet2: prevData.billingStreet2,
      shippingCity: prevData.billingCity,
      shippingState: prevData.billingState,
      shippingZipCode: prevData.billingZipCode,
    }));
  };

  return (
    <>
      <Nav />
      <div className="bg-slate-300 pt-8 pb-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="block mx-auto p-8 bg-white shadow-xl rounded-md md:max-w-2xl lg:max-w-3xl xl:max-w-4xl space-y-4">
            <h1 className="text-center text-3xl mb-6">Customer Information</h1>

            <div className="mb-4 relative">
              <label className="block text-lg">Customer ID*</label>
              <div className="relative">
                <input
                  type="text"
                  id="customerId"
                  name="customerId"
                  placeholder="Customer ID"
                  required
                  className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                  value={formData.customerId}
                  onChange={handleChange}
                />
                <IoMdSettings
                  className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-black cursor-pointer"
                  onClick={generateCustomerId}
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-lg">Customer Type</label>
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center">
                  <input
                    type="radio"
                    value="Business"
                    id="CustomerTypeBusiness"
                    name="customerType"
                    className="mr-2"
                    checked={formData.customerType === "Business"}
                    onChange={handleChange}
                  />
                  <label htmlFor="CustomerTypeBusiness">Business</label>
                </div>
                <div className="flex items-center">
                  <input
                    type="radio"
                    value="Individual"
                    id="CustomerTypeIndividual"
                    name="customerType"
                    className="mr-2"
                    checked={formData.customerType === "Individual"}
                    onChange={handleChange}
                    defaultChecked
                  />
                  <label htmlFor="CustomerTypeIndividual">Individual</label>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 md:space-x-4">
                <div className="flex-1">
                  <label htmlFor="salutation" className="block text-lg">
                    Salutation
                  </label>
                  <select
                    id="salutation"
                    name="salutation"
                    className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                    value={formData.salutation}
                    onChange={handleChange}
                  >
                    <option value="Mr">Mr.</option>
                    <option value="Mrs">Mrs.</option>
                    <option value="Ms">Ms.</option>
                    <option value="Miss">Miss.</option>
                    <option value="Dr">Dr.</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label htmlFor="firstName" className="block text-lg">
                    First Name*
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    placeholder="First Name"
                    className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="flex-1">
                  <label htmlFor="lastName" className="block text-lg">
                    Last Name*
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    placeholder="Last Name"
                    className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="companyName" className="block text-lg">
                  Company Name
                </label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  placeholder="Company Name"
                  className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                  value={formData.companyName}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="customerDisplayName" className="block text-lg">
                  Customer Display Name*
                </label>
                <input
                  type="text"
                  id="customerDisplayName"
                  name="customerDisplayName"
                  placeholder="Customer Display Name"
                  className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                  value={formData.customerDisplayName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-lg">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email"
                  className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-lg">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Phone"
                  className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 md:space-x-4">
                <div className="flex-1">
                  <label htmlFor="mobile" className="block text-lg">
                    Mobile*
                  </label>
                  <input
                    type="tel"
                    id="mobile"
                    name="mobile"
                    placeholder="Mobile"
                    pattern="[0-9]{10}" // 10-digit phone number pattern (including country code)
                    title="Please enter a 12-digit phone number with country code"
                    className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="paymentTerms" className="block text-lg">
                  Payment Terms
                </label>
                <select
                  id="paymentTerms"
                  name="paymentTerms"
                  className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                  value={formData.paymentTerms}
                  onChange={handleChange}
                >
                  <option value="">Select Payment Term</option>
                  {existingFields.map((field, index) => (
                    <option key={index} value={field}>
                      {field}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <h1 className="text-center text-2xl mb-4">Customer Address</h1>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="billingAttention" className="block text-lg">
                      Billing Address
                    </label>
                    <input
                      type="text"
                      id="billingAttention"
                      name="billingAttention"
                      placeholder="Attention"
                      className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                      value={formData.billingAttention}
                      onChange={handleChange}
                    />
                    <input
                      type="text"
                      id="billingStreet1"
                      name="billingStreet1"
                      placeholder="Street 1"
                      className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                      value={formData.billingStreet1}
                      onChange={handleChange}
                    />
                    <input
                      type="text"
                      id="billingStreet2"
                      name="billingStreet2"
                      placeholder="Street 2"
                      className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                      value={formData.billingStreet2}
                      onChange={handleChange}
                    />
                    <input
                      type="text"
                      id="billingCity"
                      name="billingCity"
                      placeholder="City"
                      className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                      value={formData.billingCity}
                      onChange={handleChange}
                    />
                    <input
                      type="text"
                      id="billingState"
                      name="billingState"
                      placeholder="State"
                      className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                      value={formData.billingState}
                      onChange={handleChange}
                    />
                    <input
                      type="text"
                      id="billingZipCode"
                      name="billingZipCode"
                      placeholder="Zip Code"
                      className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                      value={formData.billingZipCode}
                      onChange={handleChange}
                      pattern="^\d{6}$"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="shippingAttention"
                      className="text-lg flex items-center justify-between"
                    >
                      <span>Shipping Address</span>
                      <button
                        type="button"
                        className="text-center text-blue-500 hover:text-blue-600 transition ease-in-out duration-300"
                        onClick={copyBillingAddress}
                      >
                        Copy Billing Address
                      </button>
                    </label>
                    <input
                      type="text"
                      id="shippingAttention"
                      name="shippingAttention"
                      placeholder="Attention"
                      className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                      value={formData.shippingAttention}
                      onChange={handleChange}
                    />
                    <input
                      type="text"
                      id="shippingStreet1"
                      name="shippingStreet1"
                      placeholder="Street 1"
                      className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                      value={formData.shippingStreet1}
                      onChange={handleChange}
                    />
                    <input
                      type="text"
                      id="shippingStreet2"
                      name="shippingStreet2"
                      placeholder="Street 2"
                      className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                      value={formData.shippingStreet2}
                      onChange={handleChange}
                    />
                    <input
                      type="text"
                      id="shippingCity"
                      name="shippingCity"
                      placeholder="City"
                      className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                      value={formData.shippingCity}
                      onChange={handleChange}
                    />
                    <input
                      type="text"
                      id="shippingState"
                      name="shippingState"
                      placeholder="State"
                      className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                      value={formData.shippingState}
                      onChange={handleChange}
                    />
                    <input
                      type="text"
                      id="shippingZipCode"
                      name="shippingZipCode"
                      placeholder="Zip Code"
                      className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                      value={formData.shippingZipCode}
                      onChange={handleChange}
                      pattern="^\d{6}$"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="text-center w-full bg-blue-500 hover:bg-blue-700 p-2 text-white rounded-sm transition ease-in-out duration-300"
              >
                Add Customer
              </button>
            </div>
          </div>
        </form>
      </div>
      <ToastContainer />
    </>
  );
};

export default Customer;
