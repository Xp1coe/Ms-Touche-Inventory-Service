import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Nav from '../Nav';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const VendorDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vendor, setVendor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const fetchVendorDetail = async (id) => {
      try {
        const response = await fetch(`http://localhost:5000/api/vendors/${id}`);
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Failed to fetch vendor data: ${errorText}`);
        }
        const data = await response.json();
        setVendor(data);
        setFormData(data);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };

    fetchVendorDetail(id);
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/vendors/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      if (!response.ok) {
        const errorResponse = await response.text();
        throw new Error(`Failed to update vendor: ${errorResponse}`);
      }
      const updatedVendor = await response.json();
      setVendor(updatedVendor);
      setIsEditing(false);
      toast.success('Vendor information updated successfully!');
    } catch (error) {
      setError(error.message);
      toast.error('Failed to update vendor information.');
    }
  };

  const handleDeleteClick = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/vendors/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        const errorResponse = await response.text();
        throw new Error(`Failed to delete vendor: ${errorResponse}`);
      }
      toast.success('Vendor deleted successfully!');
      navigate('/vendorbase');
    } catch (error) {
      setError(error.message);
      toast.error('Failed to delete vendor.');
    }
  };

  if (loading) {
    return <p className="text-center mt-8">Loading...</p>;
  }

  if (error) {
    return <p className="text-center mt-8 text-red-500">{error}</p>;
  }

  return (
    <>
      <Nav />
      <ToastContainer />
      <div className="p-8 bg-slate-300 min-h-screen flex flex-col items-center">
        <h1 className="text-3xl mb-6 text-center">Vendor Detail</h1>
        {vendor ? (
          <div className="bg-white rounded-lg shadow-md p-6 w-full max-w-2xl">
            {isEditing ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.keys(formData).map((key) =>
                  key !== '_id' && key !== '__v' ? (
                    <div key={key}>
                      <p className="font-semibold">{key.replace(/([A-Z])/g, ' $1').toUpperCase()}:</p>
                      <input
                        type="text"
                        name={key}
                        value={formData[key]}
                        onChange={handleInputChange}
                        className="border p-2 rounded w-full"
                      />
                    </div>
                  ) : null
                )}
                <div className="mt-6 flex justify-center md:col-span-2">
                  <button
                    onClick={handleSaveClick}
                    className="bg-green-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-green-600 focus:outline-none"
                  >
                    Save
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.keys(formData).map((key) =>
                  key !== '_id' && key !== '__v' ? (
                    <div key={key}>
                      <p className="font-semibold">{key.replace(/([A-Z])/g, ' $1').toUpperCase()}:</p>
                      <p>{formData[key]}</p>
                    </div>
                  ) : null
                )}
                <div className="mt-6 flex justify-center md:col-span-2">
                  <button
                    onClick={handleEditClick}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-blue-600 focus:outline-none"
                  >
                    Edit Vendor
                  </button>
                  <button
                    onClick={handleDeleteClick}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-red-600 focus:outline-none ml-4"
                  >
                    Delete Vendor
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <p className="text-center mt-8">Vendor not found</p>
        )}
      </div>
    </>
  );
};

export default VendorDetail;
