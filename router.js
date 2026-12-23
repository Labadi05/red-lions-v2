"use strict";

// 6.3: all routing logic lives in this module
const { StatusCodes } = require("http-status-codes");

const routes = {
  GET: {},
  POST: {}
};

exports.handle = (req, res) => {
  const url = req.url.split("?")[0]; // ignore anything after "?"
  console.log(`${req.method} ${url}`);
  const action = routes[req.method] && routes[req.method][url];

  if (action) {
    action(req, res);
  } else {
    res.writeHead(StatusCodes.NOT_FOUND, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<h1>Sorry, the page you are looking for is not here.</h1>");
  }
};

exports.get = (url, action) => {
  routes.GET[url] = action;
};

exports.post = (url, action) => {
  routes.POST[url] = action;
};
