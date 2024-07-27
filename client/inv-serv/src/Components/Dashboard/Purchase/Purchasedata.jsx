import React, { useEffect, useState, useRef } from 'react';
import Nav from '../Nav';
import LoadingBar from 'react-top-loading-bar';
import { FiFilter, FiSearch } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Purchasedata = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterVisible, setFilterVisible] = useState(false);
  const [filters, setFilters] = useState({
    options: {
      option1: false, // This will be used for sorting by date
      option2: false,
      option3: false
    }
  });
  const loadingBarRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        loadingBarRef.current.continuousStart();
        const response = await fetch('http://localhost:5000/api/purchaseorders');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setData(data.map((purchase) => ({
          ...purchase,
          formattedDate: formatDate(purchase.date)
        })));
        setLoading(false);
        loadingBarRef.current.complete();
      } catch (error) {
        console.error('Error fetching data', error);
        setError(error.message);
        setLoading(false);
        loadingBarRef.current.complete();
      }
    };

    fetchData();
  }, []);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleFilterToggle = () => {
    setFilterVisible(!filterVisible);
  };

  const handleFilterChange = (e) => {
    const { name, checked } = e.target;
    setFilters(prevFilters => {
      const newFilters = {
        ...prevFilters,
        options: {
          ...prevFilters.options,
          [name]: checked
        }
      };
      // Apply filters immediately
      const filteredData = applyFilters(data, newFilters);
      setData(filteredData);
      return newFilters;
    });
  };

  const applyFilters = (data, filters) => {
    let filteredData = data;

    // Filter by search term
    filteredData = filteredData.filter(purchase =>
      purchase.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      purchase.purchaseOrderRef.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Apply additional filters
    if (filters.options.option1) {
      // Sort by date in descending order (latest to oldest)
      filteredData = filteredData.sort((a, b) => new Date(b.date) - new Date(a.date));
    }
    if (filters.options.option2) {
      // Apply filter for option 2 (if needed)
    }
    if (filters.options.option3) {
      // Apply filter for option 3 (if needed)
    }

    return filteredData;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  // Filter data initially and whenever filters change
  const filteredData = applyFilters(data, filters);

  return (
    <>
      <Nav />
      <div className='min-h-screen bg-slate-300'>
        <LoadingBar color="#f11946" ref={loadingBarRef} />
        <div className="max-w-4xl mx-auto p-8">
          <div className="flex justify-center items-center mb-4 space-x-4">
            <div className="relative flex-grow max-w-md">
              <input
                type="text"
                placeholder="Search"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 pl-10"
                value={searchTerm}
                onChange={handleSearchChange}
              />
              <FiSearch className="absolute top-3 left-3 text-gray-400" />
            </div>
            <button
              className="p-2 border rounded-lg bg-gray-200 hover:bg-gray-300 relative"
              onClick={handleFilterToggle}
            >
              <FiFilter className="text-gray-600 text-xl" />
              {filterVisible && (
                <div className="absolute top-full mt-2 w-32 bg-white border rounded-lg shadow-lg z-10">
                  <div className="p-4">
                    <label className="block text-gray-700">
                      <input
                        type="checkbox"
                        name="option1"
                        checked={filters.options.option1}
                        onChange={handleFilterChange}
                        className="mr-2"
                      />
                      Date
                    </label>
                    <label className="block text-gray-700">
                      <input
                        type="checkbox"
                        name="option2"
                        checked={filters.options.option2}
                        onChange={handleFilterChange}
                        className="mr-2"
                      />
                      Option 2
                    </label>
                    <label className="block text-gray-700">
                      <input
                        type="checkbox"
                        name="option3"
                        checked={filters.options.option3}
                        onChange={handleFilterChange}
                        className="mr-2"
                      />
                      Option 3
                    </label>
                  </div>
                </div>
              )}
            </button>
          </div>
          <h1 className="text-3xl mb-4 font-mono text-center">Purchase Data</h1>
          {loading ? (
            <p className="text-center">Loading purchase data...</p>
          ) : error ? (
            <p className="text-center text-red-500">{error}</p>
          ) : (
            <div>
              {filteredData.length > 0 ? (
                filteredData.map(purchase => (
                  <div key={purchase._id} className="bg-white shadow-md rounded-lg p-4 mb-4 relative">
                    <div className="flex justify-between items-center">
                      <div>
                        <h2 className="text-xl font-semibold">{purchase.vendorName}</h2>
                        <p className="text-gray-600">Purchase Order Ref: {purchase.purchaseOrderRef}</p>
                        <p className="text-gray-600">Purchase Order Date: {purchase.formattedDate}</p>
                      </div>
                      <Link to={`/purchasedetail/${purchase._id}`} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        View Details
                      </Link>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center mt-4">No matching purchase data found.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Purchasedata;
