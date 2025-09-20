const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const app = express();
const courseRouter = require("./Routers/course-Routers");
const userRouter = require("./Routers/User-Routers");
const path = require("path");
const url = process.env.Moongose_URL;
const PORT = process.env.Express_Port || 4000;

console.log("Connecting to MongoDB at:", url);
app.use(cors());

mongoose
  .connect(url)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Error connecting to MongoDB:", err));

app.use(express.json());
app.use("/api/courses", courseRouter);
app.use("/api/users", userRouter);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// 404 handler
app.use((req, res) => {
  res
    .status(404)
    .json({ status: "fail", message: "This route does not exist", data: null });
});
app.use((err, req, res, next) => {
  res.json({
    status: err.statusText,
    message: err.message || "An error occurred",
    code: err.code || 500,
    data: null,
  });
});
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
