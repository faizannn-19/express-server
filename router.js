const express = require("express");
const router = express.Router();

const students = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" },
];

const courses = [
  { id: 1, name: "Frontend", description: "HTML, CSS, JS, React" },
  { id: 2, name: "Backend", description: "Node.js, Express, MongoDB" },
];

router.get("/", (req, res) => {
  res.send("Welcome to the Student & Course Portal API!");
});

router.get("/students", (req, res) => {
  res.send("Students: " + students.map((s) => s.name).join(", "));
});

router.get("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));

  if (!student) {
    return res.status(404).send("Student not found");
  }

  res.send(`Student: ${student.name}`);
});

router.get("/courses", (req, res) => {
  res.send("Courses: " + courses.map((c) => c.name).join(", "));
});

router.get("/courses/:id", (req, res) => {
  const course = courses.find((c) => c.id === Number(req.params.id));

  if (!course) {
    return res.status(404).send("Course not found");
  }

  res.send(`Course: ${course.name}, Description: ${course.description}`);
});

module.exports = router;
