require("./models/Expense");
require("./models/associations");
const sequelize = require("./config/sequelize");
require("./models/Employee");

async function initialize() {
  try {
    await sequelize.authenticate();
    console.log("Database connected");

    await sequelize.sync();
    console.log("Table created successfully");
  } catch (error) {
    console.error(error);
  } finally {
    await sequelize.close();
  }
}

initialize();
