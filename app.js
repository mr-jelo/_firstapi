const express = require("express");
const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", studentRoutes);

app.get("/", (req, res) => {
  res.send("API is working!");
});

module.exports = app;