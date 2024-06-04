import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Nav from '../Nav';

const ItemDetail = () => {
    const { id } = useParams();
    const [item, setItem] = useState(null);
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

    const handleSaveChanges = () => {
        // Logic to save changes to the item data
        // You can make an API call to update the item in the backend here
        // After saving changes, setEditing(false) to exit editing mode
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
                            <button onClick={handleEditClick} className="bg-blue-500 text-white px-4 py-2 rounded-md mt-4 inline-block">
                                Edit Info
                            </button>
                        </>
                    ) : (
                        <>
                            {/* Render edit form here */}
                            {/* Example: */}
                            <input
                                type="text"
                                value={item.itemName}
                                onChange={(e) => setItem({ ...item, itemName: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-blue-500"
                            />
                            {/* Other fields */}
                            <input
                                type="text"
                                value={item.sku}
                                onChange={(e) => setItem({ ...item, sku: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-blue-500"
                            />
                            <input
                                type="number"
                                value={item.quantity}
                                onChange={(e) => setItem({ ...item, quantity: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-blue-500"
                            />
                            {/* Add similar input fields for other item properties */}

                            <button
                                onClick={handleSaveChanges}
                                className="bg-green-500 text-white px-4 py-2 rounded-md mt-4 inline-block"
                            >
                                Save Changes
                            </button>
                        </>

                    )}
                </div>
            </div>
        </>
    );
};

export default ItemDetail;
