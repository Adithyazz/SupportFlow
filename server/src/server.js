require('dotenv').config();
const app = require('./app');
const pool = require('./config/db');
const port = process.env.PORT || 5000;
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  console.error('JWT_SECRET must be set to at least 32 characters.');
  process.exit(1);
}
(async () => {
  try {
    await pool.query('SELECT 1');
    app.listen(port, () => console.log(`SupportFlow API listening on port ${port}`));
  } catch (error) {
    console.error('Unable to connect to MySQL:', error.message);
    process.exit(1);
  }
})();
