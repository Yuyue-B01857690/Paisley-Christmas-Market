
require("dotenv").config();

const { Pool } = require("pg");

const useSSL = process.env.DB_SSL === "true";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing. Please check your .env file.");
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: useSSL ? { rejectUnauthorized: false } : false
});

pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL pool error:", error);
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  getClient: () => pool.connect(),
  pool
};
