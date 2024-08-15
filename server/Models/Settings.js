const mongoose = require("mongoose");

// Define the settings schema
const settingsSchema = new mongoose.Schema({
  additionalFields: {
    type: [String],     //Array to store payment terms
    default: [],
  },
  deliveryMethods: {
    type: [String], // Array of strings to store delivery methods
    default: [],
  },
  units: {
    type: [String],
    default: [],
  }
});

// Create a Mongoose model for settings
const Settings = mongoose.model("Settings", settingsSchema);

module.exports = Settings;
