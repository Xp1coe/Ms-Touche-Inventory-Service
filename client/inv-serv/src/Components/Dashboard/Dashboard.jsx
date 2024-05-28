import React, { useState } from 'react';
import Nav from './Nav';
import { AiOutlinePlus, AiOutlineClose } from 'react-icons/ai';
import { FaUserAlt } from "react-icons/fa";
import { BsFillBagFill } from "react-icons/bs";
import { IoCart } from "react-icons/io5";
import { BsFillBagCheckFill } from "react-icons/bs";
import { FaFileInvoiceDollar } from "react-icons/fa6";
import { IoIosPaper } from "react-icons/io";
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [isToggled, setIsToggled] = useState(false);

    const toggleButton = () => {
        setIsToggled(prevState => !prevState);
    };

    return (
        <>
            <Nav />
            {/* Other content of the dashboard goes here */}
            <div className="fixed bottom-4 right-4 flex flex-col items-center space-y-4">
                {isToggled && (
                    <div className="flex flex-col items-end space-y-2 mb-4">
                        <Link to="/customer">
                            <div className="flex items-center">
                                <span className="mr-2">Customer</span>
                                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                                    <FaUserAlt className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </Link>
                        <div className="flex items-center">
                            <span className="mr-2">Items</span>
                            <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center">
                                <BsFillBagFill className="h-6 w-6 text-white" />
                            </div>
                        </div>
                        <div className="flex items-center">
                            <span className="mr-2">Sales Order</span>
                            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                                <IoCart className="h-6 w-6 text-white" />
                            </div>
                        </div>
                        <div className="flex items-center">
                            <span className="mr-2">Purchase Order</span>
                            <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                                <BsFillBagCheckFill className="h-6 w-6 text-white" />
                            </div>
                        </div>
                        <div className="flex items-center">
                            <span className="mr-2">Invoice</span>
                            <div className="w-12 h-12 bg-sky-500 rounded-full flex items-center justify-center">
                                <FaFileInvoiceDollar className="h-6 w-6 text-white" />
                            </div>
                        </div>
                        <div className="flex items-center">
                            <span className="mr-2">Bill</span>
                            <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
                                <IoIosPaper className="h-6 w-6 text-white" />
                            </div>
                        </div>
                        {/* Add more icons and labels as needed */}
                    </div>
                )}
                <button
                    className="bg-blue-500 text-white rounded-full p-4 flex items-center justify-center"
                    onClick={toggleButton}
                    aria-label={isToggled ? 'Close menu' : 'Open menu'}
                >
                    {isToggled ? <AiOutlineClose className="h-6 w-6" /> : <AiOutlinePlus className="h-6 w-6" />}
                </button>
            </div>
        </>
    );
};

export default Dashboard;
