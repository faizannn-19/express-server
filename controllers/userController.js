const db = require("../config/db");

exports.getAllUsers = (req, res, next) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err) return next(err);
    res.json(result);
  });
};

exports.getUserById = (req, res, next) => {
  db.query(
    "SELECT * FROM users WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) return next(err);

      if (result.length === 0) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      res.json(result[0]);
    },
  );
};

exports.addUser = (req, res, next) => {
  const { name, email } = req.body;

  db.query(
    "INSERT INTO users (name, email) VALUES (?, ?)",
    [name, email],
    (err, result) => {
      if (err) return next(err);

      console.log("User inserted:", result.insertId);

      res.status(201).json({
        message: "User added successfully",
        id: result.insertId,
      });
    },
  );
};

exports.updateUser = (req, res, next) => {
  const { name, email } = req.body;
  const id = req.params.id;

  db.query(
    "UPDATE users SET name = ?, email = ? WHERE id = ?",
    [name, email, id],
    (err, result) => {
      if (err) return next(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      console.log("User updated:", id);

      res.json({
        message: "User updated successfully",
      });
    },
  );
};

exports.deleteUser = (req, res, next) => {
  const id = req.params.id;

  db.query("DELETE FROM users WHERE id = ?", [id], (err, result) => {
    if (err) return next(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    console.log("User deleted:", id);

    res.json({
      message: "User deleted successfully",
    });
  });
};
