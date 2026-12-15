const sequelize = require("./config/sequelize");
const Employee = require("./models/Employee");

async function performCRUD() {
  try {
    await sequelize.sync();

    // INSERT
    const employee = await Employee.create({
      name: "Virat Kohli",
      email: "virat@example.com",
    });

    console.log("Inserted:", employee.toJSON());

    // READ ALL
    const employees = await Employee.findAll();
    console.log(
      "All employees:",
      employees.map((e) => e.toJSON()),
    );

    // READ BY ID
    const record = await Employee.findByPk(employee.id);
    console.log("Employee:", record.toJSON());

    // UPDATE
    await Employee.update(
      {
        name: "King Kohli",
        email: "king@example.com",
      },
      {
        where: { id: employee.id },
      },
    );

    console.log("Employee updated");

    const updated = await Employee.findByPk(employee.id);
    console.log("Updated:", updated.toJSON());

    // DELETE
    await Employee.destroy({
      where: { id: employee.id },
    });

    console.log("Employee deleted");

    const remaining = await Employee.findAll();
    console.log(
      "Remaining employees:",
      remaining.map((e) => e.toJSON()),
    );
  } catch (error) {
    console.error(error);
  } finally {
    await sequelize.close();
  }
}

performCRUD();
