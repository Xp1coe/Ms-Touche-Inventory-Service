import React, { useEffect , useState} from 'react'
import Nav from '../Nav'

const Vendorbase = () => {

    /*fetch the Api here // Enter your Backend JS logic here*/
    const [vendors, setVendors] = useState([]);

    useEffect (() => {
      const fetchVendors = async () => {
        try {
          const response = await fetch('http://localhost:5000/api/vendors');
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          const data = await response.json();
          setVendors(data);
        } catch (err) {
          console.error("Error fetching data",err);
        }
      }
      fetchVendors();

    }, []);  
  
  return (
    <>
    <Nav/>
    <div className='bg-slate-300 min-h-screen'>
        <div className='pt-8'>
        <h1>Vendors</h1>
      <ul>
        {vendors.map(vendor => (
          <li key={vendor._id}>
            <p>First Name : {vendor.firstName}</p>
            <p>Last Name: {vendor.lastName}</p>
            <p>Company Name: {vendor.companyName}</p>
            <p>Display Name: {vendor.vendorDisplayName}</p>
            <p>Email: {vendor.email}</p>
            <p>Phone: {vendor.phone}</p>
            <p>mobile: {vendor.mobile}</p>
            <p>billingAddress: {vendor.billingAddress}</p>
            <p>shippingAddress: {vendor.shippingAddress}</p>
            <p>copyBillingAddress: {vendor.copyBillingAddress}</p>
            
          </li>
        ))}
        <br />
        <br />
        <br />
      </ul>
        </div>
    </div>
    </>
  )
}

export default Vendorbase