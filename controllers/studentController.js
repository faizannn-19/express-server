const db = require("../config/db");

// Add student
exports.addStudent = (req, res, next) => {
  const { name, email, age } = req.body;

  db.query(
    "INSERT INTO students (name, email, age) VALUES (?, ?, ?)",
    [name, email, age],
    (err, result) => {
      if (err) return next(err);

      console.log("Student inserted:", result.insertId);

      res.status(201).json({
        message: "Student added successfully",
        id: result.insertId,
      });
    },
  );
};

// Get all students
exports.getStudents = (req, res, next) => {
  db.query("SELECT * FROM students", (err, result) => {
    if (err) return next(err);
    res.json(result);
  });
};

// Get student by ID
exports.getStudentById = (req, res, next) => {
  db.query(
    "SELECT * FROM students WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) return next(err);

      if (result.length === 0) {
        return res.status(404).json({
          message: "Student not found",
        });
      }

      res.json(result[0]);
    },
  );
};

// Update student
exports.updateStudent = (req, res, next) => {
  const { name, email, age } = req.body;

  db.query(
    "UPDATE students SET name = ?, email = ?, age = COALESCE(?, age) WHERE id = ?",
    [name, email, age ?? null, req.params.id],
    (err, result) => {
      if (err) return next(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Student not found",
        });
      }

      console.log("Student updated:", req.params.id);

      res.json({
        message: "Student updated successfully",
      });
    },
  );
};

// Delete student
exports.deleteStudent = (req, res, next) => {
  db.query(
    "DELETE FROM students WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) return next(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Student not found",
        });
      }

      console.log("Student deleted:", req.params.id);

      res.json({
        message: "Student deleted successfully",
      });
    },
  );
};
