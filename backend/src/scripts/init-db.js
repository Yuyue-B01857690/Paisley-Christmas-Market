require("dotenv").config();
const fs = require("fs");
const path = require("path");
const db = require("../db");

async function main() {
  const schemaPath = path.join(__dirname, "../../database/schema.sql");
  const sql = fs.readFileSync(schemaPath, "utf8");
  await db.query(sql);
  console.log("Database tables created successfully.");
  await db.pool.end();
}

main().catch(async (error) => {
  console.error("Database initialization failed:", error.message);
  await db.pool.end();
  process.exit(1);
});
