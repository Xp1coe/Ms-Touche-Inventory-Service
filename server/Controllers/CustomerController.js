const Customer = require('../Models/Customer');

const createCustomer = async(req,res)=>{
    const customer = new Customer(req.body);
  try {
    await customer.save();
    res.status(201).send(customer);
  } catch (error) {
    res.status(400).send(error);
  }
};

const getCustomer = async(req,res) =>{
    const query = req.query.query;
  try {
    const customers = query
      ? await Customer.find({ name: { $regex: query, $options: "i" } })
      : await Customer.find();
    res.status(200).json(customers);
  } catch (error) {
    res.status(500).send(error);
  }
}

const getCustomerById = async (req, res) => {           // Read customer whole data by ID
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }
    res.json(customer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

const getCustomerDetailsInSalesOrder = async (req, res) => {     
  console.log("Suggestions function called!!");
  const query = req.query.query;      
  try {
    const customers = query
      ? await Customer.find({ name: { $regex: query, $options: "i" } })
      : await Customer.find();
    res.status(200).json(customers);
  } catch (error) {
    res.status(500).send(error);
  }
}

const editCustomerDetailsByID = async (req, res) => {           //Editing details by ID of customer
  try {
    const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }
    res.json(customer);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

const deletingCustomerDetailsById = async (req, res) => {    //Deleting Customer Details
  try {
    const result = await Customer.findByIdAndDelete(req.params.id);
    if (!result) {
      return res.status(404).send("Customer not found");
    }
    res.send("Customer deleted");
  } catch (error) {
    res.status(500).send("Error deleting customer");
  }
}

module.exports = {createCustomer,getCustomer,getCustomerById,getCustomerDetailsInSalesOrder,editCustomerDetailsByID,deletingCustomerDetailsById};