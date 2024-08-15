import React, { useState , useEffect} from "react";
import Nav from "../Nav";
import { BsQrCodeScan } from "react-icons/bs";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import QrScanner from 'react-qr-scanner';

function AddItemForm() {
  const [formData, setFormData] = useState({
    itemType: "",
    itemName: "",
    sku: "",
    quantity: "",
    unit: "",
    sellingPrice: "",
    stock: "",
    category: "",
    image: null,
  });


  const [showScanner, setShowScanner] = useState(false);
  const [units, setUnits] = useState([]);


  useEffect(() => {
    const fetchUnits = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/units');
        if (!response.ok) {
          throw new Error('Failed to fetch units');
        }
        const data = await response.json();
        setUnits(data.units);
      } catch (error) {
        console.error('Error fetching units:', error.message);
      }
    };
    
    fetchUnits();
  }, []);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleImageChange = (e) => {
    setFormData({
      ...formData,
      image: URL.createObjectURL(e.target.files[0])
    });
  };

  const handleScan = (data) => {

    if (data) {
      setFormData({
        ...formData,
        sku: data.text
      });
      setShowScanner(false); // Close scanner after successful scan
      toast.success('QR code scanned successfully');
    }
  };

  const handleError = (err) => {
    console.error(err);
    toast.error('Failed to scan QR code');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/items', {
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
        itemType: "",
        itemName: "",
        sku: "",
        quantity: "",
        unit: "",
        sellingPrice: "",
        stock: "",
        category: "",
        image: null,
      });
      toast.success('Item added successfully'); // Show toast notification
    } catch (error) {
      console.error('Error adding item:', error);
      toast.error('Failed to add item. Please try again later.');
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

            <div className="space-y-4 md:flex md:justify-between md:items-center">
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
                      checked={formData.itemType === 'goods'}
                      onChange={handleChange}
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
                      checked={formData.itemType === 'services'}
                      onChange={handleChange}
                    />
                    <label htmlFor="itemTypeServices">Services</label>
                  </div>
                </div>
              </div>

              <div className="md:flex-1">
                <label htmlFor="image" className="block text-lg">Photo</label>
                <div className="relative w-full h-32 mb-4">
                  <input
                    type="file"
                    id="image"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="absolute top-0 left-0 w-full h-full opacity-0"
                  />
                  <div className="border border-gray-400 w-full h-full flex justify-center items-center">
                    {formData.image ? (
                      <img src={formData.image} alt="Selected item" className="max-w-full max-h-full" />
                    ) : (
                      <span className="text-gray-400">Select Image</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="itemName" className="block text-lg">Item Name*</label>
              <input
                type="text"
                id="itemName"
                name="itemName"
                placeholder="Item Name"
                className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                value={formData.itemName}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label htmlFor="sku" className="block text-lg">SKU*</label>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  id="sku"
                  name="sku"
                  placeholder="SKU"
                  className="border-b-2 w-full border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                  value={formData.sku}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="flex items-center bg-white p-2 hover:border hover:border-blue-500 "
                  onClick={() => setShowScanner(!showScanner)}
                >
                  <BsQrCodeScan className="mr-2 text-xl text-center" />
                </button>
              </div>
            </div>

            {showScanner && (
              <div className="mt-4 relative">
                <QrScanner
                  delay={300}
                  onError={handleError}
                  onScan={handleScan}
                  style={{ width: '100%' }}
                />
                <div className="absolute top-0 left-0 w-full h-full border border-red-500">
                  <div className="relative w-full h-full">
                    <div className="absolute w-full h-1 bg-red-500 animate-scan-line"></div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 md:space-x-4">
              <div className="flex-1">
                <label htmlFor="quantity" className="block text-lg">Quantity*</label>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  placeholder="Quantity"
                  className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                />
              </div>


              <div className="flex-1">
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
            </div>


            <div>
              <label htmlFor="sellingPrice" className="block text-lg">Selling Price*</label>
              <input
                type="text"
                id="sellingPrice"
                name="sellingPrice"
                placeholder="Selling Price"
                className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                value={formData.sellingPrice}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label htmlFor="stock" className="block text-lg">Available Stock*</label>
              <input
                type="number"
                id="stock"
                name="stock"
                placeholder="Stock"
                className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                value={formData.stock}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label htmlFor="category" className="block text-lg">Category*</label>
              <select
                id="category"
                name="category"
                className="w-full border-b-2 border-sky-300 focus:border-blue-500 p-2 focus:outline-none"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select Category</option>
                <option value="Perfumes">Perfumes</option>
                <option value="Soaps">Soaps</option>
                <option value="Beauty Products">Beauty Products</option>
                <option value="Creams">Creams</option>
              </select>
            </div>

            <button type="submit" className="text-center w-full bg-blue-500 hover:bg-blue-700 p-2 text-white rounded-sm transition ease-in-out duration-300">Add Item</button>
          </div>
        </form>
      </div>
    </>
  );
}

export default AddItemForm;
