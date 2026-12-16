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
const appointmentRoutes = require("./routes/appointmentRoutes");
const AppointmentUser = require("./models/AppointmentUser");

app.use("/appointments", appointmentRoutes);

app.get("/appointment", (req, res) => {
  res.sendFile(__dirname + "/views/appointment.html");
});

AppointmentUser.sync()
  .then(() => console.log("Appointment table ready"))
  .catch(console.error);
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
require("./models/associations");

const postRoutes = require("./routes/postRoutes");

app.use("/posts", postRoutes);
const bookingRoutes = require("./routes/bookingRoutes");

app.use("/", bookingRoutes);
const expenseRoutes = require("./routes/expenseRoutes");

app.use("/expenses", expenseRoutes);
app.get("/expense", (req, res) => {
  res.sendFile(require("path").join(__dirname, "views", "expense.html"));
});

app.use((req, res, next) => {
  const error = new Error("Page not found");
  error.statusCode = 404;
  next(error);
});

app.use(errorHandler);
app.listen(4000, () => {
  console.log("Server is running on port 4000");
});
