const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const { AppError } = require('../utils/errors');

function makeToken(user) {
  return jwt.sign({ id: user.id, name: user.name, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: '8h' });
}

async function register(req, res) {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) throw new AppError(400, 'Name, email, and password are required.');
  if (String(name).trim().length < 2 || String(name).length > 100) throw new AppError(400, 'Name must be between 2 and 100 characters.');
  if (!/^\S+@\S+\.\S+$/.test(String(email))) throw new AppError(400, 'Enter a valid email address.');
  if (String(password).length < 8) throw new AppError(400, 'Password must contain at least 8 characters.');
  const [existing] = await pool.execute('SELECT id FROM users WHERE email = ?', [String(email).toLowerCase()]);
  if (existing.length) throw new AppError(409, 'An account with this email already exists.');
  const hash = await bcrypt.hash(password, 12);
  const [result] = await pool.execute(
    'INSERT INTO users (name,email,password_hash,role) VALUES (?,?,?,?)',
    [String(name).trim(), String(email).toLowerCase(), hash, 'CUSTOMER']
  );
  const user = { id: result.insertId, name: String(name).trim(), email: String(email).toLowerCase(), role: 'CUSTOMER' };
  res.status(201).json({ token: makeToken(user), user });
}

async function login(req, res) {
  const { email, password } = req.body || {};
  if (!email || !password) throw new AppError(400, 'Email and password are required.');
  const [rows] = await pool.execute('SELECT id,name,email,password_hash,role,is_active FROM users WHERE email = ?', [String(email).toLowerCase()]);
  const user = rows[0];
  if (!user || !user.is_active || !(await bcrypt.compare(password, user.password_hash))) throw new AppError(401, 'Email or password is incorrect.');
  const safeUser = { id: user.id, name: user.name, email: user.email, role: user.role };
  res.json({ token: makeToken(safeUser), user: safeUser });
}

async function me(req, res) {
  const [rows] = await pool.execute('SELECT id,name,email,role FROM users WHERE id = ? AND is_active = TRUE', [req.user.id]);
  if (!rows[0]) throw new AppError(401, 'Account is unavailable.');
  res.json({ user: rows[0] });
}
module.exports = { register, login, me };
