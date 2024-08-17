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
    customerName: "",
    salesOrderNumber: "",
    invoiceOrderNumber: "",
    date: "",
    expectedDeliveryDate: "",
    paymentTerms: "",
    remarks: "",
    items: [],
    totalAmount: 0,
  });


  const [customerSuggestions, setcustomerSuggestions] = useState([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [newItem, setNewItem] = useState({
    description: "",
    quantity: 1,
    unitPrice: null,
  });
  const [salesOrderSuggestions, setSalesOrderSuggestions] = useState([]); // New State for sales order suggestions
  const [loadingSalesOrderSuggestions, setLoadingSalesOrderSuggestions] = useState(false); // Loading state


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

    console.log(name, value);
    
    if (name === "salesOrderNumber" && value.trim() !== "") {   //Handle the sales order number to auto fetch data
      fetchSalesOrderSuggestions(value);
    }

    if (name === "customerName" && value.trim() !== "") {
      try {
        setLoadingSuggestions(true);
        const response = await fetch(
          `http://localhost:5000/api/customers?query=${value}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch customer suggestions");
        }
        const data = await response.json();
        const filteredSuggestions = data.filter((customer) => {
          const customerName = customer.customerDisplayName.toLowerCase();
          const inputValue = value.toLowerCase();
          return customerName.includes(inputValue);
        });

        setcustomerSuggestions(filteredSuggestions);
      } catch (error) {
        console.error("Error fetching customer suggestions:", error);
        setcustomerSuggestions([]);
      } finally {
        setLoadingSuggestions(false);
      }
    } else {
      setcustomerSuggestions([]);
    }
  };

 // Fetch Sales Order suggestions based on input
 const fetchSalesOrderSuggestions = async (query) => {
  try {
    setLoadingSalesOrderSuggestions(true);
    const response = await fetch(`http://localhost:5000/api/sales?query=${query}`);
    if (!response.ok) {
      throw new Error("Failed to fetch sales order suggestions");
    }
    const data = await response.json();
    const filteredSuggestions = data.filter((order) => {
      const salesOrderRef = order.salesOrderRef.toLowerCase();
      const inputValue = query.toLowerCase();
      return salesOrderRef.includes(inputValue);
    });

    setSalesOrderSuggestions(filteredSuggestions);
  } catch (error) {
    console.error("Error fetching sales order suggestions:", error);
    setSalesOrderSuggestions([]);
  } finally {
    setLoadingSalesOrderSuggestions(false);
  }
};


  const generateOrderNumber = async () => {
    let unique = false;
    let newOrderNumber = '';
    while (!unique) {
      newOrderNumber = `#IO${Math.floor(10000 + Math.random() * 90000)}`;
      const response = await fetch(`http://localhost:5000/api/invoice/checkId/${newOrderNumber}`);
      const data = await response.json();
      if (!data.exists) {
        unique = true;
      }
    }
    setFormData((prevData) => ({
      ...prevData,
      invoiceOrderNumber: newOrderNumber,
    }));
  };

  //Fetch Sales Order details in the invoice
  const fetchSalesOrderDetails = async (salesOrderRef) => {
    try {
      // const salesOrderRefStr = String(salesOrderRef);
      // console.log(typeof(salesOrderRefStr));
      console.log(typeof(salesOrderRef));
      
      
      const idResponse = await fetch(`http://localhost:5000/api/sales/id/${salesOrderRef}`);
      if (!idResponse.ok) {
        throw new Error("Sales order ID not found");
      }
      const { id } = await idResponse.json();
      console.log(id);
      
      const detailsResponse = await fetch(`http://localhost:5000/api/sales/details/${id}`);
      if (!detailsResponse.ok) {
        throw new Error("Sales order details not found");
      }
      const data = await detailsResponse.json();

      setFormData({
        customerName: data.customerName,
        salesOrderNumber: data.salesOrderRef,
        date: data.salesOrderDate,
        expectedDeliveryDate: data.expectedShipmentDate,
        paymentTerms: data.paymentTerms,
        items: data.items,
        totalAmount: calculateTotalAmount(data.items),
      });
    } catch (error) {
      console.error("Error fetching sales order details:", error);
    }
  };


  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });



  const handleSubmit = async (e) => {
    e.preventDefault();
    loadingBarRef.current && loadingBarRef.current.continuousStart();
    setLoadingComplete(false);
    try {
      const response = await fetch("http://localhost:5000/api/invoice", {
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



  const handlecustomerClick = (customerName) => {
    setFormData({
      ...formData,
      customerName: customerName,
    });
    setcustomerSuggestions([]);
  };

  const handleSalesOrderClick = (salesOrderRef) => {
    setFormData({
      ...formData,
      salesOrderNumber: salesOrderRef,
    });
    setSalesOrderSuggestions([]);
    console.log(salesOrderRef);
    
    fetchSalesOrderDetails(salesOrderRef);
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
    const gst = total * 0.18; // 18% GST
    setFormData((prevFormData) => ({
      ...prevFormData,
      totalAmount: total + gst,
    }));
  }, [formData.items]);


  const removeItem = (index) => {
    const updatedItems = formData.items.filter((_, itemIndex) => itemIndex !== index);
    setFormData((prevFormData) => ({
      ...prevFormData,
      items: updatedItems,
    }));
  };


  useEffect(() => {
    calculateTotalAmount();
  }, [formData.items, calculateTotalAmount]);

  
  
  return (
    <>
      <LoadingBar color="#f11946" ref={loadingBarRef} />
      <ToastContainer />
      <Nav />
      <div className="p-8 bg-slate-300 min-h-screen">
        <h1 className="text-3xl mb-4 text-center">Invoice</h1>
        <form
          className="bg-white p-6 rounded-lg shadow-md max-w-4xl mx-auto"
          onSubmit={handleSubmit}
        >
          <div ref={componentRef} className="p-8 bg-transparent min-h-screen">
            <button
              type="button"
              className="mb-4 text-blue-500"
              onClick={() => window.history.back()}
            >
              &lt; Back
            </button>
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
                  readOnly
                />
                {loadingSuggestions && (
                  <span className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-gray-400">
                    Loading...
                  </span>
                )}
                {customerSuggestions.length > 0 && (
                  <ul className="absolute z-10 left-0 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                    {customerSuggestions.map((customer) => (
                      <li
                        key={customer._id}
                        className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                        onClick={() =>
                          handlecustomerClick(customer.customerDisplayName)
                        }
                      >
                        {customer.customerDisplayName}
                      </li>
                    ))}
                  </ul>
                )}
                {customerSuggestions.length === 0 &&
                  formData.customerName.trim() !== "" && (
                    <div className="absolute z-10 left-0 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                      <div className="px-3 py-2 text-gray-700">
                        No suggestions found
                      </div>
                    </div>
                  )}
                <Link to="/customer">
                  <FiPlus className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-black" />
                </Link>
              </div>
            </div>
            <div className="mb-4 relative">
              <label className="text-gray-700">Sales Order#*</label>
              <div className="relative">
                <input
                  type="text"
                  name="salesOrderNumber"
                  value={formData.salesOrderNumber}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                  placeholder="Enter Sales Order"
                  required
                />
                {loadingSalesOrderSuggestions && (
                  <span className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-gray-400">
                    Loading...
                  </span>
                )}
                {salesOrderSuggestions.length > 0 && (
                  <ul className="absolute z-10 left-0 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                    {salesOrderSuggestions.map((order) => (
                      <li
                        key={order._id}
                        className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                        onClick={() => handleSalesOrderClick(order.salesOrderRef)}
                      >
                        {order.salesOrderRef}
                      </li>
                    ))}
                  </ul>
                )}
                {salesOrderSuggestions.length === 0 && formData.salesOrderNumber.trim() !== "" && (
                  <div className="absolute z-10 left-0 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                    <div className="px-3 py-2 text-gray-700">
                      No suggestions found
                    </div>
                  </div>
                )}
                <Link to="/salesorder">
                  <FiPlus className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-black" />
                </Link>
              </div>
            </div>
            <div className="mb-4 relative">
              <label className="block text-gray-700">Invoice Order#*</label>
              <div className="relative">
                <input
                  type="text"
                  name="invoiceOrderNumber"
                  value={formData.invoiceOrderNumber}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500 pr-12"
                  placeholder="Enter sales order number"
                  required
                />
                <IoMdSettings
                  className="absolute right-0 top-0 bottom-0 mt-2 mr-4 text-black cursor-pointer"
                  onClick={generateOrderNumber}
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">Date*</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">Expected Delivery Date</label>
              <input
                type="date"
                name="expectedDeliveryDate"
                value={formData.expectedDeliveryDate}
                onChange={handleChange}
                className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">Payment Terms</label>
              <input
                type="text"
                name="paymentTerms"
                value={formData.paymentTerms}
                onChange={handleChange}
                className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">Remarks</label>
              <textarea
                name="remarks"
                value={formData.remarks}
                onChange={handleChange}
                className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                rows="3"
              />
            </div>
            <div className="mb-4">
              <h2 className="text-lg font-bold mb-2">Items</h2>
              {formData.items.map((item, index) => (
                <div key={index} className="flex items-center mb-2">
                  <input
                    type="text"
                    name="description"
                    value={item.description}
                    onChange={(e) => handleItemChange(e, index)}
                    className="w-1/3 px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                    placeholder="Description"
                  />
                  <input
                    type="number"
                    name="quantity"
                    value={item.quantity}
                    onChange={(e) => handleItemChange(e, index)}
                    className="w-1/6 px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                    placeholder="Quantity"
                  />
                  <input
                    type="number"
                    name="unitPrice"
                    value={item.unitPrice}
                    onChange={(e) => handleItemChange(e, index)}
                    className="w-1/6 px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                    placeholder="Unit Price"
                  />
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="ml-2 text-red-500"
                  >
                    <FaTimes />
                  </button>
                </div>
              ))}
              <div className="flex items-center mb-4">
                <input
                  type="text"
                  name="description"
                  value={newItem.description}
                  onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                  className="w-1/3 px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                  placeholder="Description"
                />
                <input
                  type="number"
                  name="quantity"
                  value={newItem.quantity}
                  onChange={(e) => setNewItem({ ...newItem, quantity: parseInt(e.target.value, 10) })}
                  className="w-1/6 px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                  placeholder="Quantity"
                />
                <input
                  type="number"
                  name="unitPrice"
                  value={newItem.unitPrice}
                  onChange={(e) => setNewItem({ ...newItem, unitPrice: parseFloat(e.target.value) })}
                  className="w-1/6 px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                  placeholder="Unit Price"
                />
                <button
                  type="button"
                  onClick={addItem}
                  className="ml-2 text-green-500"
                >
                  Add
                </button>
              </div>
            </div>
            <div className="flex justify-between mb-4">
              <div className="w-1/2">
                <h2 className="text-lg font-bold mb-2">Total Amount:</h2>
                <p className="text-xl font-semibold">
                  ₹{formData.totalAmount.toFixed(2)}
                </p>
              </div>
              <div className="w-1/2 flex justify-end">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="px-4 py-2 bg-green-500 hover:bg-green-700 text-white font-bold rounded"
                >
                  Print
                </button>
                <button
                  type="submit"
                  className="ml-4 px-4 py-2 bg-blue-500 hover:bg-blue-700 text-white font-bold rounded"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default Invoice;
