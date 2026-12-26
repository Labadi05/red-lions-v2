"use strict";

const express = require("express"),
  layouts = require("express-ejs-layouts"),
  app = express();

app.set("port", process.env.PORT || 3000);

const homeController = require("./controllers/homeController");
const errorController = require("./controllers/errorController");

// render .ejs views inside views/layout.ejs
app.set("view engine", "ejs");
app.use(layouts);

// middleware: runs for every request, before the routes
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// serves the CSS, logo and player photos
app.use(express.static("public/css"));
app.use(express.static("public/images"));

// reads the data sent by HTML forms into req.body
app.use(express.urlencoded({ extended: false }));

app.get("/", homeController.showHome);
app.get("/squad", homeController.showSquad);
app.get("/squad/:number", homeController.showPlayer);
app.get("/contact", homeController.showContact);
app.post("/contact", homeController.receiveMessage);
app.get("/matches", homeController.showMatches);

app.use(errorController.pageNotFound);
app.use(errorController.logErrors);
app.use(errorController.internalError);

// MongoDB connection
const mongoose = require("mongoose");
const Message = require("./models/message");
const dbURL = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/red_lions_db";

const connectToDatabase = async () => {
  try {
    await mongoose.connect(dbURL, { serverSelectionTimeoutMS: 5000 });
    console.log("Connected to MongoDB");

    const existing = await Message.findOne({ name: "Test Fan" });
    if (!existing) await Message.create({ name: "Test Fan", message: "Go Lions!" });

    console.log(await Message.find());
  } catch (error) {
    console.log(`Database error: ${error.message}`);
  }
};

connectToDatabase();


app.listen(app.get("port"), () => {
  console.log(`The Express.js server is listening on port number: ${app.get("port")}`);
});