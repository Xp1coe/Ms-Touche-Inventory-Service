import "./App.css";
import Login from "./Components/Login/Login";
import Register from "./Components/Login/Register";
import Passreset from "./Components/Login/Passreset";
import Dashboard from "./Components/Dashboard/Dashboard";
import { Routes, Route } from "react-router-dom";
import Inventory from "./Components/Dashboard/Inventory";
import Customer from "./Components/Dashboard/Customer";
import CustomerData from "./Components/Dashboard/CustomerData";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login/>}  />
        <Route path="/passreset" element={<Passreset />} />
        <Route path="/register" element={<Register />} />    
        <Route path="/dashboard" element={<Dashboard/>} /> 
        <Route path="/inventory" element={<Inventory/>} /> 
        <Route path="/customer" element={<Customer/>} /> 
        <Route path="/customerdata" element={<CustomerData/>} /> 
      </Routes>
    </>
  );
}

export default App;
