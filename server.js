const express = require("express");

const app = express();

app.get("/welcome/:username", (req, res) => {
  const username = req.params.username;
  const role = req.query.role;

  res.type("text").send(`Welcome ${username}, your role is ${role}`);
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
