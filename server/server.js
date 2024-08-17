require('dotenv').config();         //importing environment variables

//Imports 
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");


// Database connection
const connectDB = require('./db/connect');

// import Routes on main server

const customerRoutes = require('./Routes/customerRoutes');
const itemRoutes = require('./Routes/ItemRoutes');
const salesRoutes = require('./Routes/SalesRoutes');
const settingRoutes = require('./Routes/SettingsRoutes');
const vendorRoutes = require('./Routes/VendorRoutes');
const purchaseRoutes = require('./Routes/PurchaseRoutes');
const salesPersonRoutes = require('./Routes/SalesPersonRoutes');
const invoiceRoutes = require('./Routes/InvoiceRoutes');
const itemGroupRoutes = require('./Routes/ItemGroupRoutes');
const app = express();
const port = process.env.PORT || 5000;

// Middlewares for serverside functioning 

app.use(cors());
app.use(bodyParser.json());

// Middlewares to handle routes

app.use('/', customerRoutes);
app.use('/', itemRoutes);
app.use('/', salesRoutes);
app.use('/',salesPersonRoutes);
app.use('/', settingRoutes);
app.use('/', vendorRoutes);
app.use('/', purchaseRoutes);
app.use('/', invoiceRoutes);
app.use('/', itemGroupRoutes);


// Server function to listen request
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
