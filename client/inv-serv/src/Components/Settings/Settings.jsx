import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Nav from '../Dashboard/Nav';
import { AiOutlinePlus } from 'react-icons/ai';
import { RiDeleteBin6Fill } from "react-icons/ri";

const Settings = () => {
  const [additionalFields, setAdditionalFields] = useState([]);
  const [existingFields, setExistingFields] = useState([]);

  useEffect(() => {
    fetchExistingSettings();
  }, []);

  const fetchExistingSettings = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/settings');
      if (!response.ok) {
        throw new Error('Failed to fetch existing settings');
      }
      const existingSettings = await response.json();
      setExistingFields(existingSettings.additionalFields || []);
    } catch (error) {
      console.error('Error fetching existing settings:', error.message);
    }
  };

  const handleAddField = () => {
    setAdditionalFields([...additionalFields, '']);
  };

  const handleAdditionalInputChange = (index, value) => {
    const updatedFields = [...additionalFields];
    updatedFields[index] = value;
    setAdditionalFields(updatedFields);
  };

  const handleDeleteField = (index) => {
    const updatedFields = [...additionalFields];
    updatedFields.splice(index, 1);
    setAdditionalFields(updatedFields);
  };

  const handleDeleteExistingField = async (index) => {
    try {
      const response = await fetch(`http://localhost:5000/api/settings/delete/${index}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete existing field');
      }
      console.log('Existing field deleted successfully');
      toast.success('Existing field deleted successfully');
      // Fetch updated existing settings after deletion
      fetchExistingSettings();
    } catch (error) {
      console.error('Error deleting existing field:', error.message);
    }
  };
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ additionalFields: existingFields.concat(additionalFields) }),
      });
      if (!response.ok) {
        throw new Error('Failed to save settings');
      }
      console.log('Settings saved successfully');
      toast.success('Settings saved successfully');
      setAdditionalFields([]);
      fetchExistingSettings();
    } catch (error) {
      console.error('Error saving settings:', error.message);
    }
  };

  return (
    <>
      <Nav />
      <ToastContainer />
      <div className="bg-slate-300 min-h-screen">
        <div className="text-center text-3xl font-serif py-8">Settings Configuration</div>
        <div className="mx-auto max-w-2xl bg-white p-8 rounded-lg shadow-md">
          <form onSubmit={handleSubmit}>
            <h1 className='font-bold text-center text-xl'>Payment Terms</h1>
            <br />
            {existingFields.map((field, index) => (
              <div key={index} className="mb-4 flex items-center">
                <label htmlFor={`existingField-${index}`} className="block text-gray-700 font-bold mb-2">
                  Existing Option {index + 1}
                </label>
                <input
                  type="text"
                  id={`existingField-${index}`}
                  name={`existingField-${index}`}
                  value={field}
                  readOnly
                  className="border p-2 rounded w-full ml-4 bg-gray-100"
                  disabled
                />
                <button
                  type="button"
                  onClick={() => handleDeleteExistingField(index)}
                  className="ml-2 bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600 focus:outline-none"
                >
                  <RiDeleteBin6Fill />
                </button>
              </div>
            ))}
            {additionalFields.map((field, index) => (
              <div key={index + existingFields.length} className="mb-4 flex items-center">
                <label htmlFor={`additionalField-${index}`} className="block text-gray-700 font-bold mb-2">
                  Additional Option {index + 1}
                </label>
                <input
                  type="text"
                  id={`additionalField-${index}`}
                  name={`additionalField-${index}`}
                  value={field}
                  onChange={(e) => handleAdditionalInputChange(index, e.target.value)}
                  className="border p-2 rounded w-full ml-4"
                  placeholder="Enter additional field"
                />
                <button
                  type="button"
                  onClick={() => handleDeleteField(index)}
                  className="ml-2 bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600 focus:outline-none"
                >
                  <RiDeleteBin6Fill />
                </button>
              </div>
            ))}
            <div className="text-center mb-4">
              <button
                type="button"
                onClick={handleAddField}
                className="flex items-center bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 focus:outline-none"
              >
                <AiOutlinePlus className="text-xl" />
              </button>
            </div>
            <div className="text-center">
              <button
                type="submit"
                className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 focus:outline-none"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Settings;
