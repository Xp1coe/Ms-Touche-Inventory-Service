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

const getVendorById = async (req,res) =>{       //Get individual vendor information 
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

const updateVendor = async (req,res) =>{        //Updates individual vendor information

  try {
    const editVendor = await Vendor.findByIdAndUpdate(req.params.id, req.body, {
      new:true,
      runValidators: true
    })
    if(!editVendor){
      return res.status(404).json({message: "Vendor not found"});
    }
    res.json(editVendor);
  } catch (error) {
    console.error("Error editing vendor information",error);
    res.status(400).json({message: error.message});
  }
}

const deleteVendor = async (req, res) => {    //Deletes individual vendor information
  try {
    const vendor = await Vendor.findByIdAndDelete(req.params.id);
    if(!vendor){
      return res.status(404).send("Vendor information not found!!");
    }
    res.send("Vendor Deleted Successfully!!");
  } catch (error) {
    console.error("Check network and retry!!",error);
    res.status(404).json({ message: error.message});
  }
}

module.exports = {addVendor, getVendor, getVendorById, updateVendor, deleteVendor};