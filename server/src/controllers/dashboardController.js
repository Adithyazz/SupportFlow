const pool = require('../config/db');
async function dashboard(req, res) {
  const role = req.user.role;
  let filter = '';
  const values = [];
  if (role === 'CUSTOMER') { filter = 'WHERE customer_id=?'; values.push(req.user.id); }
  if (role === 'AGENT') { filter = 'WHERE assigned_agent_id=? OR assigned_agent_id IS NULL'; values.push(req.user.id); }
  const [counts] = await pool.execute(`SELECT COUNT(*) AS total,
    SUM(status='OPEN') AS open, SUM(status='IN_PROGRESS') AS in_progress,
    SUM(status='WAITING_FOR_CUSTOMER') AS waiting, SUM(status='RESOLVED' OR status='CLOSED') AS resolved
    FROM tickets ${filter}`, values);
  const [feedback] = await pool.execute('SELECT ROUND(AVG(rating),1) AS average_rating, COUNT(*) AS responses FROM feedback');
  const [recent] = await pool.execute(`SELECT t.id,t.ticket_number,t.title,t.status,t.priority,t.updated_at
    FROM tickets t ${filter} ORDER BY t.updated_at DESC LIMIT 5`, values);
  let users = null;
  if (role === 'ADMIN') {
    const [userRows] = await pool.execute('SELECT role,COUNT(*) AS count FROM users GROUP BY role');
    users = userRows;
  }
  res.json({ metrics: counts[0], feedback: feedback[0], recent, users });
}
module.exports = { dashboard };
