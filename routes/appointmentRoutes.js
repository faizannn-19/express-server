const express = require("express");
const controller = require("../controllers/appointmentController");

const router = express.Router();

router.post("/", controller.addUser);
router.get("/", controller.getUsers);
router.delete("/:id", controller.deleteUser);

module.exports = router;
