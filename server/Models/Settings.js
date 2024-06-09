const mongoose = require("mongoose");

// Define the settings schema
const settingsSchema = new mongoose.Schema({
  additionalFields: [String], // Assuming additionalFields are strings
});

// Create a Mongoose model for settings
const Settings = mongoose.model("Settings", settingsSchema);

module.exports = Settings;
