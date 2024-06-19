import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Nav from '../Nav';

const SalesDetails = () => {
  const { id } = useParams(); // Extracting the _id parameter from URL
  const [salesOrder, setSalesOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSalesOrder = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/sales/${id}`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        console.log('Sales order details:', data); // Log the fetched sales order details
        setSalesOrder(data); // Update state with fetched sales order data
        setLoading(false); // Update loading state to false
      } catch (error) {
        console.error('Error fetching sales order details:', error);
        setLoading(false); // Set loading to false even on error
      }
    };

    fetchSalesOrder(); // Call fetchSalesOrder when component mounts
  }, [id]);

  // Function to format date to dd-mm-yyyy format
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  return (
    <>
      <Nav />
      <div className="min-h-screen bg-slate-300">
        <div className="max-w-4xl mx-auto p-8">
          <h1 className="text-3xl mb-4 font-mono text-center">Sales Order Details</h1>
          {loading ? (
            <p className="text-center">Loading sales order details...</p>
          ) : salesOrder ? (
            <div className="bg-white shadow-md rounded-lg p-4 mb-4">
              <h2 className="text-xl font-semibold">Customer: {salesOrder.customerName}</h2>
              <p className="text-gray-600">Sales Order Ref: {salesOrder.salesOrderRef}</p>
              <p className="text-gray-600">Sales Order Date: {formatDate(salesOrder.salesOrderDate)}</p>
              <p className="text-gray-600">Expected Shipment Date: {formatDate(salesOrder.expectedShipmentDate)}</p>
              <p className="text-gray-600">Payment Terms: {salesOrder.paymentTerms}</p>
              <p className="text-gray-600">Delivery Method: {salesOrder.deliveryMethod}</p>
              <p className="text-gray-600">Sales Person: {salesOrder.salesPerson}</p>
              <h3 className="text-lg mt-4">Items:</h3>
              <ul className="list-disc pl-6 mt-2">
                {salesOrder.items.map((item) => (
                  <li key={item._id}>
                    {item.itemName} - Quantity: {item.quantity}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="text-center">Sales order not found.</p>
          )}
        </div>
      </div>
    </>
  );
};

export default SalesDetails;
