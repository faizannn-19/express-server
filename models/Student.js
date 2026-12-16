const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize");

const Student = sequelize.define(
  "Student",
  {
    name: DataTypes.STRING,
    email: {
      type: DataTypes.STRING,
      unique: true,
    },
    age: DataTypes.INTEGER,
  },
  {
    tableName: "students",
    timestamps: false,
  },
);

module.exports = Student;
