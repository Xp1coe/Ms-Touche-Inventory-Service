// import React, { useState, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { MdDelete } from "react-icons/md";
// import Nav from '../Nav';
// // import { Link } from 'react-router-dom';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// const ItemDetail = () => {
//     const { id } = useParams();
//     const [item, setItem] = useState(null);
//     const navigate = useNavigate();
//     const [loading, setLoading] = useState(true);
//     const [editing, setEditing] = useState(false);

//     useEffect(() => {
//         const fetchItemDetail = async () => {
//             try {
//                 const response = await fetch(`http://localhost:5000/api/items/${id}`);
//                 if (!response.ok) {
//                     throw new Error('Failed to fetch item details');
//                 }
//                 const data = await response.json();
//                 setItem(data);
//                 setLoading(false);
//             } catch (error) {
//                 console.error('Error:', error.message);
//                 setLoading(false);
//             }
//         };

//         fetchItemDetail();
//     }, [id]);

//     const handleEditClick = () => {
//         setEditing(!editing);
//     };

//     const handleDelete = async (_id) => {
//         console.log('Attempting to delete item with ID:', _id);
//         const confirmDel = window.confirm("Are You Sure You Want to Delete")
//         if(confirmDel){
//             try {
//               const response = await fetch(`http://localhost:5000/api/items/${_id}`, {
//                 method: 'DELETE',
//               });
//               if (!response.ok) {
//                 throw new Error('Failed to delete item');
//               }
//               console.log('Item deleted:', _id);
//               navigate('/inventory')
//             } catch (error) {
//               console.error('Error:', error.message);
//             }
//         }
//       };

//     const handleSaveChanges = async () => {
//         try {
//             const response = await fetch(`http://localhost:5000/api/items/${id}`, {
//                 method: 'PUT',
//                 headers: {
//                     'Content-Type': 'application/json'
//                 },
//                 body: JSON.stringify(item)
//             });
//             if (!response.ok) {
//                 throw new Error('Failed to update item');
//             }
//             const updatedItem = await response.json();
//             setItem(updatedItem);
//             setEditing(false);
//             toast.success('Changes saved successfully!');
//         } catch (error) {
//             console.error('Error:', error.message);
//         }
//     };

//     if (loading) {
//         return (
//             <>
//                 <Nav />
//                 <div className="p-8 bg-slate-300 min-h-screen">
//                     <h1 className="text-3xl mb-4 text-center">Loading...</h1>
//                 </div>
//             </>
//         );
//     }

//     if (!item) {
//         return (
//             <>
//                 <Nav />
//                 <div className="p-8 bg-slate-300 min-h-screen">
//                     <h1 className="text-3xl mb-4 text-center">Item not found</h1>
//                 </div>
//             </>
//         );
//     }

//     return (
//         <>
//             <Nav />
//             <div className="p-8 bg-slate-300 min-h-screen">
//                 <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-8">
//                     {!editing ? (
//                         <>
//                             <h1 className="text-3xl mb-4">{item.itemName}</h1>
//                             <img src={item.image} alt={item.itemName} className="w-full h-64 object-cover mb-4" />
//                             <p><strong>SKU:</strong> {item.sku}</p>
//                             <p><strong>Quantity:</strong> {item.quantity} {item.unit}</p>
//                             <p><strong>Selling Price:</strong> ₹{item.sellingPrice}</p>
//                             <p><strong>Available Stock:</strong> {item.stock}</p>
//                             <p><strong>Category:</strong> {item.category}</p>
//                             <p><strong>Item Type:</strong> {item.itemType}</p>
//                             <div className="mt-4 flex justify-center gap-4">
//                                 {/* <Link to='/inventory'> */}
//                                 <button className="bg-red-500 text-white px-4 py-2 rounded-md flex items-center" onClick={() => handleDelete(item._id)}>
//                                     <MdDelete />
//                                 </button>
//                                 {/* </Link> */}
//                                 <button onClick={handleEditClick} className="bg-blue-500 text-white px-4 py-2 rounded-md">
//                                     Edit Info
//                                 </button>
//                             </div>
//                         </>
//                     ) : (
//                         <>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700 text-sm font-bold mb-2">Item Name:</label>
//                                 <input
//                                     type="text"
//                                     value={item.itemName}
//                                     onChange={(e) => setItem({ ...item, itemName: e.target.value })}
//                                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700 text-sm font-bold mb-2">SKU:</label>
//                                 <input
//                                     type="text"
//                                     value={item.sku}
//                                     onChange={(e) => setItem({ ...item, sku: e.target.value })}
//                                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700 text-sm font-bold mb-2">Quantity:</label>
//                                 <input
//                                     type="number"
//                                     value={item.quantity}
//                                     onChange={(e) => setItem({ ...item, quantity: e.target.value })}
//                                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700 text-sm font-bold mb-2">Unit:</label>
//                                 <input
//                                     type="text"
//                                     value={item.unit}
//                                     onChange={(e) => setItem({ ...item, unit: e.target.value })}
//                                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700 text-sm font-bold mb-2">Selling Price:</label>
//                                 <input
//                                     type="number"
//                                     value={item.sellingPrice}
//                                     onChange={(e) => setItem({ ...item, sellingPrice: e.target.value })}
//                                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700 text-sm font-bold mb-2">Available Stock:</label>
//                                 <input
//                                     type="number"
//                                     value={item.stock}
//                                     onChange={(e) => setItem({ ...item, stock: e.target.value })}
//                                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700 text-sm font-bold mb-2">Category:</label>
//                                 <input
//                                     type="text"
//                                     value={item.category}
//                                     onChange={(e) => setItem({ ...item, category: e.target.value })}
//                                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
//                                 />
//                             </div>
//                             <div className="mb-4">
//                                 <label className="block text-gray-700 text-sm font-bold mb-2">Item Type:</label>
//                                 <input
//                                     type="text"
//                                     value={item.itemType}
//                                     onChange={(e) => setItem({ ...item, itemType: e.target.value })}
//                                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
//                                 />
//                             </div>
//                             <div className="flex justify-center">
//                                 <button
//                                     onClick={handleSaveChanges}
//                                     className="bg-green-500 text-white px-4 py-2 rounded-md mt-4"
//                                 >
//                                     Save Changes
//                                 </button>
//                             </div>
//                         </>
//                     )}
//                 </div>
//             </div>
//             <ToastContainer />
//         </>
//     );
// };

// export default ItemDetail;

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MdDelete } from "react-icons/md";
import Nav from '../Nav';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ItemDetail = () => {
    const { id } = useParams();
    const [item, setItem] = useState(null);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);

    useEffect(() => {
        const fetchItemDetail = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/items/${id}`);
                if (!response.ok) {
                    throw new Error('Failed to fetch item details');
                }
                const data = await response.json();
                setItem(data);
                setLoading(false);
            } catch (error) {
                console.error('Error:', error.message);
                setLoading(false);
            }
        };

        fetchItemDetail();
    }, [id]);

    const handleEditClick = () => {
        setEditing(!editing);
    };

    const handleDelete = async (_id) => {
        const confirmDel = window.confirm("Are You Sure You Want to Delete");
        if (confirmDel) {
            try {
                const response = await fetch(`http://localhost:5000/api/items/${_id}`, {
                    method: 'DELETE',
                });
                if (!response.ok) {
                    throw new Error('Failed to delete item');
                }
                navigate('/inventory');
            } catch (error) {
                console.error('Error:', error.message);
            }
        }
    };

    const handleSaveChanges = async () => {
        try {
            const response = await fetch(`http://localhost:5000/api/items/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(item)
            });
            if (!response.ok) {
                throw new Error('Failed to update item');
            }
            const updatedItem = await response.json();
            setItem(updatedItem);
            setEditing(false);
            toast.success('Changes saved successfully!');
        } catch (error) {
            console.error('Error:', error.message);
        }
    };

    if (loading) {
        return (
            <>
                <Nav />
                <div className="p-8 bg-slate-300 min-h-screen">
                    <h1 className="text-3xl mb-4 text-center">Loading...</h1>
                </div>
            </>
        );
    }

    if (!item) {
        return (
            <>
                <Nav />
                <div className="p-8 bg-slate-300 min-h-screen">
                    <h1 className="text-3xl mb-4 text-center">Item not found</h1>
                </div>
            </>
        );
    }

    return (
        <>
            <Nav />
            <div className="p-8 bg-slate-300 min-h-screen flex justify-center">
                <div className="bg-white rounded-lg shadow-md p-8 flex gap-8 max-w-4xl">
                    {/* Left Side - Item Details */}
                    <div className="w-2/3 flex-row">
                        <h1 className="text-3xl mb-4">{item.itemName}</h1>
                        {!editing ? (
                            <>
                                <p><strong>Item Type:</strong> {item.itemType}</p>
                                <p><strong>Inventory Items:</strong> {item.itemName}</p>
                                <p><strong>SKU:</strong> {item.sku}</p>
                                <p><strong>Unit:</strong> {item.unit}</p>
                                <p><strong>Category:</strong> {item.category}</p>
                                
                                <h2 className="text-2xl mt-6 mb-2">Purchase Information</h2>
                                <p><strong>Cost Price:</strong> ₹110.00</p>
                                <p><strong>Purchase Account:</strong> Cost of Goods Sold</p>

                                <h2 className="text-2xl mt-6 mb-2">Sales Information</h2>
                                <p><strong>Selling Price:</strong>₹{item.sellingPrice}</p>
                                <p><strong>Sales Account:</strong> Sales</p>

                                <div className="mt-4 flex justify-start gap-4">
                                    <button className="bg-red-500 text-white px-4 py-2 rounded-md flex items-center" onClick={() => handleDelete(item._id)}>
                                        <MdDelete />
                                    </button>
                                    <button onClick={handleEditClick} className="bg-blue-500 text-white px-4 py-2 rounded-md">
                                        Edit Info
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="mb-4">
                                    {/* <label className="block text-gray-700 text-sm font-bold mb-2">Item Type:</label>
                                    <input
                                        type="text"
                                        value={item.itemType}
                                        onChange={(e) => setItem({ ...item, itemType: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                    /> */}
                                    <div className="md:flex-1">
                                    <label htmlFor="itemType" className="block text-lg">Item Type</label>
                                    <div className="flex items-center space-x-4 mb-6">
                                    <div className="flex items-center">
                                        <input
                                        type="radio"
                                        value="goods"
                                        id="itemTypeGoods"
                                        name="itemType"
                                        className="mr-2"
                                        checked={item.itemType === 'goods'}
                                        onChange={(e) => setItem({ ...item, itemType: e.target.value })}
                                        />
                                        <label htmlFor="itemTypeGoods">Goods</label>
                                    </div>
                                    <div className="flex items-center">
                                        <input
                                        type="radio"
                                        value="services"
                                        id="itemTypeServices"
                                        name="itemType"
                                        className="mr-2"
                                        checked={item.itemType === 'services'}
                                        onChange={(e) => setItem({ ...item, itemType: e.target.value })}
                                        />
                                        <label htmlFor="itemTypeServices">Services</label>
                                    </div>
                                    </div>
                                </div>
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2">Inventory Items:</label>
                                    <input
                                        type="text"
                                        value={item.itemName}
                                        onChange={(e) => setItem({ ...item, itemName: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2">SKU:</label>
                                    <input
                                        type="text"
                                        value={item.sku}
                                        onChange={(e) => setItem({ ...item, sku: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2">Unit:</label>
                                    <input
                                        type="text"
                                        value={item.unit}
                                        onChange={(e) => setItem({ ...item, unit: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2">Cost Price:</label>
                                    <input
                                        type="number"
                                        value={item.costPrice}
                                        onChange={(e) => setItem({ ...item, costPrice: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2">Purchase Account:</label>
                                    <input
                                        type="text"
                                        value={item.purchaseAccount}
                                        onChange={(e) => setItem({ ...item, purchaseAccount: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2">Selling Price:</label>
                                    <input
                                        type="number"
                                        value={item.sellingPrice}
                                        onChange={(e) => setItem({ ...item, sellingPrice: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2">Sales Account:</label>
                                    <input
                                        type="text"
                                        value={item.salesAccount}
                                        onChange={(e) => setItem({ ...item, salesAccount: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                                <div className="flex justify-start gap-4">
                                    <button
                                        onClick={handleSaveChanges}
                                        className="bg-green-500 text-white px-4 py-2 rounded-md mt-4"
                                    >
                                        Save Changes
                                    </button>
                                    <button
                                        onClick={handleEditClick}
                                        className="bg-gray-500 text-white px-4 py-2 rounded-md mt-4"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Right Side - Item Image */}
                    <div className="w-1/3 h-full flex justify-center items-top mt-16">
                        <img
                            src={item.image}
                            alt={item.itemName}
                            className="w-full h-1/2 object-cover rounded-lg"
                        />
                    </div>
                </div>
            </div>
            <ToastContainer />
        </>
    );
};

export default ItemDetail;
