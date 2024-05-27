import "./App.css";
import Login from "./Components/Login/Login";
import Register from "./Components/Login/Register";
import Passreset from "./Components/Login/Passreset";
import Dashboard from "./Components/Dashboard/Dashboard";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login/>}  />
        <Route path="/passreset" element={<Passreset />} />
        <Route path="/register" element={<Register />} />    
        <Route path="/dashboard" element={<Dashboard/>} />  
      </Routes>
    </>
  );
}

export default App;
