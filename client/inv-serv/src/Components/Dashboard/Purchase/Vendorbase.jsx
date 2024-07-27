import React, { useEffect, useState, useRef } from 'react';
import { FiSearch, FiFilter } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Nav from '../Nav';
import LoadingBar from 'react-top-loading-bar';

const Vendorbase = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilterOptions, setShowFilterOptions] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState([]);
  const loadingBarRef = useRef(null);

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    try {
      loadingBarRef.current.continuousStart(30);
      const response = await fetch('http://localhost:5000/api/vendors');
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      setVendors(data);
      setLoading(false);
      loadingBarRef.current.complete();
    } catch (err) {
      console.error('Error fetching data', err.message);
      setLoading(false);
      loadingBarRef.current.complete();
    }
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const toggleFilterOptions = () => {
    setShowFilterOptions(!showFilterOptions);
  };

  const handleFilterChange = (event) => {
    const { value, checked } = event.target;
    if (checked) {
      setSelectedFilters([...selectedFilters, value]);
    } else {
      setSelectedFilters(selectedFilters.filter(filter => filter !== value));
    }
  };

  const filteredVendors = vendors.filter((vendor) => {
    const matchesSearchTerm = vendor.vendorDisplayName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilters = selectedFilters.length === 0 || selectedFilters.includes(vendor.category);
    return matchesSearchTerm && matchesFilters;
  });

  return (
    <>
      <Nav />
      <LoadingBar color="#f11946" ref={loadingBarRef} />
      <div className="p-8 bg-slate-300 min-h-screen">
        <h1 className="text-3xl mb-4 text-center">Vendors</h1>
        <div className="flex flex-col md:flex-row md:items-center justify-center mb-4">
          <div className="relative mb-4 md:mb-0 md:mr-4">
            <input
              type="text"
              placeholder="Search vendors..."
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
              <div className="absolute top-10 right-0 bg-white border border-gray-300 rounded-lg shadow-lg p-4 mt-2 z-10">
                <div className="flex flex-wrap gap-4">
                  {['Category1', 'Category2', 'Category3'].map((category) => (
                    <label key={category} className="flex items-center">
                      <input
                        type="checkbox"
                        value={category}
                        checked={selectedFilters.includes(category)}
                        onChange={handleFilterChange}
                        className="mr-2"
                      />
                      {category}
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredVendors.map((vendor) => (
              <div key={vendor._id} className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center">
                <h2 className="text-xl font-semibold mb-4">{vendor.vendorDisplayName}</h2>
                <p className="mb-4 text-gray-500">{vendor.companyName}</p>
                <Link to={`/vendordetail/${vendor._id}`} className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-700 transition duration-300">
                  View Details
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Vendorbase;
