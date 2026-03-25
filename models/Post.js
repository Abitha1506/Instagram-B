const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  userId: Number,
  username: String,
  userProfilePic: String,
  postImage: String,
  caption: String,
  likes: Number
}, { timestamps: true });

module.exports = mongoose.model("Post", postSchema);