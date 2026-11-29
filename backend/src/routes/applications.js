const express = require("express");
const db = require("../db");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

// Public trader application: POST /api/applications
router.post("/", async (req, res, next) => {
  const { business_name, contact_name, email, phone, category, stall_type, description } = req.body;

  if (!business_name || !contact_name || !email || !category || !stall_type) {
    return res.status(400).json({
      message: "business_name, contact_name, email, category and stall_type are required."
    });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: "Please provide a valid email address." });
  }

  const client = await db.getClient();
  try {
    await client.query("BEGIN");

    const traderResult = await client.query(
      `INSERT INTO traders (business_name, contact_name, email, phone, category, description)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING trader_id`,
      [business_name.trim(), contact_name.trim(), email.trim().toLowerCase(),
       phone || null, category, description || null]
    );

    const applicationResult = await client.query(
      `INSERT INTO applications (trader_id, requested_stall_type, status)
       VALUES ($1, $2, 'pending') RETURNING application_id, status, submitted_at`,
      [traderResult.rows[0].trader_id, stall_type]
    );

    await client.query("COMMIT");
    res.status(201).json({
      message: "Application submitted successfully.",
      application: applicationResult.rows[0]
    });
  } catch (error) {
    await client.query("ROLLBACK");
    next(error);
  } finally {
    client.release();
  }
});

// Admin: GET /api/applications?status=pending
router.get("/", requireAdmin, async (req, res, next) => {
  try {
    const { status } = req.query;
    const values = [];
    let where = "";
    if (status) {
      const allowed = ["pending", "approved", "rejected"];
      if (!allowed.includes(String(status).toLowerCase())) {
        return res.status(400).json({ message: "Invalid status filter." });
      }
      values.push(String(status).toLowerCase());
      where = "WHERE a.status = $1";
    }
    const result = await db.query(
      `SELECT a.application_id, a.requested_stall_type, a.status, a.submitted_at,
              t.business_name, t.contact_name, t.email, t.phone, t.category, t.description
       FROM applications a JOIN traders t ON t.trader_id = a.trader_id
       ${where} ORDER BY a.submitted_at DESC`,
      values
    );
    res.json({ count: result.rowCount, applications: result.rows });
  } catch (error) {
    next(error);
  }
});

// Admin: PATCH /api/applications/:id/status
router.patch("/:id/status", requireAdmin, async (req, res, next) => {
  try {
    const status = String(req.body.status || "").toLowerCase();
    if (!["pending", "approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "status must be pending, approved or rejected." });
    }
    const result = await db.query(
      `UPDATE applications SET status = $1, reviewed_at = NOW(), reviewed_by = $2
       WHERE application_id = $3
       RETURNING application_id, status, submitted_at, reviewed_at`,
      [status, req.user.userId, req.params.id]
    );
    if (!result.rows[0]) return res.status(404).json({ message: "Application not found." });
    res.json({ message: "Application status updated.", application: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
