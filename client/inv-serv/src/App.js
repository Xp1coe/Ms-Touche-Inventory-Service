import "./App.css";
import { Routes, Route } from "react-router-dom";
import Login from "./Components/Login/Login";
import Dashboard from "./Components/Dashboard/Dashboard";
import Customer from "./Components/Dashboard/Customer/Customer";
import CustomerData from "./Components/Dashboard/Customer/CustomerData";
import CustomerDetail from "./Components/Dashboard/Customer/CustomerDetail";
import AddItem from "./Components/Dashboard/Items/AddItem";
import InventoryItems from "./Components/Dashboard/Items/InventoryItems";
import InventoryItemGroup from "./Components/Dashboard/Items/InventoryItemGroup";
import ItemDetail from "./Components/Dashboard/Items/ItemDetail";
import Settings from "./Components/Settings/Settings";
import Salesorder from "./Components/Dashboard/Sales/Salesorder";
import SalesData from "./Components/Dashboard/Sales/SalesData";
import SalesDetails from "./Components/Dashboard/Sales/SalesDetails";
import PurchaseOrder from "./Components/Dashboard/Purchase/PurchaseOrder";
import Vendor from "./Components/Dashboard/Purchase/Vendor";
import Invoice from "./Components/Dashboard/Invoice/Invoice";
import InvoiceData from "./Components/Dashboard/Invoice/InvoiceData";
import InvoiceDetails from "./Components/Dashboard/Invoice/InvoiceDetails";
import Vendorbase from "./Components/Dashboard/Purchase/Vendorbase";
import VendorDetails from "./Components/Dashboard/Purchase/VendorDetails";
import Purchasedata from "./Components/Dashboard/Purchase/Purchasedata";
import PurchaseDetail from "./Components/Dashboard/Purchase/PurchaseDetail";
import SalesPerson from "./Components/Dashboard/Sales/SalesPerson";
import AddItemGroupForm from "./Components/Dashboard/Items/AddItemGroup";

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
        <Route path="/additemGroup" element={<AddItemGroupForm/>}/>
        <Route path="/inventory/items" element={<InventoryItems/>}/>
        <Route path="/inventory/item-groups" element={<InventoryItemGroup/>}/>
        <Route path="/itemdetail/:id" element={<ItemDetail/>}/>
        <Route path="/settings" element={<Settings/>}/>
        <Route path="/salesorder" element={<Salesorder/>} />
        <Route path="/salesdata" element={<SalesData/>}/>
        <Route path="/salesdetail/:id" element={<SalesDetails/>}/>
        <Route path="/purchaseorder" element={<PurchaseOrder/>}/>
        <Route path="/vendor" element={<Vendor/>}/>
        <Route path="/invoice" element={<Invoice/>}/>
        <Route path="/invoicedata" element={<InvoiceData/>}/>
        <Route path="/invoicedetail/:id" element={<InvoiceDetails/>}/>
        <Route path="/vendorbase" element={<Vendorbase/>}/>
        <Route path="/vendordetail/:id" element={<VendorDetails/>}/>
        <Route path="/purchasedata" element={<Purchasedata/>}/>
        <Route path="/purchasedetail/:id" element={<PurchaseDetail/>}/>
        <Route path="/salesperson" element={<SalesPerson/>}/>
      </Routes>
    </>
  );
}

export default App;
