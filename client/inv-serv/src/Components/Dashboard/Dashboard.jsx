// import React, { useState, useEffect } from 'react';
// import Nav from './Nav';
// import { AiOutlinePlus, AiOutlineClose } from 'react-icons/ai';
// import { FaUserAlt } from "react-icons/fa";
// import { BsFillBagFill } from "react-icons/bs";
// import { IoCart } from "react-icons/io5";
// import { BsFillBagCheckFill } from "react-icons/bs";
// import { FaFileInvoiceDollar } from "react-icons/fa6";
// import { IoIosPaper } from "react-icons/io";
// import { Link } from 'react-router-dom';
// import { PiPackageFill } from "react-icons/pi";
// import { FaTruckFast } from "react-icons/fa6";
// import { PiBoxArrowUpFill } from "react-icons/pi";

// const Dashboard = () => {
//     const [isToggled, setIsToggled] = useState(false);
//     const [inventoryTotal, setInventoryTotal] = useState(0);

//     const toggleButton = () => {
//         setIsToggled(prevState => !prevState);
//     };

//     useEffect(() => {
//         const fetchInventoryData = async () => {
//             try {
//                 const response = await fetch('http://localhost:5000/api/items');
//                 if (!response.ok) {
//                     throw new Error('Failed to fetch inventory data');
//                 }
//                 const data = await response.json();
//                 const total = data.reduce((sum, item) => sum + item.stock, 0);
//                 setInventoryTotal(total);
//             } catch (error) {
//                 console.error('Error:', error.message);
//             }
//         };

//         fetchInventoryData();
//     }, []);

//     return (
//         <>
//             <Nav />
//             <div className='bg-slate-300 min-h-screen'>
//                 <br />
//                 <h1 className='font-serif font-bold text-center text-2xl'>Sales Activity</h1>
//                 <div className="max-w-2xl mx-auto my-4 bg-white shadow-md rounded-lg overflow-hidden">
//                     <div className="px-6 py-4">
//                         <div className='flex gap-4 md:gap-10'>
//                             <span className='border border-red-600 bg-red-600 p-[2px]'></span>
//                             <PiPackageFill className='flex text-white bg-orange-600 text-6xl p-1 rounded-full items-center' />
//                             <div className='block'>
//                                 <h1 className='text-xl md:text-2xl font-semibold'>0</h1>
//                                 <h1 className='font-bold'>Quantity to be Packed</h1>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//                 <div className="max-w-2xl mx-auto my-4 bg-white shadow-md rounded-lg overflow-hidden">
//                     <div className="px-6 py-4">
//                         <div className='flex gap-4 md:gap-10'>
//                             <span className='border border-blue-600 bg-blue-600 p-[2px]'></span>
//                             <FaTruckFast className='flex text-white bg-blue-500 text-6xl p-1 rounded-full items-center' />
//                             <div className='block'>
//                                 <h1 className='text-xl md:text-2xl font-semibold'>0</h1>
//                                 <h1 className='font-bold'>Packages To be Shipped</h1>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//                 <div className="max-w-2xl mx-auto my-4 bg-white shadow-md rounded-lg overflow-hidden">
//                     <div className="px-6 py-4">
//                         <div className='flex gap-4 md:gap-10'>
//                             <span className='border border-yellow-300 bg-yellow-300 p-[2px]'></span>
//                             <PiBoxArrowUpFill className='flex text-white bg-yellow-400 text-6xl p-1 rounded-full items-center' />
//                             <div className='block'>
//                                 <h1 className='text-xl md:text-2xl font-semibold'>0</h1>
//                                 <h1 className='font-bold'>Packages to be Delivered</h1>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//                 <div className="max-w-2xl mx-auto my-4 bg-white shadow-md rounded-lg overflow-hidden">
//                     <div className="px-6 py-4">
//                         <div className='flex gap-4 md:gap-10'>
//                             <span className='border border-emerald-500 bg-emerald-500 p-[2px]'></span>
//                             <FaFileInvoiceDollar className='flex text-white bg-green-500 text-6xl p-1 rounded-full items-center' />
//                             <div className='block'>
//                                 <h1 className='text-xl md:text-2xl font-semibold'>0</h1>
//                                 <h1 className='font-bold'>Quantity to be Invoiced</h1>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 <div className=''>
//                     <h1 className='font-serif font-bold text-center text-2xl'>Inventory Summary</h1>
//                     <p className='font-serif font-bold text-center text-lg'>(In Quantity)</p>
//                 </div>


//                 <div className="max-w-2xl mx-auto my-4 bg-white shadow-md rounded-lg overflow-hidden">
//                     <Link to='/inventory'>
//                         <div className="px-6 py-4 flex flex-col md:flex-row gap-4 md:gap-44">
//                             <div className='flex gap-4 md:gap-10'>
//                                 <span className='border border-blue-500 bg-blue-500 p-[2px]'></span>
//                                 <div className='block'>
//                                     <h1 className='font-bold'>In Hand</h1>
//                                     <h1 className='text-xl md:text-2xl font-semibold'>{inventoryTotal}</h1>
//                                 </div>
//                             </div>
//                             <div className='flex gap-4 md:gap-10'>
//                                 <span className='border border-yellow-500 bg-yellow-500 p-[2px]'></span>
//                                 <div className='block'>
//                                     <h1 className='font-bold'>To be received</h1>
//                                     <h1 className='text-xl md:text-2xl font-semibold'>0</h1>
//                                 </div>
//                             </div>
//                         </div>
//                     </Link>
//                 </div>


//                 <div className="fixed bottom-4 right-4 flex flex-col items-center space-y-4 ">
//                     {isToggled && (
//                         <div className="flex flex-col items-end space-y-2 mb-4">
//                             <Link to="/customer">
//                                 <div className="flex items-center">
//                                     <span className="mr-2 hidden md:block">Customer</span>
//                                     <div className="w-12 h-12 bg-red-500 md:rounded-full rounded-lg flex px-12 md:px-0 items-center justify-center">
//                                         <FaUserAlt className="h-6 w-6 text-white" />
//                                         <span className='md:hidden text-white'>Customer</span>
//                                     </div>
//                                 </div>
//                             </Link>
//                             <Link to='/additems'>
//                                 <div className="flex items-center">
//                                     <span className="mr-2">Items</span>
//                                     <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center">
//                                         <BsFillBagFill className="h-6 w-6 text-white" />
//                                     </div>
//                                 </div>
//                             </Link>
//                             <Link to='/salesorder'>
//                                 <div className="flex items-center">
//                                     <span className="mr-2">Sales Order</span>
//                                     <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
//                                         <IoCart className="h-6 w-6 text-white" />
//                                     </div>
//                                 </div>
//                             </Link>
//                             <Link to="/purchaseorder">
//                                 <div className="flex items-center">
//                                     <span className="mr-2">Purchase Order</span>
//                                     <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
//                                         <BsFillBagCheckFill className="h-6 w-6 text-white" />
//                                     </div>
//                                 </div>
//                             </Link>

//                             <Link to='/invoice'>
//                                 <div className="flex items-center">
//                                     <span className="mr-2">Invoice</span>
//                                     <div className="w-12 h-12 bg-sky-500 rounded-full flex items-center justify-center">
//                                         <FaFileInvoiceDollar className="h-6 w-6 text-white" />
//                                     </div>
//                                 </div>
//                             </Link>

//                             <div className="flex items-center">
//                                 <span className="mr-2">Bill</span>
//                                 <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
//                                     <IoIosPaper className="h-6 w-6 text-white" />
//                                 </div>
//                             </div>
//                         </div>
//                     )}
//                     <button
//                         className="bg-blue-500 text-white rounded-full p-4 flex items-center justify-center active:transition ease-in-out duration-700"
//                         onClick={toggleButton}
//                         aria-label={isToggled ? 'Close menu' : 'Open menu'}
//                     >
//                         {isToggled ? <AiOutlineClose className="h-6 w-6" /> : <AiOutlinePlus className="h-6 w-6" />}
//                     </button>
//                 </div>
//             </div>
//         </>
//     );
// };

// export default Dashboard;

import React, { useState, useEffect } from 'react';
import { Typography, Paper, Box, Container, Grid, Fab, Tooltip, Badge } from '@mui/material';
import { Add as AddIcon, Close as CloseIcon, Inventory2 as InventoryIcon, LocalShipping as ShippingIcon, LocalOffer as OfferIcon, Receipt as ReceiptIcon, ShoppingCart as ShoppingCartIcon } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import Nav from './Nav';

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
            <Box sx={{ bgcolor: 'background.paper', minHeight: '100vh', py: 4 }}>
                <Container maxWidth="md">
                    <Typography variant="h4" gutterBottom align="center" color="primary">
                        Sales Activity
                    </Typography>

                    <Grid container spacing={3}>
                        {/* Cards for Sales Activities */}
                        <Grid item xs={12} sm={6}>
                            <Paper elevation={3} sx={{ p: 2, display: 'flex', alignItems: 'center', borderRadius: '20px' }}>
                                <Badge color="secondary" variant="dot" overlap="circular">
                                    <InventoryIcon fontSize="large" color="error" />
                                </Badge>
                                <Box ml={2}>
                                    <Typography variant="h6">Quantity to be Packed</Typography>
                                    <Typography variant="h4">0</Typography>
                                </Box>
                            </Paper>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <Paper elevation={3} sx={{ p: 2, display: 'flex', alignItems: 'center', borderRadius: '20px' }}>
                                <Badge color="secondary" variant="dot" overlap="circular">
                                    <ShippingIcon fontSize="large" color="primary" />
                                </Badge>
                                <Box ml={2}>
                                    <Typography variant="h6">Packages To be Shipped</Typography>
                                    <Typography variant="h4">0</Typography>
                                </Box>
                            </Paper>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <Paper elevation={3} sx={{ p: 2, display: 'flex', alignItems: 'center', borderRadius: '20px' }}>
                                <Badge color="secondary" variant="dot" overlap="circular">
                                    <OfferIcon fontSize="large" color="warning" />
                                </Badge>
                                <Box ml={2}>
                                    <Typography variant="h6">Packages to be Delivered</Typography>
                                    <Typography variant="h4">0</Typography>
                                </Box>
                            </Paper>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <Paper elevation={3} sx={{ p: 2, display: 'flex', alignItems: 'center', borderRadius: '20px' }}>
                                <Badge color="secondary" variant="dot" overlap="circular">
                                    <ReceiptIcon fontSize="large" color="success" />
                                </Badge>
                                <Box ml={2}>
                                    <Typography variant="h6">Quantity to be Invoiced</Typography>
                                    <Typography variant="h4">0</Typography>
                                </Box>
                            </Paper>
                        </Grid>
                    </Grid>

                    <Box mt={4} textAlign="center">
                        <Typography variant="h4" gutterBottom color="primary">
                            Inventory Summary
                        </Typography>
                        <Typography variant="subtitle1">(In Quantity)</Typography>
                    </Box>

                    <Paper elevation={3} sx={{ p: 2, mt: 2, borderRadius: '20px' }}>
                        <Link to='/inventory/items' style={{ textDecoration: 'none', color: 'inherit' }}>
                            <Box display="flex" justifyContent="space-between" alignItems="center">
                                <Box display="flex" alignItems="center">
                                    <Badge color="secondary" variant="dot" overlap="circular">
                                        <InventoryIcon fontSize="large" color="primary" />
                                    </Badge>
                                    <Box ml={2}>
                                        <Typography variant="h6">In Hand</Typography>
                                        <Typography variant="h4">{inventoryTotal}</Typography>
                                    </Box>
                                </Box>
                                <Box display="flex" alignItems="center">
                                    <Badge color="secondary" variant="dot" overlap="circular">
                                        <ShoppingCartIcon fontSize="large" color="warning" />
                                    </Badge>
                                    <Box ml={2}>
                                        <Typography variant="h6">To be received</Typography>
                                        <Typography variant="h4">0</Typography>
                                    </Box>
                                </Box>
                            </Box>
                        </Link>
                    </Paper>
                </Container>

                <Tooltip title={isToggled ? 'Close Menu' : 'Open Menu'} placement="left">
                    <Fab
                        color="primary"
                        aria-label={isToggled ? 'Close' : 'Add'}
                        sx={{ position: 'fixed', bottom: 16, right: 16 }}
                        onClick={toggleButton}
                    >
                        {isToggled ? <CloseIcon /> : <AddIcon />}
                    </Fab>
                </Tooltip>

                {isToggled && (
                    <Box position="fixed" bottom={80} right={16} display="flex" flexDirection="column" alignItems="flex-end">
                        <Tooltip title="Customer" placement="left">
                            <Fab color="error" sx={{ mb: 2 }}>
                                <Link to="/customer" style={{ color: 'white' }}>
                                    <ShoppingCartIcon />
                                </Link>
                            </Fab>
                        </Tooltip>
                        <Tooltip title="Items" placement="left">
                            <Fab color="success" sx={{ mb: 2 }}>
                                <Link to="/additems" style={{ color: 'white' }}>
                                    <InventoryIcon />
                                </Link>
                            </Fab>
                        </Tooltip>
                        <Tooltip title="Sales Order" placement="left">
                            <Fab color="primary" sx={{ mb: 2 }}>
                                <Link to="/salesorder" style={{ color: 'white' }}>
                                    <ShoppingCartIcon />
                                </Link>
                            </Fab>
                        </Tooltip>
                        <Tooltip title="Purchase Order" placement="left">
                            <Fab color="warning" sx={{ mb: 2 }}>
                                <Link to="/purchaseorder" style={{ color: 'white' }}>
                                    <ReceiptIcon />
                                </Link>
                            </Fab>
                        </Tooltip>
                        <Tooltip title="Invoice" placement="left">
                            <Fab color="info" sx={{ mb: 2 }}>
                                <Link to="/invoice" style={{ color: 'white' }}>
                                    <ReceiptIcon />
                                </Link>
                            </Fab>
                        </Tooltip>
                    </Box>
                )}
            </Box>
        </>
    );
};

export default Dashboard;
