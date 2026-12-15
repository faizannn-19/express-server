const express = require("express");
const { Op } = require("sequelize");
const User = require("../models/User");
const Bus = require("../models/Bus");

const router = express.Router();

router.post("/users", async (req, res, next) => {
  try {
    const { name, email } = req.body;
    const user = await User.create({ name, email });
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
});

router.get("/users", async (req, res, next) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    next(error);
  }
});

router.post("/buses", async (req, res, next) => {
  try {
    const { busNumber, totalSeats, availableSeats } = req.body;

    const bus = await Bus.create({
      busNumber,
      totalSeats,
      availableSeats,
    });

    res.status(201).json(bus);
  } catch (error) {
    next(error);
  }
});

router.get("/buses/available/:seats", async (req, res, next) => {
  try {
    const seats = Number(req.params.seats);

    const buses = await Bus.findAll({
      where: {
        availableSeats: {
          [Op.gt]: seats,
        },
      },
    });

    res.json(buses);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
