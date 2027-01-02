"use strict";

const mongoose = require("mongoose"),
  Player = require("../models/player"),
  { getPlayers } = require("./homeController");

const positions = Player.schema.path("position").enumValues;

// returns the player, or null when the ID is wrong or unknown
const findPlayer = async id =>
  mongoose.isValidObjectId(id) ? Player.findById(id) : null;

const showForm = (res, player, action, error = null) =>
  res.render("players/form", { pageTitle: "Player", player, action, error, positions });

const savePlayer = async (req, res, next, player, action) => {
  player.set({
    name: req.body.name,
    number: req.body.number,
    position: req.body.position
  });

  try {
    await player.save();
    req.flash("success", "Saved.");
    res.redirect("/admin/players");
  } catch (error) {
    if (error.name !== "ValidationError") return next(error);
    res.status(400);
    showForm(res, player, action, error.message);
  }
};

module.exports = {
  index: async (req, res) => {
    const players = await Player.find();
    players.sort((a, b) => a.number - b.number);
    res.render("players/index", { pageTitle: "Manage players", players });
  },

  new: (req, res) => showForm(res, new Player(), "/admin/players"),

  create: (req, res, next) => savePlayer(req, res, next, new Player(), "/admin/players"),

  edit: async (req, res, next) => {
    const player = await findPlayer(req.params.id);
    if (!player) return next();
    showForm(res, player, `/admin/players/${player._id}?_method=PUT`);
  },

  update: async (req, res, next) => {
    const player = await findPlayer(req.params.id);
    if (!player) return next();
    await savePlayer(req, res, next, player, `/admin/players/${player._id}?_method=PUT`);
  },

  delete: async (req, res, next) => {
    const player = await findPlayer(req.params.id);
    if (!player) return next();
    await player.deleteOne();
    req.flash("success", "Deleted.");
    res.redirect("/admin/players");
  },

  // adds a player for every photo that isn't in the database yet
  importPhotos: async (req, res) => {
    for (const { name, number } of getPlayers()) {
      const exists = await Player.findOne({ name, number });
      if (!exists) await Player.create({ name, number });
    }
    res.redirect("/admin/players");
  }
};
