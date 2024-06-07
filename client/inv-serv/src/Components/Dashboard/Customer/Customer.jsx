import React, { useState } from 'react';
import Nav from '../Nav';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Customer = () => {
  const [formData, setFormData] = useState({
    customerType: 'Business',
    salutation: 'Mr',
    firstName: '',
    lastName: '',
    companyName: '',
    customerDisplayName: '',
    email: '',
    phone: '',
    mobile: '',
    paymentTerms: 'Due on Receipt',
    customerId: '' // Added customer ID field 
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/customers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const customer = await response.json();
        console.log('Customer added:', customer);
        toast.success('Customer added successfully'); // Show toast notification
        setFormData({  // Reset form data after successful submission
          customerType: 'Business',
          salutation: 'Mr',
          firstName: '',
          lastName: '',
          companyName: '',
          customerDisplayName: '',
          email: '',
          phone: '',
          mobile: '',
          paymentTerms: 'Due on Receipt',
          customerId: ''// Added customer ID field
        });
      } else {
        console.error('Failed to add customer');
        toast.error('Failed to add customer'); // Show error toast notification
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error occurred while adding customer'); // Show error toast notification
    }
  };

  return (
    <>
      <Nav />
      <div className="bg-slate-300 pt-8 pb-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="block mx-auto p-8 bg-white shadow-xl rounded-md md:max-w-2xl lg:max-w-3xl xl:max-w-4xl space-y-4">
            <h1 className="text-center text-3xl mb-6">Customer Information</h1>

            <div>
              <label className="block text-lg">Customer ID*</label>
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
                    checked={formData.customerType === 'Business'}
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
                    checked={formData.customerType === 'Individual'}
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
                  <label htmlFor="salutation" className="block text-lg">Salutation</label>
                  <select id="salutation" name="salutation" className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none" value={formData.salutation} onChange={handleChange}>
                    <option value="Mr">Mr.</option>
                    <option value="Mrs">Mrs.</option>
                    <option value="Ms">Ms.</option>
                    <option value="Miss">Miss.</option>
                    <option value="Dr">Dr.</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label htmlFor="firstName" className="block text-lg">First Name*</label>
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
                  <label htmlFor="lastName" className="block text-lg">Last Name*</label>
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
                <label htmlFor="companyName" className="block text-lg">Company Name</label>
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
                <label htmlFor="customerDisplayName" className="block text-lg">Customer Display Name*</label>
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
                <label htmlFor="email" className="block text-lg">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email"
                  pattern="[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$"
                  className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 md:space-x-4">
                <div className="flex-1">
                  <label htmlFor="phone" className="block text-lg">Telephone</label>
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
                <div className="flex-1">
                  <label htmlFor="mobile" className="block text-lg">Mobile*</label>
                  <input
                    type="tel"
                    id="mobile"
                    name="mobile"
                    placeholder="Mobile"
                    className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label htmlFor="paymentTerms" className="block text-lg">Payment Terms</label>
                <select id="paymentTerms" name="paymentTerms" className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none" value={formData.paymentTerms} onChange={handleChange}>
                  <option value="Due on Receipt">Due on Receipt</option>
                  <option value="Net15">Net15</option>
                  <option value="Net30">Net30</option>
                  <option value="Net45">Net45</option>
                  <option value="Net60">Net60</option>
                  <option value="Due end of the month">Due end of the month</option>
                  <option value="Due end of next month">Due end of next month</option>
                </select>
              </div>
              <button type="submit" className='text-center w-full bg-blue-500 hover:bg-blue-700 p-2 text-white rounded-sm transition ease-in-out duration-300'>Add Customer</button>
            </div>

          </div>
        </form>
      </div>
      <ToastContainer />
    </>
  );
};

export default Customer;
