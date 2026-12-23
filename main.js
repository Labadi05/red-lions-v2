"use strict";

const port = 3000,
  http = require("http"),
  fs = require("fs"),
  { StatusCodes } = require("http-status-codes"),
  router = require("./router");

// 6.1 and 6.2: read a file from disk and send it with the right content type
const serveFile = (path, contentType) => (req, res) => {
  fs.readFile(path, (error, data) => {
    if (error) {
      console.log(error);
      res.writeHead(StatusCodes.INTERNAL_SERVER_ERROR, { "Content-Type": "text/plain" });
      return res.end("Something went wrong.");
    }
    res.writeHead(StatusCodes.OK, { "Content-Type": contentType });
    res.end(data);
  });
};

const html = "text/html; charset=utf-8";

router.get("/", serveFile("views/index.html", html));
router.get("/squad", serveFile("views/squad.html", html));
router.get("/contact", serveFile("views/contact.html", html));
router.get("/style.css", serveFile("public/css/style.css", "text/css"));
router.get("/logo.png", serveFile("public/images/logo.png", "image/png"));
router.get("/favicon.png", serveFile("public/images/favicon.png", "image/png"));

http.createServer(router.handle).listen(port);
console.log(`The server has started and is listening on port number: ${port}`);
