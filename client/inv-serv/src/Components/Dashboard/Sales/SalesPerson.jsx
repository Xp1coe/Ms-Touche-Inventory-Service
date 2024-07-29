import React, { useState, useEffect } from 'react';
import Nav from '../Nav';
import { ToastContainer, toast } from 'react-toastify';
import { FiPlus } from 'react-icons/fi';
import { IoMdSettings } from 'react-icons/io';

const SalesPerson = () => {
    const [formData, setFormData] = useState({
        name: '',
        contactNumber: '',
        employeeId: '',
        rateOfCommission: '',
        company: '',
        emailId: '',
        paymentTerms: '',
        role: '',
    });

    const [existingFields, setExistingFields] = useState([]); //state to fetch payment terms

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    
    useEffect(() => {
        // Fetch existing payment terms when component mounts
        fetchExistingPaymentTerms();
      }, []);

      
    //To fetch existing payment terms from settings to sales person form
    const fetchExistingPaymentTerms = async () => {
        try {
          const response = await fetch('http://localhost:5000/api/settings');
          if (!response.ok) {
            throw new Error('Failed to fetch existing payment terms');
          }
          const data = await response.json();
          const existingFields = data.additionalFields || [];
          // Optionally, you can log the existing payment terms
          console.log('Existing Payment Terms:', existingFields);
          // Set the existing payment terms to state
          setExistingFields(existingFields);
        } catch (error) {
          console.error('Error fetching existing payment terms:', error.message);
        }
      };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/sales-person', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            toast.success('Sales person added successfully!');
            console.log('Form submitted:', formData);
        } catch (error) {
            console.error('Error submitting form:', error);
            toast.error('Failed to add sales person.');
        }
    };

    return (
        <>
            <ToastContainer />
            <Nav />
            <div className="p-8 bg-slate-300">
                <h1 className="text-3xl mb-4 text-center font-mono">Add Sales Person</h1>
                <form className="bg-white p-6 rounded-lg shadow-md max-w-4xl mx-auto" onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            placeholder="Enter name"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <input
                            type="text"
                            name="contactNumber"
                            value={formData.contactNumber}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            placeholder="Enter contact number"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <div className="relative">
                            <input
                                type="text"
                                name="employeeId"
                                value={formData.employeeId}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500 pr-10"
                                placeholder="Enter employee ID"
                                required
                            />
                            <IoMdSettings className="absolute right-0 top-1/2 transform -translate-y-1/2 mr-3 text-gray-500" />
                        </div>
                    </div>
                    <div className="mb-4">
                        <input
                            type="text"
                            name="rateOfCommission"
                            value={formData.rateOfCommission}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            placeholder="Enter rate of commission"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            placeholder="Enter company"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <input
                            type="email"
                            name="emailId"
                            value={formData.emailId}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            placeholder="Enter email ID"
                            required
                        />
                    </div>
                    <div className="mb-4">
                    <select
                        name="paymentTerms"
                        value={formData.paymentTerms}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                        required
                    >
                    <option value="">Select Payment Term</option>
                    {existingFields.map((field, index) => (
                        <option key={index} value={field}>{field}</option>
                    ))}
                    </select>
                    </div>
                    <div className="mb-4">
                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            required
                        >
                            <option value="">Select role</option>
                            <option value="Manager Consultant">Manager Consultant</option>
                            <option value="Company Employee">Company Employee</option>
                            <option value="Others">Others</option>
                        </select>
                    </div>
                    <button type="submit" className="flex bg-blue-500 text-white px-4 py-2 rounded-lg w-full mt-4">
                        <FiPlus className='text-xl text-center' />
                        Add Sales Person
                    </button>
                </form>
            </div>
        </>
    );
};

export default SalesPerson;
