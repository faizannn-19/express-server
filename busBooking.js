const sequelize = require("./config/sequelize");
const { Op } = require("sequelize");

const User = require("./models/User");
const Bus = require("./models/Bus");
require("./models/Booking");
require("./models/Payment");

async function main() {
  try {
    await sequelize.sync();

    await User.create({
      name: "MS Dhoni",
      email: "dhoni@example.com",
    });

    await User.create({
      name: "Virat Kohli",
      email: "virat@example.com",
    });

    await User.create({
      name: "Rohit Sharma",
      email: "rohit@example.com",
    });

    await Bus.create({
      busNumber: "KA09AB1234",
      totalSeats: 50,
      availableSeats: 30,
    });

    await Bus.create({
      busNumber: "KA09AB5678",
      totalSeats: 40,
      availableSeats: 8,
    });

    console.log("Sample data inserted");

    const users = await User.findAll();
    console.log(
      "Users:",
      users.map((u) => u.toJSON()),
    );

    const buses = await Bus.findAll({
      where: {
        availableSeats: {
          [Op.gt]: 10,
        },
      },
    });

    console.log(
      "Available buses:",
      buses.map((b) => b.toJSON()),
    );
  } catch (error) {
    console.error(error);
  } finally {
    await sequelize.close();
  }
}

main();
