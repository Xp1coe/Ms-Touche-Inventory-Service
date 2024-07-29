const PurchaseOrder = require('../Models/PurchaseOrder');

const createOrders = async (req,res) => {
    const orders = new PurchaseOrder(req.body);   // Creates new document with request body
    try {
        await orders.save();
        res.status(201).send(orders);
    } catch (error) {
        res.status(400).send(error);
    }
};

const getOrders = async (req,res) =>{       //Fetch complete purchase order details in 
    try {
        const orders = await PurchaseOrder.find();
        res.status(200).json(orders);
    } catch (error) {
        console.error("Order details not found",error);
        res.status(400).json({message: error.message});
    }
}

const getOrdersById = async(req,res) => {

    try {
        const getOrder = await PurchaseOrder.findById(req.params.id);
        if(!getOrder){
          res.status(400).json({message: "Orders information not found"});
        }
        res.json(getOrder);
      } catch (error) {
        console.error("Error fetching orders information",error);
        res.status(400).json({message: error.message});
      }

}
module.exports = {createOrders , getOrders, getOrdersById};