const Invoice = require('../Models/Invoice');

// Handler to post invoice data in database
const addInvoice = async (req,res) => {
    const invoice = new Invoice(req.body);
    try {
        await invoice.save();
        res.status(201).send(invoice);
    } catch (error) {
        res.status(401).send(error);
    }
}


module.exports = {addInvoice};