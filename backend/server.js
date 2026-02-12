const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mysql = require('mysql2/promise');

const app = express();
const PORT = 3001;


app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',          
  database: 'fullstack_test02',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});


async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('Connected to MySQL database');
    connection.release();
  } catch (err) {
    console.error('Error connecting to MySQL:', err.message);
    console.log('กรุณารัน database.sql ก่อน: mysql -u root -p < database.sql');
  }
}
testConnection();


app.get('/api/registrations', async (req, res) => {
  try {
    const { search, limit = 100, offset = 0 } = req.query;
    
    let sql = 'SELECT * FROM registrations WHERE 1=1';
    const params = [];
    
    if (search) {
      sql += ' AND (first_name LIKE ? OR last_name LIKE ? OR email LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    
    sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));
    
    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/stats', async (req, res) => {
  try {
    const [totalRows] = await pool.query('SELECT COUNT(*) as total FROM registrations');
    const [fanRows] = await pool.query('SELECT COUNT(*) as fanZone FROM registrations WHERE star_choice IS NOT NULL');
    
    res.json({
      totalRegistrants: totalRows[0].total,
      fanZoneSlots: 230,
      fanZoneUsed: fanRows[0].fanZone || 0
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.post('/api/registrations', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, starChoice, agreed } = req.body;
    
    const sql = `
      INSERT INTO registrations (first_name, last_name, email, phone, star_choice, agreed)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    
    const [result] = await pool.query(sql, [firstName, lastName, email, phone, starChoice, agreed ? 1 : 0]);
    res.json({ 
      id: result.insertId,
      message: 'Registration created successfully' 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.put('/api/registrations/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status, emailSent } = req.body;
    
    const updates = [];
    const params = [];
    
    if (status !== undefined) {
      updates.push('status = ?');
      params.push(status);
    }
    
    if (emailSent !== undefined) {
      updates.push('email_sent = ?');
      params.push(emailSent ? 1 : 0);
    }
    
    const sql = `UPDATE registrations SET ${updates.join(', ')} WHERE id = ?`;
    params.push(id);
    
    const [result] = await pool.query(sql, params);
    res.json({ 
      updated: result.affectedRows,
      message: 'Registration updated successfully' 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.delete('/api/registrations/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query('DELETE FROM registrations WHERE id = ?', [id]);
    res.json({ 
      deleted: result.affectedRows,
      message: 'Registration deleted successfully' 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;
