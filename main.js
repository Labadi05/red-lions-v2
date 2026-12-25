"use strict";

const port = 3000,
  express = require("express"),
  layouts = require("express-ejs-layouts"),
  app = express();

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

app.use(errorController.pageNotFound);
app.use(errorController.logErrors);
app.use(errorController.internalError);


app.listen(port, () => {
  console.log(`The Express.js server is listening on port number: ${port}`);
});