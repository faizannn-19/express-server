const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize");

const Post = sequelize.define(
  "Post",
  {
    title: DataTypes.STRING,
    content: DataTypes.TEXT,
  },
  {
    tableName: "posts",
    timestamps: false,
  },
);

module.exports = Post;
