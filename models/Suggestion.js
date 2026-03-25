const mongoose = require("mongoose");

const suggestionSchema = new mongoose.Schema({
  userId: Number,
  username: String,
  userProfilePic: String
});

module.exports = mongoose.model("Suggestion", suggestionSchema);