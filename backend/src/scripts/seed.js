require("dotenv").config();
const bcrypt = require("bcryptjs");
const db = require("../db");

async function main() {
  const name = process.env.ADMIN_NAME || "Market Administrator";
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in your .env file first.");
  }
  if (password.length < 12) {
    throw new Error("ADMIN_PASSWORD must be at least 12 characters.");
  }

  const passwordHash = await bcrypt.hash(password, 12);
  await db.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (email) DO UPDATE
     SET name = EXCLUDED.name, password_hash = EXCLUDED.password_hash`,
    [name, email.toLowerCase(), passwordHash]
  );

  const eventCount = await db.query("SELECT COUNT(*)::int AS count FROM events");
  if (eventCount.rows[0].count === 0) {
    await db.query(
      `INSERT INTO events (event_name, description, event_date, start_time, end_time, location)
       VALUES
       ('Christmas Lights Switch-On', 'Join the community for the festive lights switch-on.', '2026-12-01', '17:00', '19:00', 'Paisley Town Centre'),
       ('Christmas Craft Workshop', 'A family-friendly seasonal craft workshop.', '2026-12-03', '11:00', '13:00', 'Market Event Tent')`
    );
  }

  const stallCount = await db.query("SELECT COUNT(*)::int AS count FROM stalls");
  if (stallCount.rows[0].count === 0) {
    await db.query(
      `INSERT INTO stalls (stall_name, category, description, location)
       VALUES
       ('The Gingerbread House', 'Food', 'Freshly baked gingerbread and festive treats.', 'Market Lane'),
       ('Handmade Christmas Gifts', 'Crafts', 'Locally made decorations and gifts.', 'Craft Corner'),
       ('Winter Warmers', 'Drinks', 'Hot chocolate and seasonal drinks.', 'Food Court')`
    );
  }

  console.log("Admin account and sample records are ready.");
  await db.pool.end();
}

main().catch(async (error) => {
  console.error("Seeding failed:", error.message);
  await db.pool.end();
  process.exit(1);
});
