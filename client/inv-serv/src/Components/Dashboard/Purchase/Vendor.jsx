import React, { useState, useEffect, useMemo } from 'react';
import Nav from '../Nav';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Vendor = () => {
    const initialFormData = useMemo(() => ({
        salutation: '',
        firstName: '',
        lastName: '',
        companyName: '',
        vendorDisplayName: '',
        email: '',
        phone: '',
        mobile: '',
        paymentTerms: '',
        billingAddress: '',
        shippingAddress: '',
        copyBillingAddress: false,
    }), []);

    const [formData, setFormData] = useState(initialFormData);
    const [formReset, setFormReset] = useState(false);

    useEffect(() => {
        setFormData(prevState => ({
            ...prevState,
            vendorDisplayName: `${prevState.firstName} ${prevState.lastName}`.trim(),
        }));
    }, [formData.firstName, formData.lastName]);

    useEffect(() => {
        if (formData.copyBillingAddress) {
            setFormData(prevState => ({
                ...prevState,
                shippingAddress: prevState.billingAddress,
            }));
        }
    }, [formData.copyBillingAddress, formData.billingAddress]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/vendors', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            toast.success('Vendor information submitted successfully!');
            console.log('Form submitted:', formData);

            // Reset the form after successful submission
            setFormReset(true);
        } catch (error) {
            toast.error('Error submitting form');
            console.error('Error submitting form:', error);
        }
    };

    useEffect(() => {
        if (formReset) {
            setFormData(initialFormData); // Reset form data to initial values
            setFormReset(false); // Reset the form reset state
        }
    }, [formReset, initialFormData]);

    return (
        <>
            <Nav />
            <div className='p-8 bg-slate-300 min-h-screen'>
                <h1 className="text-3xl mb-4 text-center font-mono">Vendor Information</h1>
                <form className="bg-white p-6 rounded-lg shadow-md max-w-4xl mx-auto" onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="text-gray-700">Salutation</label>
                        <select
                            name="salutation"
                            value={formData.salutation}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                        >
                            <option value="">Select salutation</option>
                            <option value="Mr.">Mr.</option>
                            <option value="Mrs.">Mrs.</option>
                            <option value="Ms.">Ms.</option>
                            <option value="Dr.">Dr.</option>
                        </select>
                    </div>
                    <div className="mb-4">
                        <label className="text-gray-700">First Name*</label>
                        <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            placeholder="Enter first name"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="text-gray-700">Last Name*</label>
                        <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            placeholder="Enter last name"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="text-gray-700">Company Name</label>
                        <input
                            type="text"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            placeholder="Enter company name"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="text-gray-700">Vendor Display Name</label>
                        <input
                            type="text"
                            name="vendorDisplayName"
                            value={formData.vendorDisplayName}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            placeholder="Vendor display name"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="text-gray-700">Email*</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            placeholder="Enter email"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="text-gray-700">Phone</label>
                        <input
                            type="text"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            placeholder="Enter phone number"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="text-gray-700">Mobile</label>
                        <input
                            type="text"
                            name="mobile"
                            value={formData.mobile}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            placeholder="Enter mobile number"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="text-gray-700">Payment Terms*</label>
                        <select
                            name="paymentTerms"
                            value={formData.paymentTerms}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            required
                        >
                            <option value="">Select payment terms</option>
                            <option value="Due on Receipt">Due on Receipt</option>
                            <option value="Net 30">Net 30</option>
                            <option value="Net 60">Net 60</option>
                            <option value="Net 90">Net 90</option>
                        </select>
                    </div>
                    <div className="mb-4">
                        <label className="text-gray-700">Billing Address</label>
                        <textarea
                            name="billingAddress"
                            value={formData.billingAddress}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            placeholder="Enter billing address"
                        />
                    </div>
                    <div className="mb-4 flex items-center">
                        <input
                            type="checkbox"
                            name="copyBillingAddress"
                            checked={formData.copyBillingAddress}
                            onChange={handleChange}
                            className="mr-2"
                        />
                        <label className="text-gray-700">Copy billing address to shipping address</label>
                    </div>
                    <div className="mb-4">
                        <label className="text-gray-700">Shipping Address</label>
                        <textarea
                            name="shippingAddress"
                            value={formData.copyBillingAddress ? formData.billingAddress : formData.shippingAddress}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            placeholder="Enter shipping address"
                        />
                    </div>
                    <button type="submit" className="bg-blue-500 flex justify-center items-center gap-2 text-white px-4 py-2 rounded-lg w-full mt-4">
                        Save Vendor
                    </button>
                </form>
                <ToastContainer />
            </div>
        </>
    );
};

export default Vendor;
