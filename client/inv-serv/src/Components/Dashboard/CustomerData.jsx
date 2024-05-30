import React, { useState, useEffect } from 'react';
import { FiSearch, FiFilter } from 'react-icons/fi'; // Importing icons from react-icons
import Nav from './Nav';

const CustomerData = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCustomerData();
  }, []);

  const fetchCustomerData = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/customers');
      if (!response.ok) {
        throw new Error('Failed to fetch customer data');
      }
      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error('Invalid data format');
      }
      setCustomers(data);
      setLoading(false);
    } catch (error) {
      console.error('Error:', error.message);
      setLoading(false);
    }
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  // Filter customers based on search term
  const filteredCustomers = customers.filter((customer) =>
    customer.customerDisplayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.customerId.toLowerCase().includes(searchTerm.toLowerCase()) // Check if customer ID matches
  );

  return (
    <>
      <Nav />
      <div className="p-8 bg-slate-300 h-screen">
        <h1 className="text-3xl mb-4 text-center">Customer Data</h1>
        <div className="flex items-center justify-center mb-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              className="w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              value={searchTerm}
              onChange={handleSearch}
            />
            <FiSearch className="absolute top-3 right-3 text-gray-400" />
          </div>
          <button className="bg-gray-200 text-gray-600 px-4 py-2 rounded-md flex items-center ml-4">
            <FiFilter className="mr-2" />
            Filter
          </button>
        </div>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid grid-cols-3 gap-4">
            {filteredCustomers.map((customer) => (
              <div key={customer._id} className="bg-white rounded-lg shadow-md p-4 text-center">
                <p>Customer Display Name: {customer.customerDisplayName}</p>
                <p>Customer ID: {customer.customerId}</p>
                <p>Customer Type: {customer.customerType}</p>
                <button className="bg-blue-500 text-white px-4 py-2 rounded-md mt-2 w-full">
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default CustomerData;
