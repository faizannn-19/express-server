const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize");

const Course = sequelize.define(
  "Course",
  {
    name: DataTypes.STRING,
  },
  {
    tableName: "courses",
    timestamps: false,
  },
);

module.exports = Course;
