require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const authRoutes = require("./routes/auth");
const stallRoutes = require("./routes/stalls");
const eventRoutes = require("./routes/events");
const applicationRoutes = require("./routes/applications");
const adminRoutes = require("./routes/admin");

const app = express();
const PORT = process.env.PORT || 5000;

if (!process.env.DATABASE_URL || !process.env.JWT_SECRET) {
  console.error("Missing DATABASE_URL or JWT_SECRET. Check your .env file.");
  process.exit(1);
}

app.use(helmet());
app.use(cors
({
  origin: [
    "https://paisley-christmas-market-nousv87yb-wwj01.vercel.app",
    "https://paisley-christmas-market-3dc7iv5rw-wwj01.vercel.app",
    "https://paisley-christmas-market-xi.vercel.app",
    "https://paisley-christmas-market-81fx6se8x-wwj01.vercel.app"
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json({ limit: "1mb" }));

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Too many login attempts. Please try again later." }
});

app.get("/", (req, res) => {
  res.json({
    message: "Paisley Christmas Market API is running.",
    health: "/api/health"
  });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "API is healthy." });
});

app.use("/api/auth/login", loginLimiter);
app.use("/api/auth", authRoutes);
app.use("/api/stalls", stallRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/admin", adminRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

app.use((error, req, res, next) => {
  console.error(error);
  if (error.code === "23505") {
    return res.status(409).json({ message: "A record with this unique value already exists." });
  }
  if (error.code === "23503") {
    return res.status(400).json({ message: "Related record does not exist or is still in use." });
  }
  res.status(500).json({
    message: process.env.NODE_ENV === "production"
      ? "Internal server error."
      : error.message
  });
});

app.listen(PORT, () => {
  console.log(`Paisley API listening on http://localhost:${PORT}`);
});
