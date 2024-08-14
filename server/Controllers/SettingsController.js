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

const addDeliveryMethods = async (req, res) => {     // Add or update delivery methods
  try {
    const { deliveryMethods } = req.body;
    const updatedSettings = await Settings.findOneAndUpdate(
      {},
      { deliveryMethods },
      { new: true, upsert: true }
    );
    res.status(201).send(updatedSettings);
  } catch (error) {
    res.status(400).send(error);
  }
};

const addUnits = async (req, res) => {     // Add or update units in settings
  try {
    const { units } = req.body;
    const updatedSettings = await Settings.findOneAndUpdate(
      {},
      { units },
      { new: true, upsert: true }
    );
    res.status(201).send(updatedSettings);
  } catch (error) {
    res.status(400).send(error);
  }
};


const getDeliveryMethods = async (req, res) => {      // Fetch delivery methods
  try {
    const settings = await Settings.findOne(); // Assuming there is only one settings document
    if (!settings || !settings.deliveryMethods) {
      return res.status(404).json({ message: "Delivery methods not found" });
    }
    res.json({ deliveryMethods: settings.deliveryMethods });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getUnits = async (req, res) => {    
  try {
    const settings = await Settings.findOne(); // Assuming there is only one settings document
    if (!settings || !settings.units) {
      return res.status(404).json({ message: "Units not found" });
    }
    res.json({ units: settings.units });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const deleteDeliveryMethod = async (req, res) => {  // Delete a specific delivery method
  try {
    const settings = await Settings.findOne();
    if (!settings || !settings.deliveryMethods) {
      return res.status(404).json({ message: "Delivery methods not found" });
    }
    const { index } = req.params;
    if (index < 0 || index >= settings.deliveryMethods.length) {
      return res.status(400).json({ message: "Invalid index" });
    }
    settings.deliveryMethods.splice(index, 1); // Remove the method at the specified index
    const updatedSettings = await settings.save();
    res.json(updatedSettings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteUnit = async (req, res) => {      //delete unit in settings
  try {
    const settings = await Settings.findOne();
    if (!settings || !settings.units) {
      return res.status(404).json({ message: "Units not found" });
    }
    const { index } = req.params;
    if (index < 0 || index >= settings.units.length) {
      return res.status(400).json({ message: "Invalid index" });
    }
    settings.units.splice(index, 1); // Remove the unit at the specified index
    const updatedSettings = await settings.save();
    res.json(updatedSettings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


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

module.exports = {
  
  addSettings,
  getSettingsInCustomer,
  deleteSettings,
  getSettingsInSalesOrder,
  addDeliveryMethods,
  getDeliveryMethods,
  deleteDeliveryMethod,
  addUnits,
  getUnits,
  deleteUnit,
  };  