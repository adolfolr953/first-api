const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const kodersRoutes = require("./routes/koders.routes");

const mentorsRouts = require("./routes/mentors.routes");

const generationsRoutes = require("./routes/generations.routes");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use("/koders", kodersRoutes);

app.use("/mentors", mentorsRouts);

app.use("/generations", generationsRoutes);

app.get("/", (req, resp) => {
  resp.json({
    success: true,
    message: "KodersAPI",
  });
});

app.get("/mentors", (req, res) => {
  res.json({ success: true, message: "MentorsAPI" });
});

app.get("/generations", (req, res) => {
  res.json({ success: true, message: "GenerationsAPI" });
});

module.exports = app;
