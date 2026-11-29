const express = require("express");
const db = require("../db");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

// Public: GET /api/stalls?category=Food&search=cake
router.get("/", async (req, res, next) => {
  try {
    const { category, search } = req.query;
    const conditions = ["s.status = 'active'"];
    const values = [];

    if (category) {
      values.push(category);
      conditions.push(`LOWER(s.category) = LOWER($${values.length})`);
    }
    if (search) {
      values.push(`%${search}%`);
      conditions.push(`(s.stall_name ILIKE $${values.length} OR s.description ILIKE $${values.length} OR s.category ILIKE $${values.length})`);
    }

    const result = await db.query(
      `SELECT s.stall_id, s.stall_name, s.category, s.description, s.location,
              s.image_url, s.status, t.business_name
       FROM stalls s
       LEFT JOIN traders t ON t.trader_id = s.trader_id
       WHERE ${conditions.join(" AND ")}
       ORDER BY s.stall_id DESC`,
      values
    );
    res.json({ count: result.rowCount, stalls: result.rows });
  } catch (error) {
    next(error);
  }
});

// Public: GET /api/stalls/:id
router.get("/:id", async (req, res, next) => {
  try {
    const result = await db.query(
      `SELECT s.stall_id, s.stall_name, s.category, s.description, s.location,
              s.image_url, s.status, t.business_name
       FROM stalls s LEFT JOIN traders t ON t.trader_id = s.trader_id
       WHERE s.stall_id = $1 AND s.status = 'active'`,
      [req.params.id]
    );
    if (!result.rows[0]) return res.status(404).json({ message: "Stall not found." });
    res.json({ stall: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

// Admin: POST /api/stalls
router.post("/", requireAdmin, async (req, res, next) => {
  try {
    const { stall_name, category, description, location, image_url, trader_id } = req.body;
    if (!stall_name || !category) {
      return res.status(400).json({ message: "stall_name and category are required." });
    }
    const result = await db.query(
      `INSERT INTO stalls (stall_name, category, description, location, image_url, trader_id)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [stall_name, category, description || null, location || null, image_url || null, trader_id || null]
    );
    res.status(201).json({ message: "Stall created.", stall: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

// Admin: PUT /api/stalls/:id
router.put("/:id", requireAdmin, async (req, res, next) => {
  try {
    const { stall_name, category, description, location, image_url, status, trader_id } = req.body;
    const result = await db.query(
      `UPDATE stalls SET
        stall_name = COALESCE($1, stall_name),
        category = COALESCE($2, category),
        description = COALESCE($3, description),
        location = COALESCE($4, location),
        image_url = COALESCE($5, image_url),
        status = COALESCE($6, status),
        trader_id = COALESCE($7, trader_id),
        updated_at = NOW()
       WHERE stall_id = $8 RETURNING *`,
      [stall_name ?? null, category ?? null, description ?? null, location ?? null,
       image_url ?? null, status ?? null, trader_id ?? null, req.params.id]
    );
    if (!result.rows[0]) return res.status(404).json({ message: "Stall not found." });
    res.json({ message: "Stall updated.", stall: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

// Admin: DELETE /api/stalls/:id
router.delete("/:id", requireAdmin, async (req, res, next) => {
  try {
    const result = await db.query("DELETE FROM stalls WHERE stall_id = $1 RETURNING stall_id", [req.params.id]);
    if (!result.rows[0]) return res.status(404).json({ message: "Stall not found." });
    res.json({ message: "Stall deleted.", stallId: result.rows[0].stall_id });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
