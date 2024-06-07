import React, { useRef, useState, useEffect } from 'react';
import LoadingBar from 'react-top-loading-bar';
import Nav from '../Nav';
import { FiPlus } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { IoMdSettings } from "react-icons/io";
import { MdShoppingCart } from "react-icons/md";

const Salesorder = () => {
  const loadingBarRef = useRef(null);
  const [loadingComplete, setLoadingComplete] = useState(false);

  useEffect(() => {
    if (loadingComplete) {
      loadingBarRef.current && loadingBarRef.current.complete();
    }
  }, [loadingComplete]);

  // Example usage: start loading when the component mounts
  useEffect(() => {
    loadingBarRef.current && loadingBarRef.current.continuousStart();
    setTimeout(() => {
      setLoadingComplete(true);
    }, 2000); // Complete the loading bar after 2 seconds
  }, []);

  const [formData, setFormData] = useState({
    customerName: '',
    salesOrderRef: '',
    salesOrderDate: '',
    expectedShipmentDate: '',
    paymentTerms: '',
    deliveryMethod: '',
    salesPerson: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const generateOrderNumber = () => {
    const randomOrderNumber = `#SO${Math.floor(10000 + Math.random() * 90000)}`;
    setFormData({
      ...formData,
      salesOrderRef: randomOrderNumber,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData);
  };

  return (
    <>
      <LoadingBar color="#f11946" ref={loadingBarRef} />
      <Nav />
      <div className="p-8 bg-slate-300">
        <h1 className="text-3xl mb-4 text-center font-mono">Sales Order</h1>
        <form className="bg-white p-6 rounded-lg shadow-md max-w-4xl mx-auto" onSubmit={handleSubmit}>
          <div className="mb-4 relative">
            <label className="text-gray-700">Customer Name*</label>
            <div className="relative">
              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                placeholder="Enter customer name"
                required
              />
              <Link to="/customer">
                <FiPlus className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-black" />
              </Link>
            </div>
          </div>
          <div className="mb-4 relative">
            <label className="block text-gray-700">Sales Order Reference#*</label>
            <div className="relative">
              <input
                type="text"
                name="salesOrderRef"
                value={formData.salesOrderRef}
                onChange={handleChange}
                className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500 pr-12"
                placeholder="Enter sales order reference"
                required
              />
              <IoMdSettings className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-black cursor-pointer" onClick={generateOrderNumber} />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Sales Order Date*</label>
            <input
              type="date"
              name="salesOrderDate"
              value={formData.salesOrderDate}
              onChange={handleChange}
              className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
              placeholder="Select sales order date"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Expected Shipment Date*</label>
            <input
              type="date"
              name="expectedShipmentDate"
              value={formData.expectedShipmentDate}
              onChange={handleChange}
              className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
              placeholder="Select expected shipment date"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Payment Terms*</label>
            <select
              name="paymentTerms"
              value={formData.paymentTerms}
              onChange={handleChange}
              className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
              required
            >
              <option value="Due on Reciept">Select payment terms</option>
              <option value="Net 30">Net 30</option>
              <option value="Net 60">Net 60</option>
              <option value="Net 90">Net 90</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Delivery Method*</label>
            <select
              name="deliveryMethod"
              value={formData.deliveryMethod}
              onChange={handleChange}
              className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
              required
            >
              <option value="">Select delivery method</option>
              <option value="Express">Express</option>
              <option value="Standard">Standard</option>
              <option value="Overnight">Overnight</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Sales Person*</label>
            <input
              type="text"
              name="salesPerson"
              value={formData.salesPerson}
              onChange={handleChange}
              className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
              placeholder="Enter sales person"
              required
            />
          </div>
          <button type="submit" className="bg-blue-500 flex justify-center items-center gap-2 text-white px-4 py-2 rounded-lg w-full">
            Add items
            <MdShoppingCart className='text-xl'/>
          </button>
        </form>
      </div>
    </>
  );
};

export default Salesorder;
