const express = require("express");
const router = express.Router();
const controller = require("../controllers/userController");

router.get("/", controller.getAllUsers);
router.post("/", controller.addUser);
router.get("/:id", controller.getUserById);

module.exports = router;
