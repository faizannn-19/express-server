const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize");

module.exports = sequelize.define(
  "Booking",
  {
    seatNumber: DataTypes.INTEGER,
  },
  {
    tableName: "bookings",
    timestamps: false,
  },
);
