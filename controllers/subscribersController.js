"use strict";

const Subscriber = require("../models/subscriber");

exports.showJoinForm = (req, res) => res.render("join", { pageTitle: "Join us" });

exports.saveSubscriber = async (req, res) => {
  try {
    const saved = await Subscriber.create({
      name: req.body.name,
      email: req.body.email,
      interest: req.body.interest
    });
    req.flash("success", `Welcome, ${saved.name}! We saved your details.`);
    res.redirect("/");
  } catch (error) {
    console.log(`Could not save the subscriber: ${error.message}`);
    let problem = "Sorry, something went wrong. Please try again later.";
    if (error.name === "ValidationError") problem = "Please check your name and email.";
    if (error.code === 11000) problem = "That email is already on our list.";
    req.flash("error", problem);
    res.redirect("/join");
  }
};

exports.getAllSubscribers = async (req, res) => {
  const subscribers = await Subscriber.find().sort({ createdAt: -1 });
  res.render("subscribers", { pageTitle: "Subscribers", subscribers });
};