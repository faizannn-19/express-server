exports.getAllUsers = (req, res, next) => {
  res.send("Fetching all users");
};

exports.addUser = (req, res, next) => {
  res.send("Adding a new user");
};

exports.getUserById = (req, res, next) => {
  const id = req.params.id;

  if (!/^\d+$/.test(id)) {
    const error = new Error("Invalid user ID");
    error.statusCode = 400;
    return next(error);
  }

  res.send(`Fetching user with ID: ${id}`);
};
