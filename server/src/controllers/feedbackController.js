const pool = require('../config/db');
const { AppError } = require('../utils/errors');
async function createFeedback(req, res) {
  const { rating, comment = '' } = req.body || {};
  const score = Number(rating);
  if (!Number.isInteger(score) || score < 1 || score > 5) throw new AppError(400, 'Rating must be between 1 and 5.');
  const [rows] = await pool.execute("SELECT id,status FROM tickets WHERE id=? AND customer_id=?", [req.params.id, req.user.id]);
  if (!rows.length) throw new AppError(404, 'Ticket not found.');
  if (!['RESOLVED','CLOSED'].includes(rows[0].status)) throw new AppError(400, 'Feedback is available after a ticket is resolved.');
  await pool.execute('INSERT INTO feedback (ticket_id,customer_id,rating,comment) VALUES (?,?,?,?)',
    [req.params.id, req.user.id, score, String(comment).slice(0,1000)]);
  res.status(201).json({ message: 'Thank you for your feedback.' });
}
module.exports = { createFeedback };
