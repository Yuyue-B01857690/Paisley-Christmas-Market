
require("dotenv").config();

const db = require("../db");

async function testDatabase() {
  try {
    const result = await db.query(`
      SELECT
        current_database() AS database_name,
        NOW() AS connected_at
    `);

    console.log("Database connected successfully!");
    console.log("Database:", result.rows[0].database_name);
    console.log("Connected at:", result.rows[0].connected_at);
  } catch (error) {
    console.error("Database connection failed:");
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await db.pool.end();
  }
}

testDatabase();
