const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const placesRoutes = require('./routes/placesRoutes');
const { pool } = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
    credentials: true
  })
);
app.use(express.json({ limit: '10mb' }));

// Health check
app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    return res.json({ status: 'ok', database: 'connected', rls: 'enabled' });
  } catch (err) {
    return res.status(503).json({
      status: 'degraded',
      database: 'disconnected',
      message: err.message
    });
  }
});

// SOAML Service Routes
app.use('/api/auth', authRoutes);
app.use('/api/places', placesRoutes);

// 404 Handler
app.use((_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

app.listen(PORT, () => {
  console.log(`LocalEats Backend API listening on http://localhost:${PORT}`);
});
