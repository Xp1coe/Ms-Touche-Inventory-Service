const Settings = require('../Models/Settings');

const addSettings = async (req, res) => {     //push data in db of settings
    try {
      const settings = req.body;
      const updatedSettings = await Settings.findOneAndUpdate({}, settings, {
        new: true,
        upsert: true,
      });
      res.status(201).send(updatedSettings);
    } catch (error) {
      res.status(400).send(error);
    }
}

const getSettingsInCustomer = async (req, res) => {      //Fetch data of settings in customer(Payment Terms!)
    try {
      const settings = await Settings.findOne(); // Assuming there is only one settings document
      if (!settings) {
        return res.status(404).json({ message: "Settings not found" });
      }
      res.json(settings);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
}

const getSettingsInSalesOrder = async (req, res) => {      //Fetch data of settings in customer(Payment Terms!)
  try {
    const settings = await Settings.findOne(); // Assuming there is only one settings document
    if (!settings) {
      return res.status(404).json({ message: "Settings not found" });
    }
    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

const deleteSettings = async (req, res) => {  //Deletes one of settings 
    try {
      const settings = await Settings.findOne();
      if (!settings) {
        return res.status(404).json({ message: "Settings not found" });
      }
      const { index } = req.params;
      settings.additionalFields.splice(index, 1);
      const updatedSettings = await settings.save();
      res.json(updatedSettings);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
}

module.exports = {addSettings,getSettingsInCustomer,deleteSettings, getSettingsInSalesOrder};