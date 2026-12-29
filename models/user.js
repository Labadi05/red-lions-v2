"use strict";

const mongoose = require("mongoose"),
  { Schema } = mongoose,
    Subscriber = require("./subscriber");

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

// runs just before a user is saved
userSchema.pre("save", async function () {
  if (!this.subscribedAccount) {
    this.subscribedAccount = await Subscriber.findOne({ email: this.email });
  }
});

module.exports = mongoose.model("User", userSchema);