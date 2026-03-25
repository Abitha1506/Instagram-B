const mongoose = require("mongoose");

const storySchema = new mongoose.Schema({
  username: String,
  userProfilePic: String,
  image: String
});

module.exports = mongoose.model("Story", storySchema);