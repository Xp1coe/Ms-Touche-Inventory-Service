import React, { useState, useEffect } from 'react';
import { FiSearch, FiFilter } from 'react-icons/fi'; // Importing icons from react-icons
import Nav from './Nav';
import { GrEdit } from "react-icons/gr";
import { MdDelete } from "react-icons/md";

const CustomerData = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterOptions, setFilterOptions] = useState({ Business: false, Individual: false });
  const [showFilterOptions, setShowFilterOptions] = useState(false); // State to control visibility of filter options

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

  const handleDelete = async (customerId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/customers/${customerId}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete customer');
      }
      // Remove the deleted customer from the state
      setCustomers(customers.filter(customer => customer.customerId !== customerId));
    } catch (error) {
      console.error('Error:', error.message);
    }
  };

  const handleEdit = (customerId) => {
    // Implement your edit functionality here
    console.log('Edit customer:', customerId);
  };

  const handleFilter = (option) => {
    setFilterOptions({ ...filterOptions, [option]: !filterOptions[option] });
  };

  const toggleFilterOptions = () => {
    setShowFilterOptions(!showFilterOptions);
  };

  // Filter customers based on search term and filter options
  const filteredCustomers = customers.filter((customer) => {
    return (
      (customer.customerDisplayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.customerId.toLowerCase().includes(searchTerm.toLowerCase())) && // Check if customer ID matches
      (
        (filterOptions.Business && customer.customerType === 'Business') || // Check if business filter is selected
        (filterOptions.Individual && customer.customerType === 'Individual') || // Check if individual filter is selected
        (!filterOptions.Business && !filterOptions.Individual) // Display all customers if no filter is selected
      )
    );
  });

  return (
    <>
      <Nav />
      <div className="p-8 bg-slate-300 min-h-screen">
        <h1 className="text-3xl mb-4 text-center">Customer Data</h1>
        <div className="flex flex-col md:flex-row md:items-center justify-center mb-4">
          <div className="relative mb-4 md:mb-0 md:mr-4">
            <input
              type="text"
              placeholder="Search"
              className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              value={searchTerm}
              onChange={handleSearch}
            />
            <FiSearch className="absolute top-3 right-3 text-gray-400" />
          </div>
          <div className="relative">
            <button className="bg-gray-200 text-gray-600 px-4 py-2 rounded-md flex items-center" onClick={toggleFilterOptions}>
              <FiFilter className="mr-2" />
              Filter
            </button>
            {showFilterOptions && (
              <div className="absolute top-10 right-0 bg-white border border-gray-300 rounded-lg shadow-lg p-4">
                <label className="flex items-center mb-2">
                  <input type="checkbox" checked={filterOptions.Business} onChange={() => handleFilter('Business')} />
                  <span className="ml-2">Business</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" checked={filterOptions.Individual} onChange={() => handleFilter('Individual')} />
                  <span className="ml-2">Individual</span>
                </label>
              </div>
            )}
          </div>
        </div>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {filteredCustomers.map((customer) => (
              <div key={customer._id} className="bg-white rounded-lg shadow-md p-4 text-center">
                <p className="mb-2">Customer Display Name: {customer.customerDisplayName}</p>
                <p className="mb-2">Customer ID: {customer.customerId}</p>
                <p className="mb-2">Customer Type: {customer.customerType}</p>
                <div className="flex justify-center mt-4">
                  <button className="bg-green-500 text-white px-4 py-2 rounded-md mr-2" onClick={() => handleEdit(customer.customerId)}>
                    <GrEdit />
                  </button>
                  <button className="bg-red-500 text-white px-4 py-2 rounded-md ml-2" onClick={() => handleDelete(customer.customerId)}>
                    <MdDelete />
                  </button>
                </div>
                <button className="bg-blue-500 text-white px-4 py-2 rounded-md w-full mt-4">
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

