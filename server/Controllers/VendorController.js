const Vendor = require('../Models/Vendor');

const addVendor = async (req, res) => {    //Errors!!
    const newVendor = new Vendor(req.body);
    try {
      const savedVendor = await newVendor.save();
      res.status(201).json(savedVendor);
    } catch (error) {
      console.error('Error saving vendor:', error); // Log the error for debugging
      res.status(400).json({ message: error.message });
    }
}

module.exports = {addVendor};