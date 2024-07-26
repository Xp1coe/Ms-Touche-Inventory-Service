import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Nav from '../Nav';

const VendorDetails = () => {
  const { id } = useParams();
  const [vendor, setVendor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVendor = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/vendors/${id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch vendor data');
        }
        const data = await response.json();
        setVendor(data);
        setLoading(false);
      } catch (error) {
        console.error('Error:', error.message);
        setLoading(false);
      }
    };

    fetchVendor();
  }, [id]);

  if (loading) {
    return (
      <>
        <Nav />
        <p>Loading...</p>
      </>
    );
  }

  if (!vendor) {
    return (
      <>
        <Nav />
        <p>Vendor not found</p>
      </>
    );
  }

  return (
    <>
      <Nav />
      <div className="p-8 bg-slate-300 min-h-screen">
        <h1 className="text-3xl mb-4 text-center">{vendor.vendorDisplayName}</h1>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p><strong>First Name:</strong> {vendor.firstName}</p>
          <p><strong>Last Name:</strong> {vendor.lastName}</p>
          <p><strong>Company Name:</strong> {vendor.companyName}</p>
          <p><strong>Email:</strong> {vendor.email}</p>
          <p><strong>Phone:</strong> {vendor.phone}</p>
          <p><strong>Mobile:</strong> {vendor.mobile}</p>
          <p><strong>Billing Address:</strong> {vendor.billingAddress}</p>
          <p><strong>Shipping Address:</strong> {vendor.shippingAddress}</p>
          <p><strong>Copy Billing Address:</strong> {vendor.copyBillingAddress}</p>
        </div>
      </div>
    </>
  );
};

export default VendorDetails;
