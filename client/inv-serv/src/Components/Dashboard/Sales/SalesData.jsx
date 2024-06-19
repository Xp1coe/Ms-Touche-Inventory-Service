import React, { useEffect, useState, useRef } from 'react';
import Nav from '../Nav';
import LoadingBar from 'react-top-loading-bar';
import { FiFilter, FiSearch } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const SalesData = () => {
  const [salesData, setSalesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const loadingBarRef = useRef(null);

  useEffect(() => {
    const fetchSalesData = async () => {
      try {
        loadingBarRef.current.continuousStart();
        const response = await fetch('http://localhost:5000/api/sales');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        console.log('Sales data:', data);
        setSalesData(data.map((sale) => ({
          ...sale,
          // Add formattedDate field to each sale object
          formattedDate: formatDate(sale.salesOrderDate)
        })));
        setLoading(false);
        loadingBarRef.current.complete();
      } catch (error) {
        console.error('Error fetching sales data:', error);
        setLoading(false);
        loadingBarRef.current.complete();
      }
    };

    fetchSalesData();
  }, []);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const filteredSalesData = salesData.filter((sale) =>
    sale.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sale.salesOrderRef.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Nav />
      <div className='min-h-screen bg-slate-300'>
        <LoadingBar color="#f11946" ref={loadingBarRef} />
        <div className="max-w-4xl mx-auto p-8">
          <div className="flex justify-center items-center mb-4">
            <div className="relative w-full md:w-64">
              <input
                type="text"
                placeholder="Search"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 pl-10"
                value={searchTerm}
                onChange={handleSearchChange}
              />
              <FiSearch className="absolute top-3 left-3 text-gray-400" />
            </div>
            <FiFilter className="ml-4 text-gray-600 text-xl cursor-pointer" />
          </div>
          <h1 className="text-3xl mb-4 font-mono text-center">Sales Data</h1>
          {loading ? (
            <p className="text-center">Loading sales data...</p>
          ) : (
            <div>
              {filteredSalesData.map((sale) => (
                <div key={sale._id} className="bg-white shadow-md rounded-lg p-4 mb-4 relative">
                  <div className="flex justify-between items-center">
                    <div>
                      <h2 className="text-xl font-semibold">{sale.customerName}</h2>
                      <p className="text-gray-600">Sales Order Ref: {sale.salesOrderRef}</p>
                      <p className="text-gray-600">Sales Order Date: {sale.formattedDate}</p> {/* Display formatted date */}
                    </div>
                    <Link to={`/salesdetail/${sale._id}`} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
              {filteredSalesData.length === 0 && (
                <p className="text-center mt-4">No matching sales data found.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default SalesData;
