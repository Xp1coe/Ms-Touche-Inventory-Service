import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Nav from '../Dashboard/Nav';
import { AiOutlinePlus } from 'react-icons/ai';
import { RiDeleteBin6Fill } from "react-icons/ri";

const Settings = () => {
  const [additionalFields, setAdditionalFields] = useState([]);   // Payment terms
  const [existingFields, setExistingFields] = useState([]);

  const [existingDeliveryMethods, setExistingDeliveryMethods] = useState([]); //Delivery Methods
  const [additionalDeliveryMethods, setAdditionalDeliveryMethods] = useState([]);

  const [existingUnits, setExistingUnits] = useState([]);   //Units information
  const [additionalUnits, setAdditionalUnits] = useState([]);


  useEffect(() => {
    fetchExistingSettings();
    fetchExistingUnits();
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

  //Fetch existing delivery methods from db
  useEffect(() => {
    fetchExistingDeliveryMethods();
  }, []);
  
  const fetchExistingDeliveryMethods = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/delivery-methods');
      if (!response.ok) {
        throw new Error('Failed to fetch existing delivery methods');
      }
      const existingMethods = await response.json();
      setExistingDeliveryMethods(existingMethods.deliveryMethods || []);
    } catch (error) {
      console.error('Error fetching existing delivery methods:', error.message);
    }
  };
  
  //Fetch units information
  const fetchExistingUnits = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/units');
      if (!response.ok) {
        throw new Error('Failed to fetch existing units');
      }
      const existingUnits = await response.json();
      setExistingUnits(existingUnits.units || []);
    } catch (error) {
      console.error('Error fetching existing units:', error.message);
    }
  };


  //For Payment terms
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
  

  //For delivery methods
  const handleAddDeliveryMethod = () => {
    setAdditionalDeliveryMethods([...additionalDeliveryMethods, '']);
  };
  
  const handleDeliveryMethodInputChange = (index, value) => {
    const updatedMethods = [...additionalDeliveryMethods];
    updatedMethods[index] = value;
    setAdditionalDeliveryMethods(updatedMethods);
  };
  
  const handleDeleteDeliveryMethod = (index) => {
    const updatedMethods = [...additionalDeliveryMethods];
    updatedMethods.splice(index, 1);
    setAdditionalDeliveryMethods(updatedMethods);
  };
  
  const handleDeleteExistingDeliveryMethod = async (index) => {
    try {
      const response = await fetch(`http://localhost:5000/api/delivery-methods/delete/${index}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete delivery method');
      }
      console.log('Delivery method deleted successfully');
      toast.success('Delivery method deleted successfully');
      fetchExistingDeliveryMethods(); // Refresh the list
    } catch (error) {
      console.error('Error deleting delivery method:', error.message);
    }
  };


  // For units 

  const handleAddUnit = () => {
    setAdditionalUnits([...additionalUnits, '']);
  };

  const handleUnitInputChange = (index, value) => {
    const updatedUnits = [...additionalUnits];
    updatedUnits[index] = value;
    setAdditionalUnits(updatedUnits);
  };

  const handleDeleteUnit = (index) => {
    const updatedUnits = [...additionalUnits];
    updatedUnits.splice(index, 1);
    setAdditionalUnits(updatedUnits);
  };

  const handleDeleteExistingUnit = async (index) => {
    try {
      const response = await fetch(`http://localhost:5000/api/units/delete/${index}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete unit');
      }
      console.log('Unit deleted successfully');
      toast.success('Unit deleted successfully');
      fetchExistingUnits(); // Refresh the list
    } catch (error) {
      console.error('Error deleting unit:', error.message);
    }
  };



  //Form submission for payment terms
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


  //Form submission for delivery methods
  const handleDeliverySubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/delivery-methods', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ deliveryMethods: existingDeliveryMethods.concat(additionalDeliveryMethods) }),
      });
      if (!response.ok) {
        throw new Error('Failed to save delivery methods');
      }
      console.log('Delivery methods saved successfully');
      toast.success('Delivery methods saved successfully');
      setAdditionalDeliveryMethods([]);
      fetchExistingDeliveryMethods();
    } catch (error) {
      console.error('Error saving delivery methods:', error.message);
    }
  };


  //Form submission for Unit submit

  const handleUnitsSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/units', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ units: existingUnits.concat(additionalUnits) }),
      });
      if (!response.ok) {
        throw new Error('Failed to save units');
      }
      console.log('Units saved successfully');
      toast.success('Units saved successfully');
      setAdditionalUnits([]);
      fetchExistingUnits();
    } catch (error) {
      console.error('Error saving units:', error.message);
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
        <br />    

        {/* Second function component */}
        <div className="mx-auto max-w-2xl bg-white p-8 rounded-lg shadow-md">
          <form onSubmit={handleDeliverySubmit}>
            <h1 className='font-bold text-center text-xl'>Delivery Method</h1>
            <br />
            {existingDeliveryMethods.map((method, index) => (
              <div key={index} className="mb-4 flex items-center">
                <label htmlFor={`existingMethod-${index}`} className="block text-gray-700 font-bold mb-2">
                  Existing Option {index + 1}
                </label>
                <input
                  type="text"
                  id={`existingMethod-${index}`}
                  name={`existingMethod-${index}`}
                  value={method}
                  readOnly
                  className="border p-2 rounded w-full ml-4 bg-gray-100"
                  disabled
                />
                <button
                  type="button"
                  onClick={() => handleDeleteExistingDeliveryMethod(index)}
                  className="ml-2 bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600 focus:outline-none"
                >
                  <RiDeleteBin6Fill />
                </button>
              </div>
            ))}
            {additionalDeliveryMethods.map((method, index) => (
              <div key={index + existingDeliveryMethods.length} className="mb-4 flex items-center">
                <label htmlFor={`additionalMethod-${index}`} className="block text-gray-700 font-bold mb-2">
                  Additional Option {index + 1}
                </label>
                <input
                  type="text"
                  id={`additionalMethod-${index}`}
                  name={`additionalMethod-${index}`}
                  value={method}
                  onChange={(e) => handleDeliveryMethodInputChange(index, e.target.value)}
                  className="border p-2 rounded w-full ml-4"
                  placeholder="Enter additional field"
                />
                <button
                  type="button"
                  onClick={() => handleDeleteDeliveryMethod(index)}
                  className="ml-2 bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600 focus:outline-none"
                >
                  <RiDeleteBin6Fill />
                </button>
              </div>
            ))}
            <div className="text-center mb-4">
              <button
                type="button"
                onClick={handleAddDeliveryMethod}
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
        </div><br />

        {/* Third Component */}
        <div className="mx-auto max-w-2xl bg-white p-8 rounded-lg shadow-md">
          <form onSubmit={handleUnitsSubmit}>
            <h1 className='font-bold text-center text-xl'>Payment Terms</h1>
            <br />
            {existingUnits.map((unit, index) => (
              <div key={index} className="mb-4 flex items-center">
                <label htmlFor={`existingUnit-${index}`} className="block text-gray-700 font-bold mb-2">
                  Existing Option {index + 1}
                </label>
                <input
                  type="text"
                  id={`existingUnit-${index}`}
                  name={`existingUnit-${index}`}
                  value={unit}
                  readOnly
                  className="border p-2 rounded w-full ml-4 bg-gray-100"
                  disabled
                />
                <button
                  type="button"
                  onClick={() => handleDeleteExistingUnit(index)}
                  className="ml-2 bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600 focus:outline-none"
                >
                  <RiDeleteBin6Fill />
                </button>
              </div>
            ))}
            {additionalUnits.map((unit, index) => (
              <div key={index + existingUnits.length} className="mb-4 flex items-center">
                <label htmlFor={`additionalUnit-${index}`} className="block text-gray-700 font-bold mb-2">
                  Additional Unit  {index + 1}
                </label>
                <input
                  type="text"
                  id={`additionalUnit-${index}`}
                  name={`additionalUnit-${index}`}
                  value={unit}
                  onChange={(e) => handleUnitInputChange(index, e.target.value)}
                  className="border p-2 rounded w-full ml-4"
                  placeholder="Enter additional unit"
                />
                <button
                  type="button"
                  onClick={() => handleDeleteUnit(index)}
                  className="ml-2 bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600 focus:outline-none"
                >
                  <RiDeleteBin6Fill />
                </button>
              </div>
            ))}
            <div className="text-center mb-4">
              <button
                type="button"
                onClick={handleAddUnit}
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
        </div><br />
        
      {/* </div> */}
      {/* </div> */}
    </>
  );
};

export default Settings;
