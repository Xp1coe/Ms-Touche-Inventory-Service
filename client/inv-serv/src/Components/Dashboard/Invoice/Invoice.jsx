import React, { useState, useRef, useEffect, useCallback } from "react";
import LoadingBar from "react-top-loading-bar";
import Nav from "../Nav";
import { useReactToPrint } from "react-to-print";
import { ToastContainer, toast } from "react-toastify";
import { IoMdSettings } from "react-icons/io";
import { FiPlus } from "react-icons/fi";
import { FaTimes } from "react-icons/fa";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";

const Invoice = () => {
  const componentRef = useRef();
  const loadingBarRef = useRef(null);
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [formData, setFormData] = useState({
    vendorName: "",
    purchaseOrderRef: "",
    reference: "",
    date: "",
    expectedDeliveryDate: "",
    paymentTerms: "",
    remarks: "",
    items: [],
    totalAmount: 0,
  });
  const [vendorSuggestions, setVendorSuggestions] = useState([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [newItem, setNewItem] = useState({
    description: "",
    quantity: 1,
    unitPrice: null,
  });

  useEffect(() => {
    if (loadingComplete) {
      loadingBarRef.current && loadingBarRef.current.complete();
    }
  }, [loadingComplete]);

  const handleChange = async (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    if (name === "vendorName" && value.trim() !== "") {
      try {
        setLoadingSuggestions(true);
        const response = await fetch(
          `http://localhost:5000/api/vendors?query=${value}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch vendor suggestions");
        }
        const data = await response.json();
        const filteredSuggestions = data.filter((vendor) => {
          const vendorName = vendor.vendorDisplayName.toLowerCase();
          const inputValue = value.toLowerCase();
          return vendorName.includes(inputValue);
        });

        setVendorSuggestions(filteredSuggestions);
      } catch (error) {
        console.error("Error fetching vendor suggestions:", error);
        setVendorSuggestions([]);
      } finally {
        setLoadingSuggestions(false);
      }
    } else {
      setVendorSuggestions([]);
    }
  };


//changes to be made also create route and mdel and controller for invoice

  const generateOrderNumber = async() => {
    // let unique = false;
    let newOrderNumber = '';
    // while(!unique){
      newOrderNumber = `#IO${Math.floor(10000 + Math.random() * 90000)}`;
      // const response = await fetch(`http://localhost:5000/api/invoice/checkId/${newOrderNumber}`);
      // const data = await response.json();
      // if( !data.exists ){
      //   unique = true;
      // }
    // }
    setFormData((prevData) => ({
      ...formData,
      purchaseOrderRef: newOrderNumber,
    }));
  };


  // const generateCustomerId = async () => {
  //   let unique = false;
  //   let newCustomerId = '';
  //   while (!unique) {
  //     newCustomerId = `#CO${Math.floor(10000 + Math.random() * 90000)}`;
  //     const response = await fetch(`http://localhost:5000/api/customers/checkId/${newCustomerId}`);
  //     const data = await response.json();
  //     if (!data.exists) {
  //       unique = true;
  //     }
  //   }
  //   setFormData((prevData) => ({
  //     ...prevData,
  //     customerId: newCustomerId
  //   }));
  // };



  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    loadingBarRef.current && loadingBarRef.current.continuousStart();
    setLoadingComplete(false);
    try {
      const response = await fetch("http://localhost:5000/api/invoices", {
        method: "POST",
        
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      toast.success("Invoice created successfully!");
      setLoadingComplete(true);
      console.log("Form submitted:", formData);
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Failed to create invoice.");
      setLoadingComplete(true);
    }
  };

  const handleVendorClick = (vendorName) => {
    setFormData({
      ...formData,
      vendorName: vendorName,
    });
    setVendorSuggestions([]);
  };

  const handleItemChange = (e, index) => {
    const { name, value } = e.target;
    const updatedItems = formData.items.map((item, i) =>
      i === index ? { ...item, [name]: value } : item
    );
    setFormData({
      ...formData,
      items: updatedItems,
    });
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, newItem],
    });
    setNewItem({
    description: "",
      quantity: 1,
      unitPrice: null,
    });
  };

  const calculateTotalAmount = useCallback(() => {
    const total = formData.items.reduce(
      (acc, item) => acc + item.quantity * item.unitPrice,
      0
    );
    setFormData((prevFormData) => ({
      ...prevFormData,
      totalAmount: total,
    }));
  },[formData.items]);

  const removeItem = (index) => {
    console.log("The remove function has been called");
    const updatedItems = formData.items.filter((_, itemIndex) => itemIndex !== index);
    setFormData((prevFormData) => ({
      ...prevFormData,
      items: updatedItems,
    }));
  };
  

  useEffect(() => {
    calculateTotalAmount();
  }, [formData.items,calculateTotalAmount]);

  return (
    <>
      <LoadingBar color="#f11946" ref={loadingBarRef} />
      <ToastContainer />
      <Nav />
      <div className="p-8 bg-slate-300 min-h-screen">
        <h1 className="text-3xl mb-4 text-center font-mono">Invoice</h1>
          <form
            className="bg-white p-6 rounded-lg shadow-md max-w-4xl mx-auto"
            onSubmit={handleSubmit}
          >
            <div ref={componentRef} className="p-8 bg-transparent min-h-screen">
            <div className="mb-4 relative">
              <label className="text-gray-700">Vendor Name*</label>
              <div className="relative">
                <input
                  type="text"
                  name="vendorName"
                  value={formData.vendorName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                  placeholder="Enter vendor name"
                  required
                />
                {loadingSuggestions && (
                  <span className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-gray-400">
                    Loading...
                  </span>
                )}
                {vendorSuggestions.length > 0 && (
                  <ul className="absolute z-10 left-0 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                    {vendorSuggestions.map((vendor) => (
                      <li
                        key={vendor._id}
                        className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                        onClick={() =>
                          handleVendorClick(vendor.vendorDisplayName)
                        }
                      >
                        {vendor.vendorDisplayName}
                      </li>
                    ))}
                  </ul>
                )}
                {vendorSuggestions.length === 0 &&
                  formData.vendorName.trim() !== "" && (
                    <div className="absolute z-10 left-0 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                      <div className="px-3 py-2 text-gray-700">
                        No suggestions found
                      </div>
                    </div>
                  )}
                <Link to="/vendor">
                  <FiPlus className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-black" />
                </Link>
              </div>
            </div>
            <div className="mb-4 relative">
              <label className="block text-gray-700">Purchase Order#*</label>
              <div className="relative">
                <input
                  type="text"
                  name="purchaseOrderRef"
                  value={formData.purchaseOrderRef}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500 pr-12"
                  placeholder="Enter purchase order reference"
                  required
                />
                <IoMdSettings
                  className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-black cursor-pointer"
                  onClick={generateOrderNumber}
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">Reference#</label>
              <input
                type="text"
                name="reference"
                value={formData.reference}
                onChange={handleChange}
                className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                placeholder="Enter reference"
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">Date*</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                placeholder="Select date"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">
                Expected Delivery Date*
              </label>
              <input
                type="date"
                name="expectedDeliveryDate"
                value={formData.expectedDeliveryDate}
                onChange={handleChange}
                className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                placeholder="Select expected delivery date"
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
                <option value="">Select payment terms</option>
                <option value="Due on Receipt">Due on Receipt</option>
                <option value="Net 30">Net 30</option>
                <option value="Net 60">Net 60</option>
                <option value="Net 90">Net 90</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">Remarks</label>
              <textarea
                name="remarks"
                value={formData.remarks}
                onChange={handleChange}
                className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                placeholder="Enter remarks"
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">Items</label>
              <table className="w-full mb-4 border-collapse">
                <thead>
                  <tr>
                    <th className="border px-4 py-2">Description</th>
                    <th className="border px-4 py-2">Quantity</th>
                    <th className="border px-4 py-2">Unit Price</th>
                    <th className="border px-4 py-2">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {formData.items.map((item, index) => (
                    <tr key={index}>
                      <td className="border px-4 py-2">
                        <input
                          type="text"
                          name="description"
                          value={item.description}
                          onChange={(e) => handleItemChange(e, index)}
                          className="w-full px-2 py-1 border-none focus:outline-none"
                          placeholder="Item description"
                          required
                        />
                      </td>
                      <td className="border px-4 py-2">
                        <input
                          type="number"
                          name="quantity"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(e, index)}
                          className="w-full px-2 py-1 border-none focus:outline-none"
                          placeholder="Quantity"
                          min="1"
                          required
                        />
                      </td>
                      <td className="border px-4 py-2">
                        <input
                          type="number"
                          name="unitPrice"
                          value={item.unitPrice}
                          onChange={(e) => handleItemChange(e, index)}
                          className="w-full px-2 py-1 border-none focus:outline-none"
                          placeholder="Unit price"
                          min="0"
                          step="0.01"
                          required
                        />
                      </td>
                      <td className="border px-4 py-2">
                        {(item.quantity * item.unitPrice).toFixed(2)}
                      </td>
                      <td className="border px-4 py-2 text-center">
                        <FaTimes
                          className="text-red-500 cursor-pointer"
                          onClick={() => removeItem(index)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="flex items-center gap-4">
                <input
                  type="text"
                  name="description"
                  value={newItem.description}
                  onChange={(e) =>
                    setNewItem({ ...newItem, description: e.target.value })
                  }
                  className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                  placeholder="Item description"
                />
                <input
                  type="number"
                  name="quantity"
                  value={newItem.quantity}
                  onChange={(e) =>
                    setNewItem({ ...newItem, quantity: e.target.value })
                  }
                  className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                  placeholder="Quantity"
                  min="1"
                />
                <input
                  type="number"
                  name="unitPrice"
                  value={newItem.unitPrice}
                  onChange={(e) =>
                    setNewItem({ ...newItem, unitPrice: e.target.value })
                  }
                  className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                  placeholder="Unit price"
                  min="0"
                  step="0.01"
                />
                <button
                  type="button"
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                  onClick={addItem}
                >
                  Add Item
                </button>
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">Total Amount</label>
              <div className="px-4 py-2 border-b-2 border-gray-300">
                {formData.totalAmount.toFixed(2)}
              </div>
            </div>
            </div>
            <button
              type="submit"
              onClick={handleSubmit}
              className="bg-blue-500 flex justify-center items-center gap-2 text-white px-4 py-2 rounded-lg w-full mt-4"
            >
              Send Invoice
            </button>
            <button
              onClick={handlePrint}
              className="bg-green-500 flex justify-center items-center gap-2 text-white px-4 py-2 rounded-lg w-full mt-4"
            >
              Download as PDF
            </button>
          </form>
      </div>
    </>
  );
};

export default Invoice;
