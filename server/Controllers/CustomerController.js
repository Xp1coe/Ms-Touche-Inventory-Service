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