const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const logger = require("./middleware/logger");

dotenv.config();
const app = express();

// Middleware
app.use(express.json()); // JSON parsing
app.use(logger); // Custom logger middleware

// Serve static HTML file
app.use(express.static(path.join(__dirname, "public")));

// GET /
app.get("/", (req, res) => {
  res.send("My Week 2 API!");
});

// POST /user
app.post("/user", (req, res) => {
  const { name, email } = req.body;

  // Error handling
  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required" });
  }

  res.send(`Hello, ${name}!`);
});

// GET /user/:id
app.get("/user/:id", (req, res) => {
  const { id } = req.params;
  res.send(`User ${id} profile`);
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT} 🚀`));
