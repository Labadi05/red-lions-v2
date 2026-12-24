"use strict";

const port = 3000,
  express = require("express"),
  path = require("path"),
  app = express();

// middleware: runs for every request, before the routes
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// serves the CSS, logo and player photos
app.use(express.static("public/css"));
app.use(express.static("public/images"));

const view = name => path.join(__dirname, "views", name);

app.get("/", (req, res) => res.sendFile(view("index.html")));
app.get("/squad", (req, res) => res.sendFile(view("squad.html")));
app.get("/contact", (req, res) => res.sendFile(view("contact.html")));

app.listen(port, () => {
  console.log(`The Express.js server is listening on port number: ${port}`);
});