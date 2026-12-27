"use strict";

const Message = require("../models/message");

exports.getAllMessages = async (req, res) => {
  const messages = await Message.find().sort({ sentAt: -1 });
  res.render("messages", { pageTitle: "Messages", messages });
};

exports.saveMessage = async (req, res) => {
  try {
    const saved = await Message.create({
      name: req.body.name,
      message: req.body.message
    });
    res.render("thanks", { pageTitle: "Thank you", name: saved.name });
  } catch (error) {
    console.log(`Could not save the message: ${error.message}`);
    res.status(500).send('Sorry, your message was not saved. <a href="/contact">Try again</a>');
  }
};