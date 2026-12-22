"use strict";

const port = 3000,
  http = require("http"),
  { StatusCodes } = require("http-status-codes"),
  team = require("./team"),
  app = http.createServer((request, response) => {
    console.log(`Received a request: ${request.method} ${request.url}`);
    response.writeHead(StatusCodes.OK, {
      "Content-Type": "text/html; charset=utf-8"
    });
    const responseMessage = `<h1>${team.name}</h1><p>Football team in ${team.city}</p>`;
    response.write(responseMessage);
    response.end();
    console.log(`Sent a response: ${responseMessage}`);
  });

app.listen(port);
console.log(`The server has started and is listening on port number: ${port}`);