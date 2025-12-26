const express = require("express");
const cors = require("cors");

const app = express();

// ✅ Middleware FIRST
app.use(cors());
app.use(express.json());

// ✅ Routes
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/teacher", require("./routes/teacher.routes"));
app.use("/api/student", require("./routes/student.routes"));

// ✅ Test route
app.get("/", (req, res) => {
  res.send("ACC backend running");
});

module.exports = app;
