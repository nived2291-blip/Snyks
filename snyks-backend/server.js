
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Log incoming requests for debugging
app.use((req, res, next) => {
  console.log(`📥 Incoming request: ${req.method} ${req.url}`);
  next();
});

// Database connection
const pool = new Pool({
  user: 'postgres',
  host: '127.0.0.1',
  database: 'snyks_db',
  password: 'secure_password_123',
  port: 5432,
});

// Verify Database Connection
pool.query('SELECT NOW()', (err) => {
  if (err) console.error('❌ Database connection error:', err.message);
  else console.log('✅ Local PostgreSQL Engine Synchronized');
});

// Health check route
app.get('/api/health', (req, res) => res.json({ status: "active" }));

// Registration route
app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const result = await pool.query(
      'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id',
      [username, email, password]
    );
    res.status(201).json({ message: 'Success', id: result.rows[0].id });
  } catch (err) {
    console.error('Registration Error:', err);
    res.status(500).json({ message: err.message });
  }
});

// Login route
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0 || result.rows[0].password !== password) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    res.status(200).json({ message: 'Success', user: result.rows[0] });
  } catch (err) {
    console.error('Login Error:', err);
    res.status(500).json({ message: err.message });
  }
});

// Start the server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server online on 0.0.0.0:${PORT}`);
});

