const User = require("../models/AppointmentUser");

exports.addUser = async (req, res, next) => {
  try {
    const { name, email, phone } = req.body;

    const user = await User.create({
      name,
      email,
      phone,
    });

    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
};

exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    next(error);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const deleted = await User.destroy({
      where: { id: req.params.id },
    });

    if (!deleted) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json({ message: "User deleted" });
  } catch (error) {
    next(error);
  }
};
