"use strict";

const port = 3000,
  http = require("http"),
  { StatusCodes } = require("http-status-codes"),
  team = require("./team"),
  app = http.createServer();

const routes = {
  "/": `<h1>${team.name}</h1><p>Football team in ${team.city}</p>`,
  "/squad": "<h1>Our Squad</h1><p>Player profiles are coming soon.</p>",
  "/contact": "<h1>Contact Us</h1><p>Want to play or support us? Get in touch.</p>"
};

app.on("request", (req, res) => {
  const body = [];
  req.on("data", chunk => body.push(chunk));
  req.on("end", () => {
    console.log(`${req.method} ${req.url}`);
    if (body.length) console.log(`Body: ${Buffer.concat(body).toString()}`);

    const page = routes[req.url];
    res.writeHead(page ? StatusCodes.OK : StatusCodes.NOT_FOUND, {
      "Content-Type": "text/html; charset=utf-8"
    });
    res.end(page || "<h1>Sorry, the page you are looking for is not here.</h1>");
  });
});

app.listen(port);
console.log(`The server has started and is listening on port number: ${port}`);