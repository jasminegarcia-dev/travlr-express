const express = require("express");
const path = require("path");
const cors = require("cors");

require("./app_server/models/db");

// NEW: auth routes
const authRoutes = require("./app_api/routes/auth");

const travelerRouter = require("./app_server/routes/traveler");
const apiRouter = require("./app_server/routes/api");

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// View Engine
app.set("views", path.join(__dirname, "app_server/views"));
app.set("view engine", "pug");

// Routes
app.use("/", travelerRouter);

// API routes
app.use("/api", apiRouter);

// NEW: login route (POST /api/login)
app.use("/api", authRoutes);

// Static files
app.use(express.static("public"));

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});