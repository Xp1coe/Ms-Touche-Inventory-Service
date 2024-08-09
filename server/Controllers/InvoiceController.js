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

//Handler to get invoice information in menu
const getInvoice = async (req,res) => {
    const query = req.query.query;
    try {
      const invoice = query
        ? await Invoice.find({ name: { $regex: query, $options: "i" } })
        : await Invoice.find();
      res.status(200).json(invoice);
    } catch (error) {
      res.status(500).send(error);
    }
}

//Handler to get invoice information for particular invoice
const getInvoiceById = async (req, res) => {           
    try {
      const invoice = await Invoice.findById(req.params.id);
      if (!invoice) {
        return res.status(404).json({ message: "Invoice not found" });
      }
      res.status(201).json(invoice);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

  
module.exports = {addInvoice, getInvoice , getInvoiceById};