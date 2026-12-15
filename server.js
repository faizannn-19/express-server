require("./config/db");
const busBookingRoutes = require("./routes/busBookingRoutes");
const studentRoutes = require("./routes/studentRoutes");
const busRoutes = require("./routes/busRoutes");
const errorHandler = require("./middleware/errorHandler");
const path = require("path");
const express = require("express");
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");

const app = express();

app.use(express.json());
app.use("/buses", busRoutes);
app.use("/users", userRoutes);
app.use("/products", productRoutes);
app.use("/cart", cartRoutes);
app.get("/api/products", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "products.html"));
});

app.post("/api/products", (req, res) => {
  console.log(req.body);
  res.json(req.body);
});
app.use("/students", studentRoutes);
app.use("/", busBookingRoutes);
app.use((req, res, next) => {
  const error = new Error("Page not found");
  error.statusCode = 404;
  next(error);
});

app.use(errorHandler);
app.listen(4000, () => {
  console.log("Server is running on port 4000");
});
