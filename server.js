const express = require("express");
const router = require("./router");

const app = express();

app.use(express.json());

app.use("/", router);

app.use((req, res) => {
  res.status(404).send("Page not found");
});

app.listen(4000, () => {
  console.log("Server is running on port 4000");
});
