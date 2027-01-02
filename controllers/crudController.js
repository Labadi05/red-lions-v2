"use strict";

const mongoose = require("mongoose"),
  time = require("../utils/time");

// builds the six CRUD actions for any model
module.exports = ({ Model, views, url, fromForm, populate = "", extras = async () => ({}) }) => {
  const find = async id =>
    mongoose.isValidObjectId(id) ? Model.findById(id) : null;

  const showForm = async (res, item, action, error = null) =>
    res.render(`${views}/form`, {
      pageTitle: "Manage", item, action, error, time, ...(await extras())
    });

  const save = async (req, res, next, item, action) => {
    item.set(fromForm(req.body));
    try {
      await item.save();
      req.flash("success", "Saved.");
      res.redirect(url);
    } catch (error) {
      if (error.name !== "ValidationError") return next(error);
      res.status(400);
      await showForm(res, item, action, error.message);
    }
  };

  const editAction = item => `${url}/${item._id}?_method=PUT`;

  return {
    index: async (req, res) => {
      const items = await Model.find().sort({ date: -1 }).populate(populate);
      res.render(`${views}/index`, { pageTitle: "Manage", items, time });
    },

    new: (req, res) => showForm(res, new Model(), url),

    create: (req, res, next) => save(req, res, next, new Model(), url),

    edit: async (req, res, next) => {
      const item = await find(req.params.id);
      if (!item) return next();
      await showForm(res, item, editAction(item));
    },

    update: async (req, res, next) => {
      const item = await find(req.params.id);
      if (!item) return next();
      await save(req, res, next, item, editAction(item));
    },

    delete: async (req, res, next) => {
      const item = await find(req.params.id);
      if (!item) return next();
      await item.deleteOne();
      req.flash("success", "Deleted.");
      res.redirect(url);
    }
  };
};
