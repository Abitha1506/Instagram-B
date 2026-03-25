const router = require("express").Router();
const Suggestion = require("../models/Suggestion");

router.get("/", async (req, res) => {

const suggestions = await Suggestion.find();
res.json(suggestions);

});

module.exports = router;