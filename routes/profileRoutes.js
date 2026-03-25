const router = require("express").Router();
const Profile = require("../models/Profile");

router.get("/", async (req, res) => {

const profile = await Profile.find();
res.json(profile);

});

module.exports = router;