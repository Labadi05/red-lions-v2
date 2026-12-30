"use strict";

const router = require("express").Router(),
  playersController = require("../controllers/playersController");

router.get("/", playersController.index);
router.get("/new", playersController.new);
router.post("/", playersController.create);
router.post("/import", playersController.importPhotos);
router.get("/:id/edit", playersController.edit);
router.put("/:id", playersController.update);
router.delete("/:id", playersController.delete);

module.exports = router;
