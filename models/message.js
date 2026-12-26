"use strict";

const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 50 },
  message: { type: String, required: true, trim: true, maxlength: 500 },
  sentAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Message", messageSchema);