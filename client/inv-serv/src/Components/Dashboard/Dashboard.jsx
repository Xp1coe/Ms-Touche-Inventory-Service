import React, { useState, useEffect } from 'react';
import Nav from './Nav';
import { AiOutlinePlus, AiOutlineClose } from 'react-icons/ai';
import { FaUserAlt } from "react-icons/fa";
import { BsFillBagFill } from "react-icons/bs";
import { IoCart } from "react-icons/io5";
import { BsFillBagCheckFill } from "react-icons/bs";
import { FaFileInvoiceDollar } from "react-icons/fa6";
import { IoIosPaper } from "react-icons/io";
import { Link } from 'react-router-dom';
import { PiPackageFill } from "react-icons/pi";
import { FaTruckFast } from "react-icons/fa6";
import { PiBoxArrowUpFill } from "react-icons/pi";

const Dashboard = () => {
    const [isToggled, setIsToggled] = useState(false);
    const [inventoryTotal, setInventoryTotal] = useState(0);

    const toggleButton = () => {
        setIsToggled(prevState => !prevState);
    };

    useEffect(() => {
        const fetchInventoryData = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/items');
                if (!response.ok) {
                    throw new Error('Failed to fetch inventory data');
                }
                const data = await response.json();
                const total = data.reduce((sum, item) => sum + item.stock, 0);
                setInventoryTotal(total);
            } catch (error) {
                console.error('Error:', error.message);
            }
        };

        fetchInventoryData();
    }, []);

    return (
        <>
            <Nav />
            <div className='bg-slate-300 min-h-screen'>
                <br />
                <h1 className='font-serif font-bold text-center text-2xl'>Sales Activity</h1>
                <Link>
                    <div className="max-w-2xl mx-auto my-4 bg-white shadow-md rounded-lg overflow-hidden">
                        <div className="px-6 py-4">
                            <div className='flex gap-4 md:gap-10'>
                                <span className='border border-red-600 bg-red-600 p-[2px]'></span>
                                <PiPackageFill className='flex text-white bg-orange-600 text-6xl p-1 rounded-full items-center' />
                                <div className='block'>
                                    <h1 className='text-xl md:text-2xl font-semibold'>0</h1>
                                    <h1 className='font-bold'>Quantity to be Packed</h1>
                                </div>
                            </div>
                        </div>
                    </div>
                </Link>
                <Link>
                    <div className="max-w-2xl mx-auto my-4 bg-white shadow-md rounded-lg overflow-hidden">
                        <div className="px-6 py-4">
                            <div className='flex gap-4 md:gap-10'>
                                <span className='border border-blue-600 bg-blue-600 p-[2px]'></span>
                                <FaTruckFast className='flex text-white bg-blue-500 text-6xl p-1 rounded-full items-center' />
                                <div className='block'>
                                    <h1 className='text-xl md:text-2xl font-semibold'>0</h1>
                                    <h1 className='font-bold'>Packages To be Shipped</h1>
                                </div>
                            </div>
                        </div>
                    </div>
                </Link>
                <Link>
                    <div className="max-w-2xl mx-auto my-4 bg-white shadow-md rounded-lg overflow-hidden">
                        <div className="px-6 py-4">
                            <div className='flex gap-4 md:gap-10'>
                                <span className='border border-yellow-300 bg-yellow-300 p-[2px]'></span>
                                <PiBoxArrowUpFill className='flex text-white bg-yellow-400 text-6xl p-1 rounded-full items-center' />
                                <div className='block'>
                                    <h1 className='text-xl md:text-2xl font-semibold'>0</h1>
                                    <h1 className='font-bold'>Packages to be Delivered</h1>
                                </div>
                            </div>
                        </div>
                    </div>
                </Link>
                <Link>
                    <div className="max-w-2xl mx-auto my-4 bg-white shadow-md rounded-lg overflow-hidden">
                        <div className="px-6 py-4">
                            <div className='flex gap-4 md:gap-10'>
                                <span className='border border-emerald-500 bg-emerald-500 p-[2px]'></span>
                                <FaFileInvoiceDollar className='flex text-white bg-green-500 text-6xl p-1 rounded-full items-center' />
                                <div className='block'>
                                    <h1 className='text-xl md:text-2xl font-semibold'>0</h1>
                                    <h1 className='font-bold'>Quantity to be Invoiced</h1>
                                </div>
                            </div>
                        </div>
                    </div>
                </Link>

                <div className=''>
                    <h1 className='font-serif font-bold text-center text-2xl'>Inventory Summary</h1>
                    <p className='font-serif font-bold text-center text-lg'>(In Quantity)</p>
                </div>

                <Link to='/inventory'>
                    <div className="max-w-2xl mx-auto my-4 bg-white shadow-md rounded-lg overflow-hidden">
                        <div className="px-6 py-4 flex flex-col md:flex-row gap-4 md:gap-44">
                            <div className='flex gap-4 md:gap-10'>
                                <span className='border border-blue-500 bg-blue-500 p-[2px]'></span>
                                <div className='block'>
                                    <h1 className='font-bold'>In Hand</h1>
                                    <h1 className='text-xl md:text-2xl font-semibold'>{inventoryTotal}</h1>
                                </div>
                            </div>
                            <div className='flex gap-4 md:gap-10'>
                                <span className='border border-yellow-500 bg-yellow-500 p-[2px]'></span>
                                <div className='block'>
                                    <h1 className='font-bold'>To be received</h1>
                                    <h1 className='text-xl md:text-2xl font-semibold'>0</h1>
                                </div>
                            </div>
                        </div>
                    </div>
                </Link>

                <div className="fixed bottom-4 right-4 flex flex-col items-center space-y-4 ">
                    {isToggled && (
                        <div className="flex flex-col items-end space-y-2 mb-4">
                            <Link to="/customer">
                                <div className="flex items-center">
                                    <span className="mr-2 hidden md:block">Customer</span>
                                    <div className="w-12 h-12 bg-red-500 md:rounded-full rounded-lg flex px-12 md:px-0 items-center justify-center">
                                        <FaUserAlt className="h-6 w-6 text-white" />
                                        <span className='md:hidden text-white'>Customer</span>
                                    </div>
                                </div>
                            </Link>
                            <Link to='/additems'>
                                <div className="flex items-center">
                                    <span className="mr-2">Items</span>
                                    <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center">
                                        <BsFillBagFill className="h-6 w-6 text-white" />
                                    </div>
                                </div>
                            </Link>
                            <Link to='/salesorder'>
                                <div className="flex items-center">
                                    <span className="mr-2">Sales Order</span>
                                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                                        <IoCart className="h-6 w-6 text-white" />
                                    </div>
                                </div>
                            </Link> 
                            <Link to="/purchaseorder">
                            <div className="flex items-center">
                                <span className="mr-2">Purchase Order</span>
                                <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                                    <BsFillBagCheckFill className="h-6 w-6 text-white" />
                                </div>
                            </div>
                            </Link>
                            
                            <Link to='/invoice'>
                            <div className="flex items-center">
                                <span className="mr-2">Invoice</span>
                                <div className="w-12 h-12 bg-sky-500 rounded-full flex items-center justify-center">
                                    <FaFileInvoiceDollar className="h-6 w-6 text-white" />
                                </div>
                            </div>
                            </Link>
                            
                            <div className="flex items-center">
                                <span className="mr-2">Bill</span>
                                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
                                    <IoIosPaper className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>
                    )}
                    <button
                        className="bg-blue-500 text-white rounded-full p-4 flex items-center justify-center active:transition ease-in-out duration-700"
                        onClick={toggleButton}
                        aria-label={isToggled ? 'Close menu' : 'Open menu'}
                    >
                        {isToggled ? <AiOutlineClose className="h-6 w-6" /> : <AiOutlinePlus className="h-6 w-6" />}
                    </button>
                </div>
            </div>
        </>
    );
};

export default Dashboard;
