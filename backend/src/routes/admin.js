const express = require("express");
const db = require("../db");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

// GET /api/admin/dashboard
router.get("/dashboard", requireAdmin, async (req, res, next) => {
  try {
    const result = await db.query(`
      SELECT
        (SELECT COUNT(*)::int FROM stalls WHERE status = 'active') AS total_stalls,
        (SELECT COUNT(*)::int FROM applications) AS total_applications,
        (SELECT COUNT(*)::int FROM applications WHERE status = 'pending') AS pending_applications,
        (SELECT COUNT(*)::int FROM applications WHERE status = 'approved') AS approved_applications,
        (SELECT COUNT(*)::int FROM events WHERE is_published = TRUE) AS published_events
    `);
    res.json({ dashboard: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
