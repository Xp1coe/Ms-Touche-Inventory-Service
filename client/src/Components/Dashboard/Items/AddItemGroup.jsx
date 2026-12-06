import React, { useState } from "react";
import Nav from "../Nav";
import { BsQrCodeScan } from "react-icons/bs";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Scanner } from '@yudiel/react-qr-scanner';

function AddItemGroupForm() {
  const [formData, setFormData] = useState({
    groupName: "",
    description: "",
    unit: "",
    items: [{
      itemName: "",
      sku: "",
      costPrice: null,
      sellingPrice: null,
      stock: null,
    }],
  });
  const [showScanner, setShowScanner] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false); // Added loading state

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('itemName') || name.startsWith('sku') || name.startsWith('costPrice') || name.startsWith('sellingPrice') || name.startsWith('stock')) {
      const index = parseInt(name.split('_')[1], 10);
      setFormData((prevState) => {
        const newItems = [...prevState.items];
        newItems[index] = {
          ...newItems[index],
          [name.split('_')[0]]: value
        };
        return { ...prevState, items: newItems };
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleScan = ([code]) => {
    if (code?.rawValue) {
      setFormData((prevState) => {
        const newItems = [...prevState.items];
        newItems[currentIndex] = {
          ...newItems[currentIndex],
          sku: code.rawValue
        };
        return { ...prevState, items: newItems };
      });
      setShowScanner(false); // Close scanner after successful scan
      toast.success('QR code scanned successfully');
    }
  };

  const handleError = (err) => {
    console.error(err);
    toast.error('Failed to scan QR code');
  };

  const handleAddItem = () => {
    setFormData((prevState) => ({
      ...prevState,
      items: [...prevState.items, {
        itemName: "",
        sku: "",
        costPrice: null,
        sellingPrice: null,
        stock: null,
      }]
    }));
    setCurrentIndex(formData.items.length);
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // Set loading to true
    try {
      const response = await fetch('http://localhost:5000/api/itemgroup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      if (!response.ok) {
        throw new Error('Failed to add item');
      }
      // Reset form after successful submission
      setFormData({
        groupName: "goods",
        description: "",
        unit: "",
        items: [{
          itemName: "goods",
          sku: "",
          costPrice: null,
          sellingPrice: null,
          stock: null,
        }],
      });
      toast.success('Item added successfully'); // Show toast notification
    } catch (error) {
      console.error('Error adding item:', error);
      toast.error('Failed to add item. Please try again later.');
    } finally {
      setLoading(false); // Set loading to false
    }
  };

  return (
    <>
      <Nav />
      <ToastContainer />
      <div className="bg-slate-300 py-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="block mx-auto p-8 bg-white shadow-xl rounded-md md:max-w-2xl lg:max-w-3xl xl:max-w-4xl space-y-4">
            <h1 className="text-center text-3xl mb-6">Add Item</h1>

            <div>
              <label htmlFor="groupName" className="block text-lg">Group Name</label>
              <input
                type="text"
                id="groupName"
                name="groupName"
                placeholder="Group Name"
                className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                value={formData.groupName}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-lg">Description</label>
              <textarea
                id="description"
                name="description"
                placeholder="Description"
                className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="unit" className="block text-lg">Unit</label>
              <select
                id="unit"
                name="unit"
                className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                value={formData.unit}
                onChange={handleChange}
              >
                <option value="kg">Kilograms (kg)</option>
                <option value="g">Grams (g)</option>
                <option value="bundles of 10">Bundles of 10</option>
                <option value="bundles of 2">Bundles of 2</option>
                <option value="bundles of 5">Bundles of 5</option>
                <option value="Single Unit">Single</option>
              </select>
            </div>

            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr>
                  <th className="border border-gray-400 p-2">Item Name</th>
                  <th className="border border-gray-400 p-2">SKU</th>
                  <th className="border border-gray-400 p-2">Cost Price</th>
                  <th className="border border-gray-400 p-2">Selling Price</th>
                  <th className="border border-gray-400 p-2">Stock</th>
                  <th className="border border-gray-400 p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {formData.items.map((item, index) => (
                  <tr key={index}>
                    <td className="border border-gray-400 p-2">
                      <input
                        type="text"
                        name={`itemName_${index}`}
                        placeholder="Item Name"
                        className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                        value={item.itemName}
                        onChange={handleChange}
                        required
                      />
                    </td>
                    <td className="border border-gray-400 p-2">
                      <div className="flex items-center gap-3">
                        <input
                          type="text"
                          name={`sku_${index}`}
                          placeholder="SKU"
                          className="border-b-2 w-full border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                          value={item.sku}
                          onChange={handleChange}
                          required
                        />
                        <button
                          type="button"
                          className="flex items-center bg-white p-2 hover:border hover:border-blue-500"
                          onClick={() => {
                            setCurrentIndex(index);
                            setShowScanner(!showScanner);
                          }}
                        >
                          <BsQrCodeScan className="mr-2 text-xl text-center" />
                        </button>
                      </div>
                    </td>
                    <td className="border border-gray-400 p-2">
                      <input
                        type="number"
                        name={`costPrice_${index}`}
                        placeholder="Cost Price"
                        className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                        value={item.costPrice || ''}
                        onChange={handleChange}
                      />
                    </td>
                    <td className="border border-gray-400 p-2">
                      <input
                        type="number"
                        name={`sellingPrice_${index}`}
                        placeholder="Selling Price"
                        className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                        value={item.sellingPrice || ''}
                        onChange={handleChange}
                      />
                    </td>
                    <td className="border border-gray-400 p-2">
                      <input
                        type="number"
                        name={`stock_${index}`}
                        placeholder="Stock"
                        className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                        value={item.stock || ''}
                        onChange={handleChange}
                      />
                    </td>
                    <td className="border border-gray-400 p-2">
                      <button
                        type="button"
                        className="bg-red-500 text-white p-1 rounded-md hover:bg-red-600"
                        onClick={() => setFormData((prevState) => ({
                          ...prevState,
                          items: prevState.items.filter((_, i) => i !== index)
                        }))}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <button
              type="button"
              className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 mr-16"
              onClick={handleAddItem}
            >
              Add Another Item
            </button>

            {showScanner && (
              <div className="mt-4 relative">
                <Scanner
                  formats={['qr_code']}
                  scanDelay={300}
                  onError={handleError}
                  onScan={handleScan}
                />
                <div className="absolute top-0 left-0 w-full h-full border border-red-500">
                  <div className="relative w-full h-full">
                    <div className="absolute w-full h-1 bg-red-500 animate-scan-line"></div>
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              className={`bg-green-500 text-white p-2 rounded-md hover:bg-green-600 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              disabled={loading}
            >
              {loading ? 'Adding...' : 'Add Item'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default AddItemGroupForm;
