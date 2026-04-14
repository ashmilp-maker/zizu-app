const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const pool = require("./db");

// Middleware
app.use(cors());
app.use(express.json());

// GET all users
app.get("/users", async (req, res) => {
  try {
    console.log("USERS ROUTE HIT"); // 🔍 debug log

    const result = await pool.query("SELECT * FROM users ORDER BY id ASC");

    res.json(result.rows);
  } catch (err) {
    console.error("GET ERROR:", err.message);
    res.status(500).json({ error: err.message }); // ❗ VERY IMPORTANT
  }
});

// POST new user
app.post("/users", async (req, res) => {
  try {
    const { name, email } = req.body;

    const result = await pool.query(
      "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
      [name, email]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error("POST ERROR:", err.message);
    res.status(500).json({ error: err.message }); // ❗ VERY IMPORTANT
  }
});

// Test route
app.get("/", (req, res) => {
  res.send("Server running 🚀");
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});