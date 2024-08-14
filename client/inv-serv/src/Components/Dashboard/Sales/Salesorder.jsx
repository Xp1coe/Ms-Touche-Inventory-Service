import React, { useRef, useState, useEffect } from 'react';
import LoadingBar from 'react-top-loading-bar';
import Nav from '../Nav';
import { FiTrash2, FiPlus } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { IoMdSettings } from "react-icons/io";
import { MdShoppingCart } from "react-icons/md";
import { BsQrCodeScan } from "react-icons/bs";
import { ToastContainer, toast } from 'react-toastify';
// import Item from '../../../../../../server/Models/Items';

const Salesorder = () => {
  const loadingBarRef = useRef(null);
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [formData, setFormData] = useState({
    customerName: "",
    salesOrderRef: '',
    salesOrderDate: '',
    expectedShipmentDate: '',
    paymentTerms: '', // Initialize paymentTerms state
    deliveryMethod: '',
    salesPerson: '',
    items: [{ itemName: '', quantity: 1 }]
  });

  const [customerSuggestions, setCustomerSuggestions] = useState([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [showNoSuggestionsMessage, setShowNoSuggestionsMessage] = useState(false); // State to control visibility of "No suggestions found" message
  const [existingFields, setExistingFields] = useState([]); //state to fetch payment terms
  const [itemSuggestions, setItemSuggestions] = useState([]);
  const [loadingItemSuggestions, setLoadingItemSuggestions] = useState(false);
  const [activeItemIndex, setActiveItemIndex] = useState(null); // Track the index of the item being edited
  const [deliveryMethods, setDeliveryMethods] = useState([]); //Fetch delivery methods
  const [salesPersonSuggestions, setSalesPersonSuggestions] = useState([]); 
  const [loadingSalesPersonSuggestions, setLoadingSalesPersonSuggestions] = useState(false);
  const [showNoSalesPersonSuggestionsMessage, setShowNoSalesPersonSuggestionsMessage] = useState(false);
  


  useEffect(() => {
    if (loadingComplete) {
      loadingBarRef.current && loadingBarRef.current.complete();
    }
  }, [loadingComplete]);


  useEffect(() => {
    loadingBarRef.current && loadingBarRef.current.continuousStart();
    setTimeout(() => {
      setLoadingComplete(true);
    }, 2000);
  }, []);


  const handleChange = async (e) => {
    const { name, value } = e.target;
    console.log("Input Changed:", name, value); // Debugging input change
    String(value);
    setFormData({
      ...formData,        // Review
      [name]: value,
    });

    // Fetch customer suggestions based on input value
    if (name === 'customerName' && value.trim() !== '') {
      try {
        setLoadingSuggestions(true);
        const encodedQuery = encodeURIComponent(value);
        const response = await fetch(`http://localhost:5000/api/customers/suggestions?query=${encodedQuery}`);
        if (!response.ok) {
          throw new Error('Failed to fetch customer suggestions');
        }
        console.log();
        
        const data = await response.json();

        console.log("API Response:", data); // Debugging API response

        
         // Check if the data structure matches the expected format
          if (!Array.isArray(data)) {
            throw new Error('Unexpected response format, expected an array of customers');
          }


        // Filter customer suggestions based on similarity to input value
        const filteredSuggestions = data.filter(customer => {
          const customerName = customer.customerDisplayName || ''; // Default to empty string if undefined
        const inputValue = value.toLowerCase();
        return customerName.toLowerCase().includes(inputValue);
        });

        setCustomerSuggestions(filteredSuggestions);
        setShowNoSuggestionsMessage(filteredSuggestions.length === 0); // Show "No suggestions found" message based on suggestions length
      } catch (error) {
        console.error('Error fetching customer suggestions:', error);
        setCustomerSuggestions([]);
      } finally {
        setLoadingSuggestions(false);
      }
    } else {
      setCustomerSuggestions([]);
      setShowNoSuggestionsMessage(false); // Reset "No suggestions found" message visibility
    }
        
  };

  

  useEffect(() => {
    // Fetch existing payment terms when component mounts
    fetchExistingPaymentTerms();
  }, []);

  //Fetch existing payment terms in sales order
  const fetchExistingPaymentTerms = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/settings');
      if (!response.ok) {
        throw new Error('Failed to fetch existing payment terms');
      }
      const data = await response.json();
      const existingFields = data.additionalFields || [];
      // Optionally, you can log the existing payment terms
      console.log('Existing Payment Terms:', existingFields);
      // Set the existing payment terms to state
      setExistingFields(existingFields);
    } catch (error) {
      console.error('Error fetching existing payment terms:', error.message);
    }
  };



  const generateOrderNumber = () => {
    const randomOrderNumber = `#SO${Math.floor(10000 + Math.random() * 90000)}`;
    setFormData({
      ...formData,
      salesOrderRef: randomOrderNumber,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/sales', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      toast.success('Sales order created successfully!');
      console.log('Form submitted:', formData);
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error('Failed to create sales order.');
    }
  };

  //  Item suggestions fetched from backend and updates suggestions state
  const fetchItemSuggestions = async (value) => {
    try {
      setLoadingItemSuggestions(true);
      const response = await fetch(`http://localhost:5000/api/items?query=${value}`);
      if (!response.ok) {
        throw new Error('Failed to fetch item suggestions');
      }
      const data = await response.json();

      const filteredSuggestions = data.filter(item =>
        item.itemName.toLowerCase().includes(value.toLowerCase())
      );

      setItemSuggestions(filteredSuggestions);
      setShowNoSuggestionsMessage(filteredSuggestions.length === 0);
    } catch (error) {
      console.error('Error fetching item suggestions:', error);
      setItemSuggestions([]);
    } finally {
      setLoadingItemSuggestions(false);
    }
  };

  const handleItemChange = (index, name, value) => {
    const updatedItems = [...formData.items];
    updatedItems[index] = { ...updatedItems[index], [name]: value };
    setFormData({ ...formData, items: updatedItems });
  
    if (name === 'itemName' && value.trim() !== '') {
      setActiveItemIndex(index); // Set the active item index
      fetchItemSuggestions(value);
    } else {
      setItemSuggestions([]);
      setShowNoSuggestionsMessage(false);
      setActiveItemIndex(null); // Reset the active item index
    }
  };
  


  const handleItemSuggestionClick = (itemName, index) => {
    console.log(`Selected Item: ${itemName} at index ${index}`);
    const updatedItems = [...formData.items];
    if (updatedItems[index]) {
      updatedItems[index].itemName = itemName;
      console.log("Before Update:", updatedItems);
      setFormData({ ...formData, items: updatedItems });
      console.log("After Update:", formData);
      setItemSuggestions([]);
      setShowNoSuggestionsMessage(false);
      setActiveItemIndex(null);
    } else {
      console.error(`Item at index ${index} not found.`);
    }
  };
  
  const addItemInput = () => {
    setFormData({
      ...formData,
      items: [
        ...formData.items,
        { itemName: '', quantity: 1 }
      ]
    });
  };
  
  const removeItemInput = (index) => {
    const updatedItems = formData.items.filter((_, i) => i !== index);         //Review
    
    setFormData({
      ...formData,
      items: updatedItems
    });
  };
  
  const handleBarcodeScan = (index) => {
    // Handle barcode scan logic here
    console.log(`Barcode scanned for item index: ${index}`);
  };
  
  const handleCustomerClick = (customerName) => {
    console.log("Customer Selected:", customerName); // Debugging selection

    setFormData({
      ...formData,
      customerName: customerName,
      paymentTerms: 'Due on Receipt' // Set default payment terms here or fetch from customer data
    });
    setCustomerSuggestions([]); // Clear customer suggestions after selection
    setShowNoSuggestionsMessage(false); // Hide "No suggestions found" message
  };
  

  //Fetch sales person 
  const fetchSalespersonSuggestions = async (value) => {
    try {
      setLoadingSalesPersonSuggestions(true);
      const encodedQuery = encodeURIComponent(value);
      const response = await fetch(`http://localhost:5000/api/salespersons?query=${encodedQuery}`);
      if (!response.ok) {
        throw new Error('Failed to fetch salesperson suggestions');
      }
      const data = await response.json();
  
      const filteredSuggestions = data.filter(salesperson =>
        salesperson.name.toLowerCase().includes(value.toLowerCase())
      );
  
      setSalesPersonSuggestions(filteredSuggestions);
      setShowNoSalesPersonSuggestionsMessage(filteredSuggestions.length === 0);
    } catch (error) {
      console.error('Error fetching salesperson suggestions:', error);
      setSalesPersonSuggestions([]);
    } finally {
      setLoadingSalesPersonSuggestions(false);
    }
  };

  const handleSalespersonChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  
    if (name === 'salespersonName' && value.trim() !== '') {
      fetchSalespersonSuggestions(value);
    } else {
      setSalesPersonSuggestions([]);
      setShowNoSalesPersonSuggestionsMessage(false);
    }
  };

  const handleSalespersonSuggestionClick = (name) => {
    console.log(`Selected Salesperson: ${name}`);
    setFormData({ ...formData, salespersonName: name });
    setSalesPersonSuggestions([]);
    setShowNoSalesPersonSuggestionsMessage(false);
  };


  //Fetch the delivery methods in component
  useEffect(() => {
    const fetchDeliveryMethods = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/delivery-methods');
        if (!response.ok) {
          throw new Error('Failed to fetch delivery methods');
        }
        const data = await response.json();
        setDeliveryMethods(data.deliveryMethods || []);
      } catch (error) {
        console.error('Error fetching delivery methods:', error.message);
      }
    };

    fetchDeliveryMethods();
  }, []);


  return (
    <>
      <LoadingBar color="#f11946" ref={loadingBarRef} />
      <ToastContainer />
      <Nav />
      <div className="p-8 bg-slate-300">
        <h1 className="text-3xl mb-4 text-center font-mono">Sales Order</h1>
        <form className="bg-white p-6 rounded-lg shadow-md max-w-4xl mx-auto" onSubmit={handleSubmit}>
          <div className="mb-4 relative">
            <label className="text-gray-700">Customer Name*</label>
            <div className="relative">
              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                placeholder="Enter customer name"
                required
              />
              {loadingSuggestions && <span className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-gray-400">Loading...</span>}
              {customerSuggestions.length > 0 && (
                <ul className="absolute z-10 left-0 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                  {customerSuggestions.slice(0,3).map((suggestion, index) => (
                    <li
                      key={index}
                      className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                      onClick={() => handleCustomerClick(suggestion.customerDisplayName)}
                    >
                      {suggestion.customerDisplayName}
                    </li>
                  ))}
                </ul>
              )}
              {showNoSuggestionsMessage && (
                <div className="absolute z-10 left-0 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                  <div className="px-3 py-2 text-gray-700">No suggestions found</div>
                </div>
              )}
              <Link to="/customer">
                <FiPlus className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-black" />
              </Link>
            </div>
          </div>
          <div className="mb-4 relative">
            <label className="block text-gray-700">Sales Order Reference#*</label>
            <div className="relative">
              <input
                type="text"
                name="salesOrderRef"
                value={formData.salesOrderRef}
                onChange={handleChange}
                className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500 pr-12"
                placeholder="Enter sales order reference"
                required
              />
              <IoMdSettings className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-black cursor-pointer" onClick={generateOrderNumber} />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Sales Order Date*</label>
            <input
              type="date"
              name="salesOrderDate"
              value={formData.salesOrderDate}
              onChange={handleChange}
              className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
              placeholder="Select sales order date"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Expected Shipment Date*</label>
            <input
              type="date"
              name="expectedShipmentDate"
              value={formData.expectedShipmentDate}
              onChange={handleChange}
              className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
              placeholder="Select expected shipment date"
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
           <option value="">Select Payment Term</option>
                {existingFields.map((field, index) => (
                  <option key={index} value={field}>{field}</option>
                ))}
            </select>
          </div>


          <div className="mb-4">
        <label className="block text-gray-700">Delivery Method*</label>
        <select
          name="deliveryMethod"
          value={formData.deliveryMethod}
          onChange={handleChange}
          className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
          required
        >
          <option value="">Select delivery method</option>
          {deliveryMethods.map((method, index) => (
            <option key={index} value={method}>
              {method}
            </option>
          ))}
        </select>
      </div>


          <div className="mb-4 relative">
            <label className="block text-gray-700">Sales Person*</label>
            <div className="relative">
              <input
                type="text"
                name="salespersonName"
                value={formData.salespersonName}
                onChange={
                  (e) => handleSalespersonChange(e.target.name, e.target.value)
                }
                className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500 pr-12"
                placeholder="Enter sales person"
                required
              />
              {loadingSalesPersonSuggestions && <span className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-gray-400">Loading...</span>}
              {salesPersonSuggestions.length > 0 && (
                <ul className="absolute z-10 left-0 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                {salesPersonSuggestions.slice(0,3).map((salesperson, index) => (
                  <li
                    key={index}
                    className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSalespersonSuggestionClick(salesperson.name)}
                  >
                    {salesperson.name}
                  </li>
                ))}
              </ul>
              )}
              {showNoSalesPersonSuggestionsMessage && (
                <div className="absolute z-10 left-0 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                  <div className="px-3 py-2 text-gray-700">No suggestions found</div>
                </div>
              )}
              <Link to="/salesperson">
                <FiPlus className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-black" />
              </Link>
            </div>
          </div>


          <h1 className="text-center text-2xl font-mono mb-4">Items List</h1>
          <div className='flex justify-end mb-4'>
            <button type="button" onClick={addItemInput} className="flex items-center gap-2 px-4 py-2 rounded-md bg-blue-500 text-white hover:bg-blue-700 transition ease-in-out duration-500">
              Add Item <FiPlus className="text-xl" />
            </button>
          </div>
          {formData.items.map((item, index) => (
          <div key={index} className="mb-4 flex items-center">
            <div className="relative w-full">
            <input
              type="text"
              value={item.itemName}
              onChange={(e) => handleItemChange(index, 'itemName', e.target.value)}
              className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500 mr-2"
              placeholder={`Item Name ${index + 1}`}
              required
            />
            {loadingItemSuggestions && activeItemIndex === index && (
              <span className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-gray-400">Loading...</span>
            )}
            {itemSuggestions.length > 0 && activeItemIndex === index && (
              <ul className="absolute z-10 left-0 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
              {itemSuggestions.slice(0, 3).map((suggestion) => (
                <li
                  key={suggestion._id}
                  className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                  onClick={() => handleItemSuggestionClick(suggestion.itemName, index)}
                >
                  {suggestion.itemName}
                </li>
              ))}
            </ul>
            )}
            {showNoSuggestionsMessage && activeItemIndex === index && (
              <div className="absolute z-10 left-0 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                <div className="px-3 py-2 text-gray-700">No suggestions found</div>
              </div>
            )}
            </div>
              <input
                type="number"
                value={item.quantity}
                onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                className="w-20 px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500 mr-2"
                placeholder="Quantity"
                required
              />
              <FiTrash2 className="mr-2 text-red-600 cursor-pointer text-xl" onClick={() => removeItemInput(index)} />
              <BsQrCodeScan className="text-black cursor-pointer text-xl" onClick={() => handleBarcodeScan(index)} />
            </div>
          ))}
          <button type="submit" className="bg-blue-500 flex justify-center items-center gap-2 text-white px-4 py-2 rounded-lg w-full mt-4">
            Create Sales Order <MdShoppingCart className='text-xl' />
          </button>
        </form>
      </div>
    </>
  );
};

export default Salesorder;
