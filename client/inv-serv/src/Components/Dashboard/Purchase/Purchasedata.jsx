import React, { useEffect, useState } from 'react'
import Nav from '../Nav'

const Purchasedata = () => {
   // fetch the data here or call the api here
  const [data, setData] = useState([]);
  const [error, setError] = useState([]);

  useEffect(()=>{
    const fetchData = async () =>{
      try {
        const response = await fetch ('http://localhost:5000/api/purchaseorders');
        if(!response){
          throw new Error("Network response was not okay");
        }
        const data = await response.json();
        setData(data);
      } catch (error) {
        console.error("Error fetching data",error);
        setError(error);
      }
    }

    fetchData(); 
  }, []);
   

  return (
    <>
    <Nav/>
    <div className='bg-slate-300 min-h-screen'>

        <ul>
          {data.map( purchase=> (
            <li key={purchase._id}>
              <h2>{purchase.vendorName}</h2>
              <p>Purchase Order: {purchase.purchaseOrderRef}</p>
              <p>Reference: {purchase.reference}</p>
              <p>Date: {purchase.date}</p>
              <p>expectedDeliveryDate: {purchase.expectedDeliveryDate}</p>
              <p>paymentTerms: {purchase.paymentTerms}</p>
              <p>remarks: {purchase.remarks}</p>
            </li>
          ))}
        </ul>
    </div>
    
    </>
  )
}


export default Purchasedata;