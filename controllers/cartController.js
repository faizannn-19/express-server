exports.getCartForUser = (req, res, next) => {
  const userId = req.params.userId;

  if (!/^\d+$/.test(userId)) {
    const error = new Error("Invalid user ID");
    error.statusCode = 400;
    return next(error);
  }

  res.send(`Fetching cart for user with ID: ${userId}`);
};

exports.addProductToCart = (req, res, next) => {
  const userId = req.params.userId;

  if (!/^\d+$/.test(userId)) {
    const error = new Error("Invalid user ID");
    error.statusCode = 400;
    return next(error);
  }

  res.send(`Adding product to cart for user with ID: ${userId}`);
};
