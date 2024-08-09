import React, { useState } from 'react';
import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai';
import { Link } from 'react-router-dom';

const Nav = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    return (
        <nav className="bg-gray-800 p-4">
            <div className="max-w-7xl flex items-center justify-start gap-6">
                <button className="text-white" onClick={toggleSidebar}>
                    {isSidebarOpen ? <AiOutlineClose className="h-6 w-6 mr-2" /> : <AiOutlineMenu className="h-6 w-6" />}
                </button>
                <h1 className='text-white'>MS Touche</h1>
                <div className="w-6 h-6 gap-6 text-white "></div> {/* Placeholder to balance the flex layout */}
            </div>
            {isSidebarOpen && (
                <div className="fixed inset-0 bg-gray-800 bg-opacity-50 z-50">
                    <div className="flex justify-start">
                        <button className="text-white p-4" onClick={toggleSidebar}>
                            <AiOutlineClose className="h-6 w-6" />
                        </button>
                    </div>
                    <div className="bg-gray-800 w-64 h-full">
                        <div className="p-4">
                            <Link to="/dashboard" className="text-white block mb-4">Dashboard</Link>
                            <Link to="/inventory" className="text-white block mb-4">Inventory</Link>
                            <Link to="/customerdata" className="text-white block mb-4">Customers</Link>
                            <Link to="/salesdata" className="text-white block mb-4">Sales Orders</Link>
                            <Link to="/purchasedata" className="text-white block mb-4">Purchase Orders</Link>
                            <Link to="/contact" className="text-white block mb-4">Shipments</Link>
                            <Link to="/contact" className="text-white block mb-4">Delivery Challans</Link>
                            <Link to="/invoicedata" className="text-white block mb-4">Invoices</Link>
                            <Link to="/contact" className="text-white block mb-4">Bills</Link>
                            <Link to="/vendorbase" className="text-white block mb-4">Vendors</Link>
                            <Link to="/settings" className="text-white block mb-4">Settings</Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Nav;
