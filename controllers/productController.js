const productService = require("../services/productService");

exports.getAllProducts = (req, res, next) => {
  try {
    res.send(productService.getAllProducts());
  } catch (error) {
    next(error);
  }
};

exports.addProduct = (req, res, next) => {
  try {
    res.send(productService.addProduct(req.body));
  } catch (error) {
    next(error);
  }
};

exports.getProductById = (req, res, next) => {
  try {
    const id = req.params.id;

    if (!/^\d+$/.test(id)) {
      const error = new Error("Invalid product ID");
      error.statusCode = 400;
      throw error;
    }

    res.send(productService.getProductById(id));
  } catch (error) {
    next(error);
  }
};
