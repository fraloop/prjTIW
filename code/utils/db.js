const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DATABASE_HOST,
  port: process.env.DATABASE_PORT,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME
});
async function testConnection(){
    await pool.execute('CREATE TABLE IF NOT EXISTS `cappello` (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255) NOT NULL) ');
    await pool.end();
}

testConnection();

module.exports = pool;