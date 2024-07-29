const Item = require('../Models/Items');

const addItem = async (req, res) => {    // Adding Items
    const item = new Item(req.body);
    try {
      await item.save();
      res.status(201).send(item);
    } catch (error) {
      res.status(400).send(error);
    }
}

const getItem = async (req, res) => {   //Fetching inventory
    try {
      const items = await Item.find();
      res.status(200).json(items);
    } catch (error) {
      res.status(500).send(error);
    }
}

const getItemById = async (req, res) => {         //Fetching items by id
    try {
      const item = await Item.findById(req.params.id);
      if (!item) {
        return res.status(404).json({ message: "Item not found" });
      }
      res.json(item);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
}

const updateItem = async (req, res) => {           // update item using edit info
    try {
      const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!item) {
        return res.status(404).json({ message: "Item not found" });
      }
      res.json(item);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
}

const deleteItem = async (req, res) => {        //delete items 
    try {
      const result = await Item.findByIdAndDelete(req.params.id);
      if (!result) {
        return res.status(404).send("Item not found");
      }
      res.send("Item deleted");
    } catch (error) {
      res.status(500).send("Error deleting item");
    }
}

const getStockInfo = async (req, res) => {       // Get available stock in inventory over dashboard
    try {
      const item = await Item.findById(req.params.id);
      if (!item) {
        return res.status(404).json({ message: "Item not found" });
      }
      res.json(item);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
}

//Implements item suggestion feature in sales order form

const getItemDetailsInSalesOrder = async (req,res) => {   
  const query = req.query.query;      
  try {
    const items = query
      ? await Customer.find({ name: { $regex: query, $options: "i" } })
      : await Customer.find();
    res.status(200).json(items);
  } catch (error) {
    res.status(500).send(error);
  }
}

module.exports = {addItem,getItem,getItemById,updateItem,deleteItem,getStockInfo, getItemDetailsInSalesOrder};