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

module.exports = {createOrders};