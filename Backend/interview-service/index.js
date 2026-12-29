require("dotenv").config();

const express = require("express");
const path = require("path");
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");

const interviewRoutes = require("./routes/interview.routes");

const app = express();
app.use(helmet());

app.use(morgan("dev"));
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 5002;
const endpoint = "/interview-management/api";

app.use(endpoint, interviewRoutes);

app.use((err, req, res, next) => {
  const statusCode = err.status || err.statusCode || 500;

  const payload = {
    status: statusCode,
    message: err.message || "Internal Server Error",
  };

  if (err.details !== undefined) {
    payload.details = err.details;
  }

  res.status(statusCode).json(payload);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
