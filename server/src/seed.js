require('dotenv').config();
const bcrypt = require('bcryptjs');
const pool = require('./config/db');
(async () => {
  try {
    const accounts = [
      ['SupportFlow Admin','admin@supportflow.local','Admin123!','ADMIN'],
      ['Support Agent','agent@supportflow.local','Agent123!','AGENT'],
      ['Demo Customer','customer@supportflow.local','Customer123!','CUSTOMER']
    ];
    for (const [name,email,password,role] of accounts) {
      const hash = await bcrypt.hash(password, 12);
      await pool.execute(
        'INSERT INTO users (name,email,password_hash,role) VALUES (?,?,?,?) ON DUPLICATE KEY UPDATE name=VALUES(name),role=VALUES(role)',
        [name,email,hash,role]
      );
    }
    const [customer] = await pool.execute('SELECT id FROM users WHERE email=?', ['customer@supportflow.local']);
    const [category] = await pool.execute('SELECT id FROM categories ORDER BY id LIMIT 1');
    const [existing] = await pool.execute('SELECT id FROM tickets LIMIT 1');
    if (!existing.length) {
      await pool.execute(`INSERT INTO tickets (ticket_number,customer_id,category_id,title,description,priority,status)
        VALUES (?,?,?,?,?,?,?)`, [`SF-DEMO-${Date.now().toString().slice(-5)}`,customer[0].id,category[0].id,
        'Unable to update my profile','When I save my profile changes, the page shows an error. Please help me resolve this issue.','HIGH','OPEN']);
    }
    console.log('Demo users created/updated. Change their passwords before public deployment.');
  } catch (error) { console.error(error); process.exitCode = 1; }
  finally { await pool.end(); }
})();
