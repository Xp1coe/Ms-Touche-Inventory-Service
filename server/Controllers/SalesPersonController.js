const SalesPerson = require('../Models/SalesPerson');

const addSalesPerson = async (req, res) => {       //Push sales order data in db
    const salesperson = new SalesPerson(req.body);
    try {
      await salesperson.save();
      res.status(201).send(salesperson);
    } catch (error) {
      res.status(400).send(error);
    }
}

module.exports = {addSalesPerson};
