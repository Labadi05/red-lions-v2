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

const { MongoClient } = require("mongodb");
const dbURL = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";

const connectToDatabase = async () => {
  const client = new MongoClient(dbURL, { serverSelectionTimeoutMS: 5000 });
  try {
    await client.connect();
    const contacts = client.db("red_lions_db").collection("contacts");
    console.log(await contacts.find().toArray());
  } catch (error) {
    console.log(`Database not available: ${error.message}`);
  } finally {
    await client.close();
  }
};

connectToDatabase();


app.listen(app.get("port"), () => {
  console.log(`The Express.js server is listening on port number: ${app.get("port")}`);
});