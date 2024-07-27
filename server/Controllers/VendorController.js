const { find } = require('../Models/Settings');
const Vendor = require('../Models/Vendor');

const addVendor = async (req, res) => {             //Add vendor information in db through purchaseOrder
    const newVendor = new Vendor(req.body);
    try {
      const savedVendor = await newVendor.save();
      res.status(201).json(savedVendor);
    } catch (error) {
      console.error('Error saving vendor:', error); // Log the error for debugging
      res.status(400).json({ message: error.message });
    }
}

const getVendor = async(req,res) => {         //Getting vendor info in vendors sidebar
    try {
      const getVendor = await Vendor.find();
      res.json(getVendor);
    } catch (error) {
      console.error("Error fetching vendor",error);
      res.status(400).json({message: error.message});
    }
}

const getVendorById = async (req,res) =>{
  try {
    const getVendor = await Vendor.findById(req.params.id);
    if(!getVendor){
      res.status(400).json({message: "Vendor information not found"});
    }
    res.json(getVendor);
  } catch (error) {
    console.error("Error fetching vendor information",error);
    res.status(400).json({message: error.message});
  }
}

module.exports = {addVendor, getVendor, getVendorById};