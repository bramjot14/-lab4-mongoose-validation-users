const express = require("express");
const User = require("./models/User");

const router = express.Router();

// POST http://localhost:8081/users
router.post("/", async (req, res) => {
  try {
    const created = await User.create(req.  body);
    res.status(201).json({ message: "User created", data: created });
  } catch (err) {
    // Mongoose validation errors
    if (err.name === "ValidationError") {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ message: "Validation failed", errors });
    }

    // Unique email (E11000) or our post-save error
    if (String(err.message).toLowerCase().includes("unique") || err.code === 11000) {
      return res.status(400).json({ message: "Validation failed", errors: ["email must be unique"] });
    }

    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
