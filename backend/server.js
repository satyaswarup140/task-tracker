// server.js
const express = require("express");
const cors = require("cors");
const { initDB } = require("./src/db/database");
const taskRoutes = require("./src/routes/tasks.router");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database
initDB();

// Routes
app.use("/api/tasks", taskRoutes);

// Root endpoint
app.get("/", (req, res) => {
  res.send("Task Tracker Backend is running 🚀");
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
