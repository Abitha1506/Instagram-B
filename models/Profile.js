const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  username: String,
  userProfilePic: String
});

module.exports = mongoose.model("Profile", profileSchema);