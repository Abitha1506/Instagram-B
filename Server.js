const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/post", require("./routes/postRoutes"));
app.use("/api/profile", require("./routes/profileRoutes"));
app.use("/api/story", require("./routes/storyRoutes"));
app.use("/api/suggestion", require("./routes/suggestionRoutes"));
app.use("/api/user", require("./routes/userRoutes"));

// MongoDB connection
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.listen(5000, () =>
console.log("Server running on port 5000"));