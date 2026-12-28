"use strict";

const User = require("../models/user");

module.exports = {
  index: async (req, res) => {
    const users = await User.find().select("-password");
    res.render("users", { pageTitle: "Users", users });
  }
};