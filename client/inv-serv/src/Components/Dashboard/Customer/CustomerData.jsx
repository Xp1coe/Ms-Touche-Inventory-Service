import React, { useState, useEffect, useRef } from 'react';
import { FiSearch, FiFilter } from 'react-icons/fi';
import Nav from '../Nav';
import { MdDelete } from "react-icons/md";
import { Link } from 'react-router-dom';
import LoadingBar from 'react-top-loading-bar';

const CustomerData = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterOptions, setFilterOptions] = useState({ Business: false, Individual: false });
  const [showFilterOptions, setShowFilterOptions] = useState(false);
  const loadingBarRef = useRef(null);

  useEffect(() => {
    fetchCustomerData();
  }, []);

  const fetchCustomerData = async () => {
    try {
      loadingBarRef.current.continuousStart(30); // Start the loading bar at 30%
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
      loadingBarRef.current.complete(); // Complete the loading bar
    } catch (error) {
      console.error('Error:', error.message);
      setLoading(false);
      loadingBarRef.current.complete(); // Complete the loading bar on error
    }
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleDelete = async (_id) => {
    console.log('Attempting to delete customer with ID:', _id);
    try {
      const response = await fetch(`http://localhost:5000/api/customers/${_id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete customer');
      }
      console.log('Customer deleted:', _id);
      setCustomers(customers.filter(customer => customer._id !== _id));
    } catch (error) {
      console.error('Error:', error.message);
    }
  };

  const handleFilter = (option) => {
    setFilterOptions({ ...filterOptions, [option]: !filterOptions[option] });
  };

  const toggleFilterOptions = () => {
    setShowFilterOptions(!showFilterOptions);
  };

  const filteredCustomers = customers.filter((customer) => {
    return (
      (customer.customerDisplayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.customerId.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (
        (filterOptions.Business && customer.customerType === 'Business') ||
        (filterOptions.Individual && customer.customerType === 'Individual') ||
        (!filterOptions.Business && !filterOptions.Individual)
      )
    );
  });

  return (
    <>
      <LoadingBar color="#f11946" ref={loadingBarRef} />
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
                <div className="flex justify-between mt-4">
                  <button className="bg-red-500 text-white px-4 py-2 rounded-md" onClick={() => handleDelete(customer._id)}>
                    <MdDelete />
                  </button>
                  <Link to={`/customerdetail/${customer._id}`} className="bg-blue-500 text-white px-4 py-2 rounded-md">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default CustomerData;
