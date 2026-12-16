const express = require("express");
const router = express.Router();
const controller = require("../controllers/bookingController");

router.post("/bookings", controller.createBooking);

router.get("/users/:id/bookings", controller.getUserBookings);

router.get("/buses/:id/bookings", controller.getBusBookings);

module.exports = router;
