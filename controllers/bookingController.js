const { User, Bus, Booking } = require("../models/associations");

exports.createBooking = async (req, res, next) => {
  try {
    const { userId, busId, seatNumber } = req.body;

    const booking = await Booking.create({
      userId,
      busId,
      seatNumber,
    });

    res.status(201).json(booking);
  } catch (error) {
    next(error);
  }
};

exports.getUserBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.findAll({
      where: { userId: req.params.id },
      attributes: ["id", "seatNumber"],
      include: [
        {
          model: Bus,
          as: "bus",
          attributes: ["busNumber"],
        },
      ],
    });

    res.json(bookings);
  } catch (error) {
    next(error);
  }
};

exports.getBusBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.findAll({
      where: { busId: req.params.id },
      attributes: ["id", "seatNumber"],
      include: [
        {
          model: User,
          as: "user",
          attributes: ["name", "email"],
        },
      ],
    });

    res.json(bookings);
  } catch (error) {
    next(error);
  }
};
