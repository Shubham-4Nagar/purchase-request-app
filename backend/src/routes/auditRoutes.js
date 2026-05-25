const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { isAuthenticated } = require('../middleware/authMiddleware');

router.get('/:requestId', isAuthenticated, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT al.*, u.name as performer_name 
       FROM audit_logs al 
       JOIN users u ON al.performed_by = u.id 
       WHERE al.request_id = $1 
       ORDER BY al.created_at DESC`,
      [req.params.requestId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
