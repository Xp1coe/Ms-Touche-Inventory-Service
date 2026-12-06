import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Nav from '../Dashboard/Nav';
import { AiOutlinePlus } from 'react-icons/ai';
import { RiDeleteBin6Fill } from "react-icons/ri";

const Settings = () => {
  const [activeSection, setActiveSection] = useState('paymentTerms'); // State for active section

  const [additionalFields, setAdditionalFields] = useState([]);   // Payment terms
  const [existingFields, setExistingFields] = useState([]);

  const [existingDeliveryMethods, setExistingDeliveryMethods] = useState([]); //Delivery Methods
  const [additionalDeliveryMethods, setAdditionalDeliveryMethods] = useState([]);

  const [existingUnits, setExistingUnits] = useState([]);   //Units information
  const [additionalUnits, setAdditionalUnits] = useState([]);

  useEffect(() => {
    fetchExistingSettings();
    fetchExistingUnits();
    fetchExistingDeliveryMethods();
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

  // Payment Terms Handlers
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
      toast.success('Existing field deleted successfully');
      fetchExistingSettings(); // Refresh the list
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
      toast.success('Settings saved successfully');
      setAdditionalFields([]);
      fetchExistingSettings();
    } catch (error) {
      console.error('Error saving settings:', error.message);
    }
  };

  // Delivery Methods Handlers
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
      toast.success('Delivery method deleted successfully');
      fetchExistingDeliveryMethods(); // Refresh the list
    } catch (error) {
      console.error('Error deleting delivery method:', error.message);
    }
  };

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
      toast.success('Delivery methods saved successfully');
      setAdditionalDeliveryMethods([]);
      fetchExistingDeliveryMethods();
    } catch (error) {
      console.error('Error saving delivery methods:', error.message);
    }
  };

  // Units Handlers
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
      toast.success('Unit deleted successfully');
      fetchExistingUnits(); // Refresh the list
    } catch (error) {
      console.error('Error deleting unit:', error.message);
    }
  };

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
        {/* Navbar type rectangle container */}
        <div className="bg-slate-300 text-white flex justify-center gap-10 py-4">
          <button
            onClick={() => setActiveSection('paymentTerms')}
            className={`px-4 py-2 rounded ${activeSection === 'paymentTerms' ? 'bg-blue-600' : 'bg-gray-600'} focus:outline-none`}
          >
            Payment Terms
          </button>
          <button
            onClick={() => setActiveSection('deliveryMethod')}
            className={`px-4 py-2 rounded ${activeSection === 'deliveryMethod' ? 'bg-blue-600' : 'bg-gray-600'} focus:outline-none`}
          >
            Delivery Method
          </button>
          <button
            onClick={() => setActiveSection('units')}
            className={`px-4 py-2 rounded ${activeSection === 'units' ? 'bg-blue-600' : 'bg-gray-600'} focus:outline-none`}
          >
            Units
          </button>
        </div>

        {/* Conditional rendering based on active section */}
        {activeSection === 'paymentTerms' && (
          <div className="mx-auto max-w-2xl bg-white p-8 rounded-lg shadow-md">
            <form onSubmit={handleSubmit}>
              <h1 className='font-bold text-center text-xl'>Payment Terms</h1>
              <br />
              {existingFields.map((field, index) => (
                <div key={index} className="mb-4 flex items-center">
                  <label htmlFor={`existingField_${index}`} className="mr-2 text-gray-700">Existing Field:</label>
                  <input
                    type="text"
                    id={`existingField_${index}`}
                    value={field}
                    disabled
                    className="flex-grow border border-gray-300 p-2 rounded-md"
                  />
                  <RiDeleteBin6Fill
                    onClick={() => handleDeleteExistingField(index)}
                    className="cursor-pointer text-red-500 ml-2"
                  />
                </div>
              ))}

              {additionalFields.map((field, index) => (
                <div key={index} className="mb-4 flex items-center">
                  <label htmlFor={`additionalField_${index}`} className="mr-2 text-gray-700">New Field:</label>
                  <input
                    type="text"
                    id={`additionalField_${index}`}
                    value={field}
                    onChange={(e) => handleAdditionalInputChange(index, e.target.value)}
                    className="flex-grow border border-gray-300 p-2 rounded-md"
                  />
                  <RiDeleteBin6Fill
                    onClick={() => handleDeleteField(index)}
                    className="cursor-pointer text-red-500 ml-2"
                  />
                </div>
              ))}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleAddField}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none"
                >
                  Add Field <AiOutlinePlus />
                </button>
              </div>
              <br />
              <div className='flex justify-center'>
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        )}

        {activeSection === 'deliveryMethod' && (
          <div className="mx-auto max-w-2xl bg-white p-8 rounded-lg shadow-md">
            <form onSubmit={handleDeliverySubmit}>
              <h1 className='font-bold text-center text-xl'>Delivery Methods</h1>
              <br />
              {existingDeliveryMethods.map((method, index) => (
                <div key={index} className="mb-4 flex items-center">
                  <label htmlFor={`existingMethod_${index}`} className="mr-2 text-gray-700">Existing Method:</label>
                  <input
                    type="text"
                    id={`existingMethod_${index}`}
                    value={method}
                    disabled
                    className="flex-grow border border-gray-300 p-2 rounded-md"
                  />
                  <RiDeleteBin6Fill
                    onClick={() => handleDeleteExistingDeliveryMethod(index)}
                    className="cursor-pointer text-red-500 ml-2"
                  />
                </div>
              ))}

              {additionalDeliveryMethods.map((method, index) => (
                <div key={index} className="mb-4 flex items-center">
                  <label htmlFor={`additionalMethod_${index}`} className="mr-2 text-gray-700">New Method:</label>
                  <input
                    type="text"
                    id={`additionalMethod_${index}`}
                    value={method}
                    onChange={(e) => handleDeliveryMethodInputChange(index, e.target.value)}
                    className="flex-grow border border-gray-300 p-2 rounded-md"
                  />
                  <RiDeleteBin6Fill
                    onClick={() => handleDeleteDeliveryMethod(index)}
                    className="cursor-pointer text-red-500 ml-2"
                  />
                </div>
              ))}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleAddDeliveryMethod}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none"
                >
                  Add Method <AiOutlinePlus />
                </button>
              </div>
              <br />
              <div className='flex justify-center'>
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        )}

        {activeSection === 'units' && (
          <div className="mx-auto max-w-2xl bg-white p-8 rounded-lg shadow-md">
            <form onSubmit={handleUnitsSubmit}>
              <h1 className='font-bold text-center text-xl'>Units</h1>
              <br />
              {existingUnits.map((unit, index) => (
                <div key={index} className="mb-4 flex items-center">
                  <label htmlFor={`existingUnit_${index}`} className="mr-2 text-gray-700">Existing Unit:</label>
                  <input
                    type="text"
                    id={`existingUnit_${index}`}
                    value={unit}
                    disabled
                    className="flex-grow border border-gray-300 p-2 rounded-md"
                  />
                  <RiDeleteBin6Fill
                    onClick={() => handleDeleteExistingUnit(index)}
                    className="cursor-pointer text-red-500 ml-2"
                  />
                </div>
              ))}

              {additionalUnits.map((unit, index) => (
                <div key={index} className="mb-4 flex items-center">
                  <label htmlFor={`additionalUnit_${index}`} className="mr-2 text-gray-700">New Unit:</label>
                  <input
                    type="text"
                    id={`additionalUnit_${index}`}
                    value={unit}
                    onChange={(e) => handleUnitInputChange(index, e.target.value)}
                    className="flex-grow border border-gray-300 p-2 rounded-md"
                  />
                  <RiDeleteBin6Fill
                    onClick={() => handleDeleteUnit(index)}
                    className="cursor-pointer text-red-500 ml-2"
                  />
                </div>
              ))}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleAddUnit}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none"
                >
                  Add Unit <AiOutlinePlus />
                </button>
              </div>
              <br />
              <div className='flex justify-center'>
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </>
  );
};

export default Settings;
