const pool = require('../config/db');
const { AppError } = require('../utils/errors');

const statuses = ['OPEN','IN_PROGRESS','WAITING_FOR_CUSTOMER','RESOLVED','CLOSED'];
const priorities = ['LOW','MEDIUM','HIGH','URGENT'];

async function listTickets(req, res) {
  const { status, priority, search } = req.query;
  const where = [];
  const values = [];
  if (req.user.role === 'CUSTOMER') { where.push('t.customer_id = ?'); values.push(req.user.id); }
  if (req.user.role === 'AGENT') { where.push('(t.assigned_agent_id = ? OR t.assigned_agent_id IS NULL)'); values.push(req.user.id); }
  if (status && statuses.includes(status)) { where.push('t.status = ?'); values.push(status); }
  if (priority && priorities.includes(priority)) { where.push('t.priority = ?'); values.push(priority); }
  if (search) { where.push('(t.ticket_number LIKE ? OR t.title LIKE ?)'); values.push(`%${search}%`, `%${search}%`); }
  const sql = `SELECT t.id,t.ticket_number,t.title,t.description,t.status,t.priority,t.created_at,t.updated_at,
    c.name AS category, cu.name AS customer_name, cu.email AS customer_email,
    a.name AS agent_name, t.customer_id,t.assigned_agent_id
    FROM tickets t JOIN users cu ON cu.id=t.customer_id
    LEFT JOIN users a ON a.id=t.assigned_agent_id LEFT JOIN categories c ON c.id=t.category_id
    ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
    ORDER BY FIELD(t.priority,'URGENT','HIGH','MEDIUM','LOW'), t.updated_at DESC LIMIT 200`;
  const [rows] = await pool.execute(sql, values);
  res.json({ tickets: rows });
}

async function createTicket(req, res) {
  const { title, description, categoryId, priority = 'MEDIUM' } = req.body || {};
  if (!title || String(title).trim().length < 5 || String(title).length > 160) throw new AppError(400, 'Title must be between 5 and 160 characters.');
  if (!description || String(description).trim().length < 10) throw new AppError(400, 'Description must contain at least 10 characters.');
  if (!priorities.includes(priority)) throw new AppError(400, 'Invalid priority.');
  const ticketNumber = `SF-${Date.now().toString().slice(-8)}-${Math.floor(Math.random()*90+10)}`;
  const [result] = await pool.execute(
    'INSERT INTO tickets (ticket_number,customer_id,category_id,title,description,priority) VALUES (?,?,?,?,?,?)',
    [ticketNumber, req.user.id, categoryId || null, String(title).trim(), String(description).trim(), priority]
  );
  res.status(201).json({ ticket: { id: result.insertId, ticket_number: ticketNumber, title, description, status: 'OPEN', priority } });
}

async function getTicket(req, res) {
  const [rows] = await pool.execute(`SELECT t.*,c.name AS category,cu.name AS customer_name,cu.email AS customer_email,a.name AS agent_name
    FROM tickets t JOIN users cu ON cu.id=t.customer_id LEFT JOIN users a ON a.id=t.assigned_agent_id
    LEFT JOIN categories c ON c.id=t.category_id WHERE t.id=?`, [req.params.id]);
  const ticket = rows[0];
  if (!ticket) throw new AppError(404, 'Ticket not found.');
  if (req.user.role === 'CUSTOMER' && ticket.customer_id !== req.user.id) throw new AppError(403, 'You cannot view this ticket.');
  if (req.user.role === 'AGENT' && ticket.assigned_agent_id && ticket.assigned_agent_id !== req.user.id) throw new AppError(403, 'This ticket is assigned to another agent.');
  const [comments] = await pool.execute(`SELECT c.id,c.body,c.is_internal,c.created_at,u.name AS author_name,u.role AS author_role
    FROM ticket_comments c JOIN users u ON u.id=c.author_id WHERE c.ticket_id=? AND (c.is_internal=FALSE OR ? IN ('AGENT','ADMIN')) ORDER BY c.created_at`, [ticket.id, req.user.role]);
  res.json({ ticket, comments });
}

async function updateTicket(req, res) {
  const { status, priority, assignedAgentId } = req.body || {};
  const [rows] = await pool.execute('SELECT * FROM tickets WHERE id=?', [req.params.id]);
  const ticket = rows[0];
  if (!ticket) throw new AppError(404, 'Ticket not found.');
  if (req.user.role === 'CUSTOMER') throw new AppError(403, 'Customers cannot update ticket workflow fields.');
  if (status && !statuses.includes(status)) throw new AppError(400, 'Invalid status.');
  if (priority && !priorities.includes(priority)) throw new AppError(400, 'Invalid priority.');
  let agentId = ticket.assigned_agent_id;
  if (assignedAgentId !== undefined) {
    const [agents] = await pool.execute("SELECT id FROM users WHERE id=? AND role IN ('AGENT','ADMIN') AND is_active=TRUE", [assignedAgentId]);
    if (!agents.length) throw new AppError(400, 'Select an active support agent.');
    agentId = assignedAgentId;
  }
  const nextStatus = status || ticket.status;
  await pool.execute('UPDATE tickets SET status=?,priority=?,assigned_agent_id=?,resolved_at=? WHERE id=?',
    [nextStatus, priority || ticket.priority, agentId, ['RESOLVED','CLOSED'].includes(nextStatus) ? new Date() : null, ticket.id]);
  res.json({ message: 'Ticket updated successfully.' });
}

async function addComment(req, res) {
  const { body, isInternal = false } = req.body || {};
  if (!body || String(body).trim().length < 1 || String(body).length > 3000) throw new AppError(400, 'Comment must be between 1 and 3000 characters.');
  const [rows] = await pool.execute('SELECT id,customer_id,assigned_agent_id FROM tickets WHERE id=?', [req.params.id]);
  const ticket = rows[0];
  if (!ticket) throw new AppError(404, 'Ticket not found.');
  if (req.user.role === 'CUSTOMER' && ticket.customer_id !== req.user.id) throw new AppError(403, 'You cannot comment on this ticket.');
  if (req.user.role === 'AGENT' && ticket.assigned_agent_id && ticket.assigned_agent_id !== req.user.id) throw new AppError(403, 'This ticket is assigned to another agent.');
  await pool.execute('INSERT INTO ticket_comments (ticket_id,author_id,body,is_internal) VALUES (?,?,?,?)',
    [ticket.id, req.user.id, String(body).trim(), req.user.role !== 'CUSTOMER' && Boolean(isInternal)]);
  res.status(201).json({ message: 'Comment added.' });
}

async function categories(_req, res) {
  const [rows] = await pool.execute('SELECT id,name,description FROM categories ORDER BY name');
  res.json({ categories: rows });
}

module.exports = { listTickets, createTicket, getTicket, updateTicket, addComment, categories };
