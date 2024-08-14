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


// Get sales person suggestions based on user input
const getSalesPersons = async (req, res) => {
  const query = req.query.query;  // Get the query from the request
  if (!query) {
      return res.status(400).send({ message: "Query is required" });
  }

  try {
      // Use a regex search for case-insensitive partial matches
      const salesPersons = await SalesPerson.find({
          name: { $regex: query, $options: 'i' }
      }).limit(5);  // Limit the results to 5

      res.status(200).send(salesPersons);
  } catch (error) {
      res.status(500).send({ message: "Error fetching sales persons" });
  }
};


module.exports = {addSalesPerson, getSalesPersons};
