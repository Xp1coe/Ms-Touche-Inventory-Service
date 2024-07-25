import React, { useState } from 'react';
import Nav from '../Nav';

const Invoice = () => {
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [formData, setFormData] = useState({
    salesOrderId: '',
    date: '',
    amount: '',
    salesPerson: '',
    roundOff: '',
    discount: '',
  });

  const generateInvoiceNumber = () => {
    const uniqueNumber = Math.floor(10000 + Math.random() * 90000);
    return `#IO${uniqueNumber}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newInvoiceNumber = generateInvoiceNumber();
    setInvoiceNumber(newInvoiceNumber);
  };

  return (
    <>
      <Nav />
      <div className='bg-slate-300 flex items-center justify-center'>
        <div className='block mx-auto p-8 bg-white shadow-xl rounded-md md:max-w-2xl lg:max-w-3xl xl:max-w-4xl space-y-4'>
          <h2 className='text-xl font-bold mb-4'>Generate Invoice</h2>
          <form onSubmit={handleSubmit}>
            <div className='mb-4'>
              <label className='block text-gray-700'>Sales Order ID</label>
              <input
                type='text'
                name='salesOrderId'
                value={formData.salesOrderId}
                onChange={handleChange}
                className='mt-1 p-2 border-b-2 border-sky-300 focus:border-blue-500 w-full'
                required
              />
            </div>
            <div className='mb-4'>
              <label className='block text-gray-700'>Invoice Number</label>
              <input
                type='text'
                name='invoiceNumber'
                value={invoiceNumber}
                readOnly
                className='mt-1 p-2 border-b-2 border-sky-300 focus:border-blue-500 w-full bg-gray-100'
              />
            </div>
            <div className='mb-4'>
              <label className='block text-gray-700'>Date</label>
              <input
                type='date'
                name='date'
                value={formData.date}
                onChange={handleChange}
                className='mt-1 p-2 border-b-2 border-sky-300 focus:border-blue-500 w-full'
                required
              />
            </div>
            <div className='mb-4'>
              <label className='block text-gray-700'>Total Amount</label>
              <input
                type='number'
                name='amount'
                value={formData.amount}
                onChange={handleChange}
                className='mt-1 p-2 border-b-2 border-sky-300 focus:border-blue-500 w-full'
                required
              />
            </div>
            <div className='mb-4'>
              <label className='block text-gray-700'>Sales Person</label>
              <input
                type='text'
                name='salesPerson'
                value={formData.salesPerson}
                onChange={handleChange}
                className='mt-1 p-2 border-b-2 border-sky-300 focus:border-blue-500 w-full'
                required
              />
            </div>
            <div className='mb-4'>
              <label className='block text-gray-700'>Round Off (If Any)</label>
              <input
                type='number'
                name='roundOff'
                value={formData.roundOff}
                onChange={handleChange}
                className='mt-1 p-2 border-b-2 border-sky-300 focus:border-blue-500 w-full'
              />
            </div>
            <div className='mb-4'>
              <label className='block text-gray-700'>Discount</label>
              <input
                type='number'
                name='discount'
                value={formData.discount}
                onChange={handleChange}
                className='mt-1 p-2 border-b-2 border-sky-300 focus:border-blue-500 w-full'
              />
            </div>
            <button type='submit' className='bg-blue-500 text-white px-4 py-2 rounded'>
              Generate Invoice
            </button>
          </form>
          {invoiceNumber && (
            <div className='mt-4 p-4 bg-green-100 text-green-800 rounded'>
              <p>Invoice Number: {invoiceNumber}</p>
              <p>Date: {formData.date}</p>
              <p>Total Amount: ${formData.amount}</p>
              <p>Sales Person: {formData.salesPerson}</p>
              <p>Round Off: {formData.roundOff}</p>
              <p>Discount: {formData.discount}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Invoice;
