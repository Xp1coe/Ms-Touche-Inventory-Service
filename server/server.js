const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Int32 } = require('mongodb');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors()); 
app.use(bodyParser.json());

// Replace <username>, <password>, and <dbname> with your MongoDB Atlas credentials and database name
const uri = 'mongodb+srv://xp1coe5121:xp123@ms-touche.ot4apiy.mongodb.net/?retryWrites=true&w=majority&appName=Ms-Touche';

mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

const customerSchema = new mongoose.Schema({
  customerType: String,
  salutation: String,
  firstName: String,
  lastName: String,
  companyName: String,
  customerDisplayName: String,
  email: String,
  phone: String,
  mobile: String,
  paymentTerms: String,
  customerId: String,
});

const Customer = mongoose.model('Customer', customerSchema);

app.post('/api/customers', async (req, res) => {
  const customer = new Customer(req.body);
  try {
    await customer.save();
    res.status(201).send(customer);
  } catch (error) {
    res.status(400).send(error);
  }
});

app.get('/api/customers', async (req, res) => {
  try {
    const customers = await Customer.find();
    res.status(200).json(customers);
  } catch (error) {
    res.status(500).send(error);
  }
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
