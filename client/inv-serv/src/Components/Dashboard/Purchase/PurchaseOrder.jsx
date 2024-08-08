import React, { useState, useRef, useEffect } from 'react';
import LoadingBar from 'react-top-loading-bar';
import Nav from '../Nav';
import { ToastContainer, toast } from 'react-toastify';
import { IoMdSettings } from 'react-icons/io';
import { FiPlus } from 'react-icons/fi';
import 'react-toastify/dist/ReactToastify.css';
import { Link } from 'react-router-dom';

const PurchaseOrder = () => {
    const loadingBarRef = useRef(null);
    const [loadingComplete, setLoadingComplete] = useState(false);
    const [formData, setFormData] = useState({
        vendorName: '',
        purchaseOrderRef: '',
        reference: '',
        date: '',
        expectedDeliveryDate: '',
        paymentTerms: '',
        remarks: ''
    });
    const [vendorSuggestions, setVendorSuggestions] = useState([]);
    const [loadingSuggestions, setLoadingSuggestions] = useState(false);

    useEffect(() => {
        if (loadingComplete) {
            loadingBarRef.current && loadingBarRef.current.complete();
        }
    }, [loadingComplete]);

    const handleChange = async (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });

        // Fetch vendor suggestions based on input value
        if (name === 'vendorName' && value.trim() !== '') {
            try {
                setLoadingSuggestions(true);
                const response = await fetch(`http://localhost:5000/api/vendors?query=${value}`);
                if (!response.ok) {
                    throw new Error('Failed to fetch vendor suggestions');
                }
                const data = await response.json();

                // Filter vendor suggestions based on similarity to input value
                const filteredSuggestions = data.filter(vendor => {
                    const vendorName = vendor.vendorDisplayName.toLowerCase();
                    const inputValue = value.toLowerCase();
                    return vendorName.includes(inputValue);
                });

                setVendorSuggestions(filteredSuggestions);
            } catch (error) {
                console.error('Error fetching vendor suggestions:', error);
                setVendorSuggestions([]);
            } finally {
                setLoadingSuggestions(false);
            }
        } else {
            setVendorSuggestions([]);
        }
    };

//changes to be made add unique purchase order number

    const generateOrderNumber = () => {
        const randomOrderNumber = `#PO${Math.floor(10000 + Math.random() * 90000)}`;
        setFormData({
            ...formData,
            purchaseOrderRef: randomOrderNumber,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        loadingBarRef.current && loadingBarRef.current.continuousStart();
        setLoadingComplete(false);
        try {
            const response = await fetch('http://localhost:5000/api/purchaseorders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            toast.success('Purchase order created successfully!');
            setLoadingComplete(true);
            console.log('Form submitted:', formData);
        } catch (error) {
            console.error('Error submitting form:', error);
            toast.error('Failed to create purchase order.');
            setLoadingComplete(true);
        }
    };

    const handleVendorClick = (vendorName) => {
        setFormData({
            ...formData,
            vendorName: vendorName,
        });
        setVendorSuggestions([]);
    };

    return (
        <>
            <LoadingBar color="#f11946" ref={loadingBarRef} />
            <ToastContainer />
            <Nav />
            <div className='p-8 bg-slate-300 min-h-screen'>
                <h1 className="text-3xl mb-4 text-center font-mono">Purchase Order</h1>
                <form className="bg-white p-6 rounded-lg shadow-md max-w-4xl mx-auto" onSubmit={handleSubmit}>
                    <div className="mb-4 relative">
                        <label className="text-gray-700">Vendor Name*</label>
                        <div className="relative">
                            <input
                                type="text"
                                name="vendorName"
                                value={formData.vendorName}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                                placeholder="Enter vendor name"
                                required
                            />
                            {loadingSuggestions && <span className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-gray-400">Loading...</span>}
                            {vendorSuggestions.length > 0 && (
                                <ul className="absolute z-10 left-0 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                                    {vendorSuggestions.map((vendor) => (
                                        <li
                                            key={vendor._id}
                                            className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                                            onClick={() => handleVendorClick(vendor.vendorDisplayName)}
                                        >
                                            {vendor.vendorDisplayName}
                                        </li>
                                    ))}
                                </ul>
                            )}
                            {vendorSuggestions.length === 0 && formData.vendorName.trim() !== '' && (
                                <div className="absolute z-10 left-0 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                                    <div className="px-3 py-2 text-gray-700">No suggestions found</div>
                                </div>
                            )}
                            <Link to="/vendor">
                                <FiPlus className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-black" />
                            </Link>
                        </div>
                    </div>
                    <div className="mb-4 relative">
                        <label className="block text-gray-700">Purchase Order#*</label>
                        <div className="relative">
                            <input
                                type="text"
                                name="purchaseOrderRef"
                                value={formData.purchaseOrderRef}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500 pr-12"
                                placeholder="Enter purchase order reference"
                                required
                            />
                            <IoMdSettings className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-black cursor-pointer" onClick={generateOrderNumber} />
                        </div>
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700">Reference#</label>
                        <input
                            type="text"
                            name="reference"
                            value={formData.reference}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            placeholder="Enter reference"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700">Date*</label>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            placeholder="Select date"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700">Expected Delivery Date*</label>
                        <input
                            type="date"
                            name="expectedDeliveryDate"
                            value={formData.expectedDeliveryDate}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            placeholder="Select expected delivery date"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700">Payment Terms*</label>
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
                        <label className="block text-gray-700">Remarks</label>
                        <textarea
                            name="remarks"
                            value={formData.remarks}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                            placeholder="Enter remarks"
                        />
                    </div>
                    <button type="submit" className="bg-blue-500 flex justify-center items-center gap-2 text-white px-4 py-2 rounded-lg w-full mt-4">
                        Create Purchase Order
                    </button>
                </form>
            </div>
        </>
    );
};

export default PurchaseOrder;
