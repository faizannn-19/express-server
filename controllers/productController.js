const productService = require("../services/productService");

exports.getAllProducts = (req, res) => {
  res.send(productService.getAllProducts());
};

exports.getProductById = (req, res) => {
  res.send(productService.getProductById(req.params.id));
};

exports.addProduct = (req, res) => {
  res.send(productService.addProduct());
};
