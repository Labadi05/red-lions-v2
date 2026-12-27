"use strict";

const mongoose = require("mongoose");

const subscriberSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 50 },
  email: {
    type: String, required: true, unique: true, lowercase: true, trim: true,
    match: /^\S+@\S+\.\S+$/
  },
  interest: { type: String, required: true, enum: ["play", "follow"] }
}, { timestamps: true });

module.exports = mongoose.model("Subscriber", subscriberSchema);