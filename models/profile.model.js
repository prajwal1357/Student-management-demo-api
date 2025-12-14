const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  address: String,
  phone: String
});

module.exports = mongoose.model("Profile", profileSchema);
