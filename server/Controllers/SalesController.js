const Salesorder = require('../Models/Sales');

const addSalesData = async (req, res) => {       //Push sales order data in db
    const sales = new Salesorder(req.body);
    try {
      await sales.save();
      res.status(201).send(sales);
    } catch (error) {
      res.status(400).send(error);
    }
}

const getSalesOrders = async (req, res) => {     //Fetching the sales orders
    try {
      const sales = await Salesorder.find();
      res.status(200).json(sales);
    } catch (error) {
      console.error('Error fetching sales data:', error);
      res.status(500).send(error.message); // Send error message as response
    }
}

const getSalesOrdersById = async (req, res) => {   //Fetching sales orders by id
    try {
      const { id } = req.params;
      const salesOrder = await Salesorder.findById(id);
      if (!salesOrder) {
        return res.status(404).json({ error: 'Sales order not found' });
      }
      res.json(salesOrder);
    } catch (error) {
      console.error('Error fetching sales order:', error);
      res.status(500).json({ error: error.message });
    }
}

module.exports = {addSalesData,getSalesOrders,getSalesOrdersById};
