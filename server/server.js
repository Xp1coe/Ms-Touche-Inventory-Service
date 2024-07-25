require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const Settings = require("./Models/Settings"); // Import the Settings model
const Customer = require("./Models/Customer");
const Item = require("./Models/Items");
const Salesorder = require("./Models/Sales");
const Vendor = require("./Models/Vendor");

const connectDB = require('./db/connect');

// import Routes on main server

const customerRoutes = require('./Routes/customerRoutes');
const itemRoutes = require('./Routes/ItemRoutes');
const salesRoutes = require('./Routes/SalesRoutes');
const settingRoutes = require('./Routes/SettingsRoutes');
const vendorRoutes = require('./Routes/VendorRoutes');
const purchaseRoutes = require('./Routes/PurchaseRoutes');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Middlewares to handle routes

app.use('/', customerRoutes);
app.use('/', itemRoutes);
app.use('/', salesRoutes);
app.use('/', settingRoutes);
app.use('/', vendorRoutes);
app.use('/', purchaseRoutes);



// const uri =
//   "mongodb+srv://xp1coe5121:xp123@ms-touche.ot4apiy.mongodb.net/?retryWrites=true&w=majority&appName=Ms-Touche";

// mongoose
//   .connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
//   .then(() => console.log("MongoDB connected"))
//   .catch((err) => console.log(err));


//***************Routes for Customers*********************** */ 


// app.post("/api/customers", async (req, res) => {      //Creating customer   
//   const customer = new Customer(req.body);
//   try {
//     await customer.save();
//     res.status(201).send(customer);
//   } catch (error) {
//     res.status(400).send(error);
//   }
// });

// app.get("/api/customers", async (req, res) => {         //Read Customers  {fetching customer data}
//   try {
//     const customers = await Customer.find();
//     res.status(200).json(customers);
//   } catch (error) {
//     res.status(500).send(error);
//   }
// });

// app.get("/api/customers/:id", async (req, res) => {           // Read customer whole data by ID
//   try {
//     const customer = await Customer.findById(req.params.id);
//     if (!customer) {
//       return res.status(404).json({ message: "Customer not found" });
//     }
//     res.json(customer);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Endpoint to get customers, with optional query parameter for searching by name in sales order.
// app.get("/api/customers", async (req, res) => {     
//   const query = req.query.query;      
//   try {
//     const customers = query
//       ? await Customer.find({ name: { $regex: query, $options: "i" } })
//       : await Customer.find();
//     res.status(200).json(customers);
//   } catch (error) {
//     res.status(500).send(error);
//   }
// });

// // New PUT endpoint for updating a customer
// app.put("/api/customers/:id", async (req, res) => {           //Editing details by ID of customer
//   try {
//     const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//       runValidators: true,
//     });
//     if (!customer) {
//       return res.status(404).json({ message: "Customer not found" });
//     }
//     res.json(customer);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// });

// app.delete("/api/customers/:id", async (req, res) => {    //Deleting Customer Details
//   try {
//     const result = await Customer.findByIdAndDelete(req.params.id);
//     if (!result) {
//       return res.status(404).send("Customer not found");
//     }
//     res.send("Customer deleted");
//   } catch (error) {
//     res.status(500).send("Error deleting customer");
//   }
// });

//***************Routes for Items*********************** */ 

// app.post("/api/items", async (req, res) => {    // Adding ITems
//   const item = new Item(req.body);
//   try {
//     await item.save();
//     res.status(201).send(item);
//   } catch (error) {
//     res.status(400).send(error);
//   }
// });

// app.get("/api/items", async (req, res) => {   //Fetching inventory
//   try {
//     const items = await Item.find();
//     res.status(200).json(items);
//   } catch (error) {
//     res.status(500).send(error);
//   }
// });

// app.get("/api/items/:id", async (req, res) => {         //Fetching items by id
//   try {
//     const item = await Item.findById(req.params.id);
//     if (!item) {
//       return res.status(404).json({ message: "Item not found" });
//     }
//     res.json(item);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // New PUT endpoint for updating an item
// app.put("/api/items/:id", async (req, res) => {           // update item using edit info
//   try {
//     const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//       runValidators: true,
//     });
//     if (!item) {
//       return res.status(404).json({ message: "Item not found" });
//     }
//     res.json(item);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// });

// app.delete("/api/items/:id", async (req, res) => {    
//   try {
//     const result = await Item.findByIdAndDelete(req.params.id);
//     if (!result) {
//       return res.status(404).send("Item not found");
//     }
//     res.send("Item deleted");
//   } catch (error) {
//     res.status(500).send("Error deleting item");
//   }
// });

// app.get("/api/items/:id", async (req, res) => {       // Get available stock in inventory over dashboard
//   try {
//     const item = await Item.findById(req.params.id);
//     if (!item) {
//       return res.status(404).json({ message: "Item not found" });
//     }
//     res.json(item);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });


//***************************Settings Routes************************ */

// app.post("/api/settings", async (req, res) => {     //push data in db of settings
//   try {
//     const settings = req.body;
//     const updatedSettings = await Settings.findOneAndUpdate({}, settings, {
//       new: true,
//       upsert: true,
//     });
//     res.status(201).send(updatedSettings);
//   } catch (error) {
//     res.status(400).send(error);
//   }
// });

// app.get("/api/settings", async (req, res) => {      //Fetch data of settings in customer(Payment Terms!)
//   try {
//     const settings = await Settings.findOne(); // Assuming there is only one settings document
//     if (!settings) {
//       return res.status(404).json({ message: "Settings not found" });
//     }
//     res.json(settings);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// app.delete("/api/settings/delete/:id", async (req, res) => {  //Deletes one of settings 
//   try {
//     const settings = await Settings.findOne();
//     if (!settings) {
//       return res.status(404).json({ message: "Settings not found" });
//     }
//     const { index } = req.params;
//     settings.additionalFields.splice(index, 1);
//     const updatedSettings = await settings.save();
//     res.json(updatedSettings);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });


//***************************Sales Routes************************** */
// app.post("/api/sales", async (req, res) => {       //Push sales order data in db
//   const sales = new Salesorder(req.body);
//   try {
//     await sales.save();
//     res.status(201).send(sales);
//   } catch (error) {
//     res.status(400).send(error);
//   }
// });

// app.get('/api/sales', async (req, res) => {     //Fetching the sales orders
//   try {
//     const sales = await Salesorder.find();
//     res.status(200).json(sales);
//   } catch (error) {
//     console.error('Error fetching sales data:', error);
//     res.status(500).send(error.message); // Send error message as response
//   }
// });

// app.get('/api/sales/:id', async (req, res) => {   //Fetching sales orders by id
//   try {
//     const { id } = req.params;
//     const salesOrder = await Salesorder.findById(id);
//     if (!salesOrder) {
//       return res.status(404).json({ error: 'Sales order not found' });
//     }
//     res.json(salesOrder);
//   } catch (error) {
//     console.error('Error fetching sales order:', error);
//     res.status(500).json({ error: error.message });
//   }
// });

// //***********************Vendors Routes****************** */
// app.post('/api/vendors', async (req, res) => {    //Errors!!
//   const newVendor = new Vendor(req.body);
//   try {
//     const savedVendor = await newVendor.save();
//     res.status(201).json(savedVendor);
//   } catch (error) {
//     console.error('Error saving vendor:', error); // Log the error for debugging
//     res.status(400).json({ message: error.message });
//   }
// });

const start = async ()=>{
  try {
    await connectDB(process.env.MONGODB_URI);
    app.listen(port, () => {
      console.log(`Server is running on port: ${port}`);
    });
  } catch (error) {
    console.log(error);
  }
}

start();
