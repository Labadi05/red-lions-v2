"use strict";

const express = require("express"),
  layouts = require("express-ejs-layouts"),
  methodOverride = require("method-override"),
  session = require("express-session"),
  flash = require("connect-flash"),
  crypto = require("crypto"),
  app = express();

app.set("port", process.env.PORT || 3000);

const homeController = require("./controllers/homeController");
const messagesController = require("./controllers/messagesController");
const errorController = require("./controllers/errorController");
const subscribersController = require("./controllers/subscribersController");
const usersController = require("./controllers/usersController");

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
// lets a form send PUT and DELETE
app.use(methodOverride("_method"));
// sessions remember a visitor between requests
app.use(session({
  secret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex"),
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 }
}));
app.use(flash());

// hands any waiting messages to the views
app.use((req, res, next) => {
  res.locals.flashMessages = req.session.flash ? req.flash() : {};
  next();
});

app.get("/", homeController.showHome);
app.get("/squad", homeController.showSquad);
app.get("/squad/:number", homeController.showPlayer);
app.get("/contact", homeController.showContact);
app.post("/contact", messagesController.saveMessage);

if (!process.env.RENDER) {
  app.get("/messages", messagesController.getAllMessages);
}

app.get("/matches", homeController.showMatches);
app.get("/join", subscribersController.showJoinForm);
app.post("/join", subscribersController.saveSubscriber);
if (!process.env.RENDER) {
  app.get("/subscribers", subscribersController.getAllSubscribers);
}
if (!process.env.RENDER) {
  app.use("/admin/players", require("./routes/playerRoutes"));
  app.use("/admin", require("./routes/adminRoutes"));
  app.get("/users/new", usersController.new);
  app.post("/users/create", usersController.create);
  app.get("/users/:id", usersController.show);
  app.get("/users/:id/edit", usersController.edit);
  app.put("/users/:id/update", usersController.update);
  app.delete("/users/:id/delete", usersController.delete);
  app.get("/users", usersController.index);
}

app.use(errorController.pageNotFound);
app.use(errorController.logErrors);
app.use(errorController.internalError);

// MongoDB connection
const mongoose = require("mongoose");
const dbURL = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/red_lions_db";

mongoose.connect(dbURL, { serverSelectionTimeoutMS: 5000 })
  .then(() => console.log("Connected to MongoDB"))
  .catch(error => console.log(`Database error: ${error.message}`));


app.listen(app.get("port"), () => {
  console.log(`The Express.js server is listening on port number: ${app.get("port")}`);
});