import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Nav from '../Nav';

const PurchaseDetail = () => {
  const { id } = useParams(); // Get the ID from the URL
  const [purchaseDetail, setPurchaseDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPurchaseDetail = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/purchaseorders/${id}`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setPurchaseDetail(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching purchase details:', error);
        setError(error.message);
        setLoading(false);
      }
    };

    fetchPurchaseDetail();
  }, [id]); // Fetch data when the component mounts or the `id` changes

  if (loading) {
    return <p className="text-center">Loading purchase details...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  if (!purchaseDetail) {
    return <p className="text-center">No details available.</p>;
  }

  return (
    <>
      <Nav />
      <div className='min-h-screen bg-slate-300 p-8'>
        <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-8">
          <h1 className="text-3xl mb-4 font-mono text-center">Purchase Details</h1>
          <p><strong>Vendor Name:</strong> {purchaseDetail.vendorName}</p>
          <p><strong>Purchase Order Ref:</strong> {purchaseDetail.purchaseOrderRef}</p>
          <p><strong>Purchase Order Date:</strong> {formatDate(purchaseDetail.date)}</p>
          <p><strong>Amount:</strong> ${purchaseDetail.amount}</p>
          {/* Add any other details you need */}
        </div>
      </div>
    </>
  );
};

// Helper function to format the date
const formatDate = (dateString) => {
  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};

export default PurchaseDetail;
