import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MdDelete } from "react-icons/md";
import Nav from '../Nav';
// import { Link } from 'react-router-dom';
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
        console.log('Attempting to delete item with ID:', _id);
        const confirmDel = window.confirm("Are You Sure You Want to Delete")
        if(confirmDel){
            try {
              const response = await fetch(`http://localhost:5000/api/items/${_id}`, {
                method: 'DELETE',
              });
              if (!response.ok) {
                throw new Error('Failed to delete item');
              }
              console.log('Item deleted:', _id);
              navigate('/inventory')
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
            <div className="p-8 bg-slate-300 min-h-screen">
                <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-8">
                    {!editing ? (
                        <>
                            <h1 className="text-3xl mb-4">{item.itemName}</h1>
                            <img src={item.image} alt={item.itemName} className="w-full h-64 object-cover mb-4" />
                            <p><strong>SKU:</strong> {item.sku}</p>
                            <p><strong>Quantity:</strong> {item.quantity} {item.unit}</p>
                            <p><strong>Selling Price:</strong> ₹{item.sellingPrice}</p>
                            <p><strong>Available Stock:</strong> {item.stock}</p>
                            <p><strong>Category:</strong> {item.category}</p>
                            <p><strong>Item Type:</strong> {item.itemType}</p>
                            <div className="mt-4 flex justify-center gap-4">
                                {/* <Link to='/inventory'> */}
                                <button className="bg-red-500 text-white px-4 py-2 rounded-md flex items-center" onClick={() => handleDelete(item._id)}>
                                    <MdDelete />
                                </button>
                                {/* </Link> */}
                                <button onClick={handleEditClick} className="bg-blue-500 text-white px-4 py-2 rounded-md">
                                    Edit Info
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2">Item Name:</label>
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
                                <label className="block text-gray-700 text-sm font-bold mb-2">Quantity:</label>
                                <input
                                    type="number"
                                    value={item.quantity}
                                    onChange={(e) => setItem({ ...item, quantity: e.target.value })}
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
                                <label className="block text-gray-700 text-sm font-bold mb-2">Selling Price:</label>
                                <input
                                    type="number"
                                    value={item.sellingPrice}
                                    onChange={(e) => setItem({ ...item, sellingPrice: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2">Available Stock:</label>
                                <input
                                    type="number"
                                    value={item.stock}
                                    onChange={(e) => setItem({ ...item, stock: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2">Category:</label>
                                <input
                                    type="text"
                                    value={item.category}
                                    onChange={(e) => setItem({ ...item, category: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2">Item Type:</label>
                                <input
                                    type="text"
                                    value={item.itemType}
                                    onChange={(e) => setItem({ ...item, itemType: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                />
                            </div>
                            <div className="flex justify-center">
                                <button
                                    onClick={handleSaveChanges}
                                    className="bg-green-500 text-white px-4 py-2 rounded-md mt-4"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
            <ToastContainer />
        </>
    );
};

export default ItemDetail;
