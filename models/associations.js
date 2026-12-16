const User = require("./User");
const Post = require("./Post");
const Bus = require("./Bus");
const Booking = require("./Booking");

// Existing User-Post association
User.hasMany(Post, {
  foreignKey: "userId",
});

Post.belongsTo(User, {
  foreignKey: "userId",
});

// User-Booking association
User.hasMany(Booking, {
  foreignKey: "userId",
});

Booking.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

// Bus-Booking association
Bus.hasMany(Booking, {
  foreignKey: "busId",
});

Booking.belongsTo(Bus, {
  foreignKey: "busId",
  as: "bus",
});

module.exports = { User, Post, Bus, Booking };
