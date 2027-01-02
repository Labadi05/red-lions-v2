"use strict";

const fs = require("fs"),
  path = require("path"),
  mongoose = require("mongoose"),
  Match = require("../models/match"),
  Training = require("../models/training"),
  time = require("../utils/time");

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

exports.getPlayers = getPlayers;
exports.showHome = (req, res) => res.render("index", { pageTitle: "Home" });
exports.showSquad = (req, res) => res.render("squad", { pageTitle: "Squad", players: getPlayers() });
exports.showContact = (req, res) => res.render("contact", { pageTitle: "Contact" });

exports.showPlayer = (req, res, next) => {
  const player = getPlayers().find(p => p.number === req.params.number);

  if (player) res.sendFile(path.join(photos, player.file));
  else next(); // no such player: continue to the 404 page
};

exports.receiveMessage = (req, res) => {
  console.log(req.body);
  res.render("thanks", { pageTitle: "Thank you", name: req.body.name });
};

// shown until the database has upcoming events
const placeholders = [
  { title: "Weekly training", date: "This week", time: "time to be announced", place: "LUT Stadium" },
  { title: "Next match", date: "Next week", time: "time to be announced", place: "Jinzhou Stadium" }
];

const toEvent = (title, item) => ({
  title,
  date: time.showDate(item.date),
  time: time.showTime(item.date),
  place: item.place
});

const getEvents = async () => {
  // 1 means "connected"
  if (mongoose.connection.readyState !== 1) return placeholders;

  const upcoming = { date: { $gte: new Date() } };
  const [matches, trainings] = await Promise.all([
    Match.find(upcoming),
    Training.find(upcoming)
  ]);

  const events = [
    ...matches.map(match => ({ when: match.date, ...toEvent(`Match vs ${match.opponent}`, match) })),
    ...trainings.map(training => ({ when: training.date, ...toEvent("Training", training) }))
  ].sort((a, b) => a.when - b.when);

  return events.length ? events : placeholders;
};

exports.showMatches = async (req, res) =>
  res.render("matches", { pageTitle: "Matches", events: await getEvents() });
