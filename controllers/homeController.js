"use strict";

const fs = require("fs"),
  path = require("path");

const photos = path.join(__dirname, "..", "public", "images", "players");

// "10-anass.jpg" becomes { number: "10", name: "Anass", file: "10-anass.jpg" }
const getPlayers = () =>
  fs.readdirSync(photos)
    .filter(file => /\.(jpg|png)$/.test(file))
    .map(file => {
      const [number, name] = path.parse(file).name.split("-");
      return { number, name: name[0].toUpperCase() + name.slice(1), file };
    })
    .sort((a, b) => a.number - b.number);

exports.showHome = (req, res) => res.render("index", { pageTitle: "Home" });
exports.showSquad = (req, res) => res.render("squad", { pageTitle: "Squad", players: getPlayers() });
exports.showContact = (req, res) => res.render("contact", { pageTitle: "Contact" });

exports.showPlayer = (req, res) => {
  const player = getPlayers().find(p => p.number === req.params.number);

  if (player) res.sendFile(path.join(photos, player.file));
  else res.status(404).send("No player has that number.");
};

exports.receiveMessage = (req, res) => {
  console.log(req.body);
  res.render("thanks", { pageTitle: "Thank you", name: req.body.name });
};
