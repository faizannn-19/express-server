const express = require("express");
const router = express.Router();
const controller = require("../controllers/cartController");

router.get("/:userId", controller.getCartForUser);
router.post("/:userId", controller.addProductToCart);

module.exports = router;
