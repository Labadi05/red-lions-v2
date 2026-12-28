"use strict";

const mongoose = require("mongoose");

const playerSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 50 },
  number: {
    type: String,
    required: true,
    match: [/^\d{1,2}$/, "Number must be one or two digits"]
  },
  position: {
    type: String,
    enum: ["Goalkeeper", "Defender", "Midfielder", "Forward", "Not set"],
    default: "Not set"
  }
});

playerSchema.methods.getInfo = function () {
  return `#${this.number} ${this.name} (${this.position})`;
};

module.exports = mongoose.model("Player", playerSchema);