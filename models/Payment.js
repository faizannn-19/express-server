const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize");

module.exports = sequelize.define(
  "Payment",
  {
    amountPaid: DataTypes.DECIMAL(10, 2),
    paymentStatus: DataTypes.STRING,
  },
  {
    tableName: "payments",
    timestamps: false,
  },
);
