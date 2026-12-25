"use strict";

const path = require("path");

const page = name => path.join(__dirname, "..", "public", name);

exports.pageNotFound = (req, res) => res.status(404).sendFile(page("404.html"));

exports.logErrors = (error, req, res, next) => {
  console.error(error.stack);
  next(error);
};

exports.internalError = (error, req, res, next) => {
  res.status(500).sendFile(page("500.html"));
};