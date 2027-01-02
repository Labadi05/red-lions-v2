"use strict";

const router = require("express").Router(),
  crudController = require("../controllers/crudController"),
  crudRoutes = require("./crudRoutes"),
  Match = require("../models/match"),
  Training = require("../models/training"),
  Player = require("../models/player"),
  { fromInput } = require("../utils/time");

const matches = crudController({
  Model: Match,
  views: "matches-admin",
  url: "/admin/matches",
  fromForm: body => ({
    date: fromInput(body.date),
    opponent: body.opponent,
    place: body.place,
    ourScore: body.ourScore,
    theirScore: body.theirScore
  })
});

const trainings = crudController({
  Model: Training,
  views: "trainings",
  url: "/admin/trainings",
  populate: "players",
  fromForm: body => ({
    date: fromInput(body.date),
    place: body.place,
    players: body.players || []
  }),
  extras: async () => {
    const players = await Player.find();
    return { players: players.sort((a, b) => a.number - b.number) };
  }
});

router.use("/matches", crudRoutes(matches));
router.use("/trainings", crudRoutes(trainings));

module.exports = router;
