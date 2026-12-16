const sequelize = require("./config/sequelize");
const Student = require("./models/Student");
const Course = require("./models/Course");

Student.belongsToMany(Course, {
  through: "StudentCourses",
  foreignKey: "studentId",
  otherKey: "courseId",
});

Course.belongsToMany(Student, {
  through: "StudentCourses",
  foreignKey: "courseId",
  otherKey: "studentId",
});

async function run() {
  try {
    await sequelize.sync();

    const student1 = await Student.create({
      name: "Rahul",
      email: "rahul@example.com",
      age: 21,
    });

    const student2 = await Student.create({
      name: "Aman",
      email: "aman@example.com",
      age: 22,
    });

    const course1 = await Course.create({
      name: "JavaScript",
    });

    const course2 = await Course.create({
      name: "MySQL",
    });

    await student1.addCourses([course1, course2]);
    await student2.addCourse(course1);

    const students = await Student.findAll({
      include: Course,
    });

    console.log(JSON.stringify(students, null, 2));
    console.log("Association created successfully");
  } catch (error) {
    console.error(error);
  } finally {
    await sequelize.close();
  }
}

run();
