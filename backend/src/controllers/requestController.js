const pool = require('../config/db');

exports.createRequest = async (req, res) => {
  const { item_name, quantity, unit, department, required_date, justification, priority, status } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO purchase_requests 
        (item_name, quantity, unit, department, required_date, justification, priority, status, created_by)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [item_name, quantity, unit, department, required_date, justification, priority, status || 'Draft', req.user.id]
    );
    await pool.query(
      `INSERT INTO audit_logs (request_id, action, from_status, to_status, performed_by)
       VALUES ($1, $2, $3, $4, $5)`,
      [result.rows[0].id, 'Created', null, result.rows[0].status, req.user.id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getRequests = async (req, res) => {
  const { status, department, priority } = req.query;
  let query = `SELECT pr.*, u.name as creator_name, u.email as creator_email 
               FROM purchase_requests pr 
               JOIN users u ON pr.created_by = u.id WHERE 1=1`;
  const params = [];
  let idx = 1;

  if (req.user.role !== 'manager') {
    query += ` AND pr.created_by = $${idx++}`;
    params.push(req.user.id);
  }
  if (status) { query += ` AND pr.status = $${idx++}`; params.push(status); }
  if (department) { query += ` AND pr.department ILIKE $${idx++}`; params.push(`%${department}%`); }
  if (priority) { query += ` AND pr.priority = $${idx++}`; params.push(priority); }

  query += ' ORDER BY pr.created_at DESC';

  try {
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getRequestById = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT pr.*, u.name as creator_name FROM purchase_requests pr 
       JOIN users u ON pr.created_by = u.id WHERE pr.id = $1`,
      [req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'Not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  const { id } = req.params;
  const { status, remarks } = req.body;
  try {
    const old = await pool.query('SELECT * FROM purchase_requests WHERE id = $1', [id]);
    if (old.rows.length === 0) return res.status(404).json({ message: 'Not found' });

    const result = await pool.query(
      `UPDATE purchase_requests SET status=$1, remarks=$2, reviewed_by=$3, updated_at=NOW() 
       WHERE id=$4 RETURNING *`,
      [status, remarks, req.user.id, id]
    );
    await pool.query(
      `INSERT INTO audit_logs (request_id, action, from_status, to_status, performed_by, remarks)
       VALUES ($1,$2,$3,$4,$5,$6)`,
      [id, `Status changed to ${status}`, old.rows[0].status, status, req.user.id, remarks]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const whereClause = req.user.role !== 'manager' ? `WHERE created_by = ${req.user.id}` : '';
    const result = await pool.query(`
      SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status='Submitted' THEN 1 ELSE 0 END) as pending,
        SUM(CASE WHEN status='Approved' THEN 1 ELSE 0 END) as approved,
        SUM(CASE WHEN status='Rejected' THEN 1 ELSE 0 END) as rejected
      FROM purchase_requests ${whereClause}
    `);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.exportCSV = async (req, res) => {
  const { status, department, priority } = req.query;
  let query = `SELECT pr.id, pr.item_name, pr.quantity, pr.unit, pr.department, 
               pr.required_date, pr.justification, pr.priority, pr.status, 
               pr.remarks, pr.created_at, u.name as created_by
               FROM purchase_requests pr 
               JOIN users u ON pr.created_by = u.id WHERE 1=1`;
  const params = [];
  let idx = 1;
  if (status) { query += ` AND pr.status = $${idx++}`; params.push(status); }
  if (department) { query += ` AND pr.department = $${idx++}`; params.push(department); }
  if (priority) { query += ` AND pr.priority = $${idx++}`; params.push(priority); }

  try {
    const result = await pool.query(query, params);
    const rows = result.rows;
    if (rows.length === 0) return res.send('No data found');
    const headers = Object.keys(rows[0]).join(',');
    const csv = [headers, ...rows.map(r =>
      Object.values(r).map(v => `"${v ?? ''}"`).join(',')
    )].join('\n');
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=purchase_requests.csv');
    res.send(csv);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
