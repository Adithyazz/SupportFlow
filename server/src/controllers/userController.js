const pool = require('../config/db');
const { AppError } = require('../utils/errors');
async function listAgents(_req, res) {
  const [users] = await pool.execute("SELECT id,name,email,role FROM users WHERE role IN ('AGENT','ADMIN') AND is_active=TRUE ORDER BY name");
  res.json({ users });
}
async function createAgent(req, res) {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password || String(password).length < 8) throw new AppError(400, 'Name, valid email, and a password of at least 8 characters are required.');
  if (!/^\S+@\S+\.\S+$/.test(String(email))) throw new AppError(400, 'Enter a valid email address.');
  const bcrypt = require('bcryptjs');
  const [existing] = await pool.execute('SELECT id FROM users WHERE email=?', [String(email).toLowerCase()]);
  if (existing.length) throw new AppError(409, 'An account with this email already exists.');
  const hash = await bcrypt.hash(password, 12);
  const [result] = await pool.execute('INSERT INTO users (name,email,password_hash,role) VALUES (?,?,?,?)', [String(name).trim(),String(email).toLowerCase(),hash,'AGENT']);
  res.status(201).json({ user: { id: result.insertId, name: String(name).trim(), email: String(email).toLowerCase(), role: 'AGENT' } });
}
module.exports = { listAgents, createAgent };
