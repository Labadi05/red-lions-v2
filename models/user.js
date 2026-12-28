"use strict";

const mongoose = require("mongoose"),
  { Schema } = mongoose;

const userSchema = new Schema({
  name: {
    first: { type: String, required: true, trim: true },
    last: { type: String, trim: true }
  },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  player: { type: Schema.Types.ObjectId, ref: "Player" },
  subscribedAccount: { type: Schema.Types.ObjectId, ref: "Subscriber" }
}, { timestamps: true });

userSchema.virtual("fullName").get(function () {
  return `${this.name.first} ${this.name.last || ""}`.trim();
});

module.exports = mongoose.model("User", userSchema);