"use strict";

const fs = require("fs"),
  path = require("path");

const root = path.join(__dirname, ".."),
  view = name => path.join(root, "views", name),
  photos = path.join(root, "public", "images", "players");

exports.showHome = (req, res) => res.sendFile(view("index.html"));
exports.showSquad = (req, res) => res.sendFile(view("squad.html"));
exports.showContact = (req, res) => res.sendFile(view("contact.html"));

exports.showPlayer = (req, res) => {
  const file = fs.readdirSync(photos)
    .find(name => name.startsWith(`${req.params.number}-`));

  if (file) res.sendFile(path.join(photos, file));
  else res.status(404).send("No player has that number.");
};

exports.receiveMessage = (req, res) => {
  console.log(req.body);
  res.send('Thanks! Messages are not saved yet. <a href="/">Back home</a>');
};