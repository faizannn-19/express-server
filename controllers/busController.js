const db = require("../config/db");

exports.addBus = (req, res, next) => {
  const { busNumber, totalSeats, availableSeats } = req.body;

  db.query(
    "INSERT INTO buses (busNumber, totalSeats, availableSeats) VALUES (?, ?, ?)",
    [busNumber, totalSeats, availableSeats],
    (err, result) => {
      if (err) return next(err);

      res.status(201).json({
        message: "Bus added successfully",
        id: result.insertId,
      });
    },
  );
};

exports.getAvailableBuses = (req, res, next) => {
  db.query(
    "SELECT * FROM buses WHERE availableSeats > ?",
    [req.params.seats],
    (err, result) => {
      if (err) return next(err);
      res.json(result);
    },
  );
};
