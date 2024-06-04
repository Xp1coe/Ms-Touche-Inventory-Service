import "./App.css";
import { Routes, Route } from "react-router-dom";
import Login from "./Components/Login/Login";
import Dashboard from "./Components/Dashboard/Dashboard";
import Customer from "./Components/Dashboard/Customer/Customer";
import CustomerData from "./Components/Dashboard/Customer/CustomerData";
import CustomerDetail from "./Components/Dashboard/Customer/CustomerDetail";
import AddItem from "./Components/Dashboard/Items/AddItem";
import InventoryData from "./Components/Dashboard/Items/Inventory";
import ItemDetail from "./Components/Dashboard/Items/ItemDetail";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/customer" element={<Customer />} />
        <Route path="/customerdata" element={<CustomerData />} />
        <Route path="/customerdetail/:_id" element={<CustomerDetail />} />
        <Route path="/additems" element={<AddItem/>}/>
        <Route path="/inventory" element={<InventoryData/>}/>
        <Route path="/itemdetail/:id" element={<ItemDetail/>}/>
      </Routes>
    </>
  );
}

export default App;
