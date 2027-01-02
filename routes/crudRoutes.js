"use strict";

const express = require("express");

// the same six routes for any controller
module.exports = controller => {
  const router = express.Router();

  router.get("/", controller.index);
  router.get("/new", controller.new);
  router.post("/", controller.create);
  router.get("/:id/edit", controller.edit);
  router.put("/:id", controller.update);
  router.delete("/:id", controller.delete);

  return router;
};
