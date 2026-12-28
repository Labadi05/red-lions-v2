"use strict";

const mongoose = require("mongoose"),
  Player = require("./models/player"),
  Training = require("./models/training");

const run = async () => {
  await mongoose.connect("mongodb://127.0.0.1:27017/red_lions_db");

  const player = await Player.create({ name: "Test Player", number: "99" });
  const training = await Training.create({ date: new Date(), place: "Test pitch" });

  training.players.push(player._id);
  await training.save();

  const result = await Training.findById(training._id).populate("players");
  console.log(result.players.map(p => p.getInfo()));

  await training.deleteOne();
  await player.deleteOne();
  await mongoose.disconnect();
};

run();