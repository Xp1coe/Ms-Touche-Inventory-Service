import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Nav from '../Nav';

const InvoiceDetails = () => {
  const { id } = useParams(); // Extracting the _id parameter from URL
  const [invoiceOrder, setinvoiceOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInvoiceOrder = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/invoice/${id}`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        console.log('Invoice order details:', data); // Log the fetched Invoice order details
        setinvoiceOrder(data); // Update state with fetched Invoice order data
        setLoading(false); // Update loading state to false
      } catch (error) {
        console.error('Error fetching Invoice order details:', error);
        setLoading(false); // Set loading to false even on error
      }
    };

    fetchInvoiceOrder(); // Call fetchInvoiceOrder when component mounts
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
          <h1 className="text-3xl mb-4 font-mono text-center">Invoice Order Details</h1>
          {loading ? (
            <p className="text-center">Loading Invoice order details...</p>
          ) : invoiceOrder ? (
            <div className="bg-white shadow-md rounded-lg p-4 mb-4">
              <h2 className="text-xl font-semibold">Customer: {invoiceOrder.customerName}</h2>
              <p className="text-gray-600">Invoice Order Ref: {invoiceOrder.invoiceOrderRef}</p>
              <p className="text-gray-600">Invoice Order Date: {formatDate(invoiceOrder.invoiceOrderDate)}</p>
              <p className="text-gray-600">Expected Shipment Date: {formatDate(invoiceOrder.expectedShipmentDate)}</p>
              <p className="text-gray-600">Payment Terms: {invoiceOrder.paymentTerms}</p>
              <p className="text-gray-600">Delivery Method: {invoiceOrder.deliveryMethod}</p>
              <p className="text-gray-600">Invoice Person: {invoiceOrder.InvoicePerson}</p>
              <h3 className="text-lg mt-4">Items:</h3>
              <ul className="list-disc pl-6 mt-2">
                {invoiceOrder.items.map((item) => (
                  <li key={item._id}>
                    {item.itemName} - Quantity: {item.quantity}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="text-center">Invoice order not found.</p>
          )}
        </div>
      </div>
    </>
  );
};

export default InvoiceDetails;
