const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors({
  origin: ["http://localhost:3000", "http://localhost:3001"],
  credentials: true
}));
app.use(express.json());

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "✅ Backend is running!", timestamp: new Date() });
});

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));

// 404 handler
app.use((req, res) => {
  res.status(404).json({ msg: "Endpoint not found" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(err.status || 500).json({ 
    msg: "Server error", 
    error: process.env.NODE_ENV === "development" ? err.message : "Internal server error"
  });
});

module.exports = app;