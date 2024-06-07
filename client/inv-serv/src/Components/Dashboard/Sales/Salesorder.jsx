import React, { useRef, useState } from 'react';
import LoadingBar from 'react-top-loading-bar';
import Nav from '../Nav';

const Salesorder = () => {
  const loadingBarRef = useRef(null);

  // Example usage: start loading when the component mounts
  React.useEffect(() => {
    loadingBarRef.current.continuousStart();
    setTimeout(() => {
      loadingBarRef.current.complete();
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

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData);
  };

  return (
    <>
      <LoadingBar color="#f11946" ref={loadingBarRef} />
      <Nav />
      <div className="p-8 bg-slate-300 min-h-screen">
        <h1 className="text-3xl mb-4 text-center">Sales Order</h1>
        <form className="bg-white p-6 rounded-lg shadow-md" onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700">Customer Name</label>
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg mb-2"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Sales Order Reference</label>
            <input
              type="text"
              name="salesOrderRef"
              value={formData.salesOrderRef}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg mb-2"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Sales Order Date</label>
            <input
              type="date"
              name="salesOrderDate"
              value={formData.salesOrderDate}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg mb-2"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Expected Shipment Date</label>
            <input
              type="date"
              name="expectedShipmentDate"
              value={formData.expectedShipmentDate}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg mb-2"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Payment Terms</label>
            <input
              type="text"
              name="paymentTerms"
              value={formData.paymentTerms}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg mb-2"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Delivery Method</label>
            <input
              type="text"
              name="deliveryMethod"
              value={formData.deliveryMethod}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg mb-2"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Sales Person</label>
            <input
              type="text"
              name="salesPerson"
              value={formData.salesPerson}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg mb-2"
              required
            />
          </div>
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-lg">
            Create Invoice
          </button>
        </form>
      </div>
    </>
  );
};

export default Salesorder;
