const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../db");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const result = await db.query(
      "SELECT user_id, name, email, password_hash, role FROM users WHERE LOWER(email) = LOWER($1)",
      [email.trim()]
    );
    const user = result.rows[0];

    if (!user || user.role !== "admin") {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const passwordMatches = await bcrypt.compare(password, user.password_hash);
    if (!passwordMatches) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = jwt.sign(
      { userId: user.user_id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "2h" }
    );

    res.json({
      message: "Login successful.",
      token,
      user: { userId: user.user_id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    next(error);
  }
});

router.get("/me", requireAdmin, async (req, res, next) => {
  try {
    const result = await db.query(
      "SELECT user_id, name, email, role FROM users WHERE user_id = $1",
      [req.user.userId]
    );
    if (!result.rows[0]) return res.status(404).json({ message: "User not found." });
    res.json({ user: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
