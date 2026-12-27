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
    res.render("joined", { pageTitle: "Welcome", name: saved.name });
  } catch (error) {
    console.log(`Could not save the subscriber: ${error.message}`);
    let status = 500,
      problem = "Sorry, something went wrong. Please try again later.";
    if (error.name === "ValidationError") {
      status = 400;
      problem = "Please check your name and email.";
    }
    if (error.code === 11000) {
      status = 400;
      problem = "That email is already on our list.";
    }
    res.status(status).send(`${problem} <a href="/join">Back</a>`);
  }
};

exports.getAllSubscribers = async (req, res) => {
  const subscribers = await Subscriber.find().sort({ createdAt: -1 });
  res.render("subscribers", { pageTitle: "Subscribers", subscribers });
};