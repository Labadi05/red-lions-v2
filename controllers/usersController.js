"use strict";

const mongoose = require("mongoose"),
  User = require("../models/user");

module.exports = {
  index: async (req, res) => {
    const users = await User.find().select("-password");
    res.render("users/index", { pageTitle: "Users", users });
  },

  new: (req, res) => {
    res.render("users/new", { pageTitle: "New user", error: null });
  },

  create: async (req, res, next) => {
    try {
      const user = await User.create({
        name: { first: req.body.first, last: req.body.last },
        email: req.body.email,
        password: req.body.password
      });
      req.flash("success", "User created.");
      res.redirect(`/users/${user._id}`);
    } catch (error) {
      if (error.name !== "ValidationError" && error.code !== 11000) return next(error);
      res.status(400).render("users/new", {
        pageTitle: "New user",
        error: error.code === 11000 ? "That email is already used." : error.message
      });
    }
  },

  show: async (req, res, next) => {
    if (!mongoose.isValidObjectId(req.params.id)) return next();

    const user = await User.findById(req.params.id).select("-password");
    if (!user) return next();
    res.render("users/show", { pageTitle: user.fullName, user });
  },

    edit: async (req, res, next) => {
    if (!mongoose.isValidObjectId(req.params.id)) return next();

    const user = await User.findById(req.params.id);
    if (!user) return next();
    res.render("users/edit", { pageTitle: "Edit user", user, error: null });
  },

  update: async (req, res, next) => {
    if (!mongoose.isValidObjectId(req.params.id)) return next();

    const user = await User.findById(req.params.id);
    if (!user) return next();

    user.set({
      name: { first: req.body.first, last: req.body.last },
      email: req.body.email
    });
    if (req.body.password) user.password = req.body.password;

    try {
      await user.save();
      req.flash("success", "User updated.");
      res.redirect(`/users/${user._id}`);
    } catch (error) {
      if (error.name !== "ValidationError" && error.code !== 11000) return next(error);
      res.status(400).render("users/edit", {
        pageTitle: "Edit user",
        user,
        error: error.code === 11000 ? "That email is already used." : error.message
      });
    }
  },

  delete: async (req, res, next) => {
    if (!mongoose.isValidObjectId(req.params.id)) return next();

    await User.findByIdAndDelete(req.params.id);
    req.flash("success", "User deleted.");
    res.redirect("/users");
  }
};