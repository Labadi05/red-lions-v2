"use strict";

const mongoose = require("mongoose");

const matchSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  opponent: { type: String, required: true, trim: true },
  place: { type: String, required: true, trim: true },
  ourScore: { type: Number, min: 0 },
  theirScore: { type: Number, min: 0 }
});

module.exports = mongoose.model("Match", matchSchema);
