const express = require("express");
const db = require("../db");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

// Public: GET /api/events
router.get("/", async (req, res, next) => {
  try {
    const result = await db.query(
      "SELECT event_id, event_name, description, event_date, start_time, end_time, location FROM events WHERE is_published = TRUE ORDER BY event_date, start_time"
    );
    res.json({ count: result.rowCount, events: result.rows });
  } catch (error) {
    next(error);
  }
});

// Admin: POST /api/events
router.post("/", requireAdmin, async (req, res, next) => {
  try {
    const { event_name, description, event_date, start_time, end_time, location } = req.body;
    if (!event_name || !event_date) {
      return res.status(400).json({ message: "event_name and event_date are required." });
    }
    const result = await db.query(
      `INSERT INTO events (event_name, description, event_date, start_time, end_time, location)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [event_name, description || null, event_date, start_time || null, end_time || null, location || null]
    );
    res.status(201).json({ message: "Event created.", event: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

// Admin: PUT /api/events/:id
router.put("/:id", requireAdmin, async (req, res, next) => {
  try {
    const { event_name, description, event_date, start_time, end_time, location, is_published } = req.body;
    const result = await db.query(
      `UPDATE events SET
        event_name = COALESCE($1, event_name),
        description = COALESCE($2, description),
        event_date = COALESCE($3, event_date),
        start_time = COALESCE($4, start_time),
        end_time = COALESCE($5, end_time),
        location = COALESCE($6, location),
        is_published = COALESCE($7, is_published),
        updated_at = NOW()
       WHERE event_id = $8 RETURNING *`,
      [event_name ?? null, description ?? null, event_date ?? null, start_time ?? null,
       end_time ?? null, location ?? null, is_published ?? null, req.params.id]
    );
    if (!result.rows[0]) return res.status(404).json({ message: "Event not found." });
    res.json({ message: "Event updated.", event: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

// Admin: DELETE /api/events/:id
router.delete("/:id", requireAdmin, async (req, res, next) => {
  try {
    const result = await db.query("DELETE FROM events WHERE event_id = $1 RETURNING event_id", [req.params.id]);
    if (!result.rows[0]) return res.status(404).json({ message: "Event not found." });
    res.json({ message: "Event deleted.", eventId: result.rows[0].event_id });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
