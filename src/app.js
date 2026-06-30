const express = require("express");
const cors = require("cors");

const userRoutes = require("./routes/user.routes");
const authRoutes = require("./routes/auth.routes");

const notFound = require("./middleware/notFound.middleware");
const errorHandler = require("./middleware/error.middleware");

const app = express();

app.use(cors());
app.use(express.json());

// Authentication Routes
app.use("/auth", authRoutes);

// User Routes
app.use("/users", userRoutes);

// 404 Middleware
app.use(notFound);

// Global Error Middleware
app.use(errorHandler);

module.exports = app;