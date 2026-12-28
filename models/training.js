"use strict";

const mongoose = require("mongoose");

const trainingSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  place: { type: String, required: true, trim: true },
  players: [{ type: mongoose.Schema.Types.ObjectId, ref: "Player" }]
});

module.exports = mongoose.model("Training", trainingSchema);